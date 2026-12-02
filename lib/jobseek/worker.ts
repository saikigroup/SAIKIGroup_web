import nodemailer from 'nodemailer';
import { db,bucket,rpc,unseal,origin } from './server';
import { renderMail } from './mail-render.mjs';
type SecretRow={ciphertext:string;nonce:string;auth_tag:string;encryption_key_version:string};
type Claim={event:{id:string;lease_id:string;template_code:string;recipient_email:string;cc:string[];recipient_kind:string};order:{id:string;status:string;customer_id:string;customer_email:string};vault:(SecretRow&{customer_id:string})|null;envelope:(SecretRow&{outbox_id:string})|null;assignment:unknown;template:unknown;payment:unknown;proof:unknown};
export function smtpTransport(){const user=process.env.SMTP_USER,pass=process.env.SMTP_PASS;if(!user||!pass)return null;const port=Number(process.env.SMTP_PORT||587);if(!Number.isInteger(port)||port<1||port>65535)return null;return nodemailer.createTransport({host:process.env.SMTP_HOST||'smtp.gmail.com',port,secure:process.env.SMTP_SECURE==='true'||port===465,auth:{user,pass},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:20000});}
export async function verifySmtpConnection(){const transport=smtpTransport();if(!transport)return 'NOT_CONFIGURED';try{await transport.verify();return 'PASS';}catch{return 'FAIL';}finally{transport.close();}}
export async function runWorker(){
 const tick=await rpc('tick');let cleaned=0,accepted=0,failed=0;
 const stale=await rpc<{id:string;object_path:string}[]>('stale_uploads');
 for(const x of stale){const {error}=await db().storage.from(bucket).remove([x.object_path]);if(!error){await rpc('mark_upload_clean',{p_id:x.id});cleaned++;}}
 if(process.env.JOBSEEK_EMAIL_ENABLED!=='1')return {tick,cleaned,accepted,failed,email:'disabled'};
 const transport=smtpTransport();if(!transport)return {tick,cleaned,accepted,failed,email:'not_configured'};
 const user=process.env.SMTP_USER!;
 // One event per invocation: avoids a serverless deadline during SMTP transfer.
 const c=await rpc<Claim|null>('claim_email');if(!c)return {tick,cleaned,accepted,failed,email:'empty'};
 let result='PERMANENT_FAILURE',error:string|null='RENDER_FAILED';let message:ReturnType<typeof renderMail>|null=null;
 try{if(c.event.recipient_kind==='CUSTOMER'&&(c.event.recipient_email!==c.order.customer_email||c.event.cc.length))throw new Error('recipient_mismatch');const paymentToken=c.envelope?unseal(c.envelope,'JOBSEEK_EMAIL_KEY',c.envelope.outbox_id+':PAYMENT_LINK'):'';let licenseKey='';if(c.event.template_code==='LICENSE_DELIVERY'){if(!c.vault||c.vault.customer_id!==c.order.customer_id)throw new Error('license_unavailable');licenseKey=unseal(c.vault,'JOBSEEK_LICENSE_KEY',c.order.customer_id+':LICENSE');}message=renderMail(c,{origin:origin(),paymentToken,licenseKey});}catch{/* never persist raw errors or secret payload */}
 if(message){try{const from=process.env.MAIL_FROM_EMAIL||process.env.EMAIL_FROM||user;const sent=await transport.sendMail({from:{name:process.env.MAIL_FROM_NAME||'SAIKI Group',address:from},to:c.event.recipient_email,cc:c.event.cc,subject:message.subject,text:message.text,html:message.html,messageId:`<jobseek-${c.event.id}@saiki.id>`});if(sent.accepted?.length===1+c.event.cc.length&&!sent.rejected?.length){result='SMTP_ACCEPTED';error=null;accepted++;}else{result='AMBIGUOUS';error='ACCEPTANCE_UNKNOWN';failed++;}}catch(e){const err=e as {code?:string;command?:string;responseCode?:number};if(['ECONNECTION','EDNS','EAUTH'].includes(err.code||'')||['CONN','EHLO','HELO','AUTH'].includes(err.command||'')){result=err.code==='EAUTH'?'PERMANENT_FAILURE':'RETRYABLE';error=err.code==='EAUTH'?'CONFIGURATION_ERROR':'SMTP_UNAVAILABLE';}else if(err.responseCode&&err.responseCode>=400&&err.responseCode<500){result='RETRYABLE';error='SMTP_TEMPORARY';}else if(err.responseCode&&err.responseCode>=500){result='PERMANENT_FAILURE';error='SMTP_PERMANENT';}else{result='AMBIGUOUS';error='ACCEPTANCE_UNKNOWN';}failed++;}}else failed++;
 await rpc('settle_email',{p_id:c.event.id,p_lease:c.event.lease_id,p_result:result,p_error:error});return {tick,cleaned,accepted,failed,email:result};
}
