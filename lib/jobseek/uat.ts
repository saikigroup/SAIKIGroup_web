import { randomUUID } from 'node:crypto';
import { bucket, db, rpc } from './server';
import { smtpTransport } from './worker';
import { renderMail } from './mail-render.mjs';

export type Evidence = {status:'PASS'|'FAIL'|'PENDING'; checked_at:string};
export type UatReadiness = {scheduler:string; scheduler_checked_at:string|null; evidence:Record<string,Evidence>};
const target='info@saiki.id';
export async function readUat(actor:string):Promise<UatReadiness>{
 return rpc<UatReadiness>('uat_read',{p_actor:actor});
}
export async function recordUat(actor:string,check:string,status:'PASS'|'FAIL'|'PENDING'){
 await rpc('uat_record',{p_actor:actor,p_check:check,p_status:status});
}
async function assertClosed(){
 const {data,error}=await db().from('saikiweb_jobseek_settings').select('ordering_enabled,email_delivery_enabled,current_catalog_version,desktop_reviewed_version').eq('singleton',true).single();
 if(error||!data||data.ordering_enabled||data.email_delivery_enabled||data.current_catalog_version!==data.desktop_reviewed_version)throw new Error('operation_rejected');
}
export async function runDatabaseUat(actor:string){await assertClosed();return rpc('uat_scenario',{p_actor:actor});}
export async function sendUatMail(actor:string){
 await assertClosed();
 // Reset prior acceptance and receipt evidence before sending; ambiguous results never auto-retry.
 await recordUat(actor,'smtp_acceptance','PENDING');await recordUat(actor,'inbox_receipt','PENDING');
 const transport=smtpTransport();let accepted=false;
 if(transport){try{
  const reference='UAT-'+randomUUID().slice(0,8).toUpperCase();
  const m=renderMail({event:{template_code:'ORDER_ACKNOWLEDGMENT',locale:'id',recipient_kind:'CUSTOMER'},order:{reference,customer_name:'Synthetic UAT',customer_email:target,package_code:'BASIC',duration_months:1,total_idr:54900}},{origin:'https://www.saiki.id',paymentToken:'',licenseKey:''});
  const banner='UAT ONLY - synthetic email test. No order, payment or license has been created. Do not transfer any funds.';
  const sent=await transport.sendMail({from:{name:process.env.MAIL_FROM_NAME||'SAIKI Group',address:process.env.MAIL_FROM_EMAIL||process.env.EMAIL_FROM||process.env.SMTP_USER!},to:target,subject:'[UAT ONLY] '+m.subject,text:banner+'\n\n'+m.text,html:m.html.replace(/<body([^>]*)>/i,(_match,attrs:string)=>'<body'+attrs+'><div style="padding:16px;background:#fff3cd;color:#5b4300;font-family:Arial">'+banner+'</div>'),messageId:`<jobseek-uat-${reference}@saiki.id>`});
  accepted=sent.accepted?.length===1&&!sent.rejected?.length;
 }catch{/* never return SMTP errors or credentials */}finally{transport.close();}}
 await recordUat(actor,'smtp_acceptance',accepted?'PASS':'FAIL');
 return {status:accepted?'PASS':'FAIL',recipient:target,meaning:'SMTP_ACCEPTANCE_ONLY'};
}
export async function confirmUatInbox(actor:string){
 await assertClosed();const evidence=await readUat(actor);
 if(evidence.evidence.smtp_acceptance?.status!=='PASS')throw new Error('operation_rejected');
 await recordUat(actor,'inbox_receipt','PASS');return {status:'PASS',meaning:'ADMIN_ATTESTATION'};
}
export async function runStorageUat(actor:string){
 await assertClosed();await recordUat(actor,'storage_roundtrip','PENDING');
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j2xkAAAAASUVORK5CYII=','base64');
 const objectPath='_uat/'+randomUUID()+'.png';const storage=db().storage.from(bucket);let ok=false;let cleaned=false;
 try{
  const reserved=await storage.createSignedUploadUrl(objectPath,{upsert:false});
  if(reserved.error||!reserved.data?.signedUrl)throw new Error('reserve');
  const origin=new URL(process.env.NEXT_PUBLIC_SUPABASE_URL||'').origin;
  const checkUrl=(url:string)=>{const u=new URL(url);if(u.origin!==origin||u.protocol!=='https:')throw new Error('origin');return url;};
  const form=new FormData();form.append('cacheControl','0');form.append('',new Blob([Uint8Array.from(png)],{type:'image/png'}),'uat.png');
  const upload=await fetch(checkUrl(reserved.data.signedUrl),{method:'PUT',headers:{'x-upsert':'false'},body:form,redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});
  if(!upload.ok)throw new Error('upload');await upload.body?.cancel();
  const signed=await storage.createSignedUrl(objectPath,60);
  if(signed.error||!signed.data?.signedUrl)throw new Error('signed_url');
  const download=await fetch(checkUrl(signed.data.signedUrl),{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(!download.ok||!Buffer.from(await download.arrayBuffer()).equals(png))throw new Error('download');
  const publicResponse=await fetch(checkUrl(storage.getPublicUrl(objectPath).data.publicUrl),{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(publicResponse.ok||![400,401,403,404].includes(publicResponse.status))throw new Error('public_access_check');
  await publicResponse.body?.cancel();ok=true;
 }catch{/* result is intentionally sanitized */}finally{
  try{const removal=await storage.remove([objectPath]);cleaned=!removal.error;}catch{/* cleanup failure is a failing test */}
 }
 await recordUat(actor,'storage_roundtrip',ok&&cleaned?'PASS':'FAIL');
 return {status:ok&&cleaned?'PASS':'FAIL',cleanup:cleaned?'PASS':'FAIL',...(cleaned?{}:{cleanup_path:objectPath})};
}
