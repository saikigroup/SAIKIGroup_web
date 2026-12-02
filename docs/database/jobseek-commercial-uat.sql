-- Additive JobSeek-only migration. Does not activate ordering/email or alter cron.
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '25s';
DO $$BEGIN
 IF NOT EXISTS (SELECT 1 FROM public.saikiweb_jobseek_settings WHERE singleton AND NOT ordering_enabled AND NOT email_delivery_enabled AND current_catalog_version=desktop_reviewed_version) THEN RAISE EXCEPTION 'UAT requires reviewed catalog and both switches off'; END IF;
 IF NOT EXISTS (SELECT 1 FROM saikiweb_jobseek_private.admins WHERE user_id='71e18869-4ee5-441d-ac61-0a42e14ffd53'::uuid AND active) THEN RAISE EXCEPTION 'Wrong database or administrator inactive'; END IF;
END;$$;
CREATE TABLE IF NOT EXISTS saikiweb_jobseek_private.uat_evidence (
 check_key text PRIMARY KEY CHECK (check_key IN ('smtp_connection','smtp_acceptance','storage_roundtrip','database_scenario','inbox_receipt')),
 status text NOT NULL CHECK (status IN ('PASS','FAIL','PENDING')),
 checked_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 actor_id uuid NOT NULL,
 catalog_version text NOT NULL
);
ALTER TABLE saikiweb_jobseek_private.uat_evidence ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE saikiweb_jobseek_private.uat_evidence FROM PUBLIC, anon, authenticated, service_role;
CREATE OR REPLACE FUNCTION public.saikiweb_jobseek_uat_record(p_actor uuid,p_check text,p_status text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 PERFORM saikiweb_jobseek_private.require_admin(p_actor);
 IF p_check NOT IN ('smtp_connection','smtp_acceptance','storage_roundtrip','database_scenario','inbox_receipt') OR p_status NOT IN ('PASS','FAIL','PENDING') THEN RAISE EXCEPTION 'Invalid evidence'; END IF;
 INSERT INTO saikiweb_jobseek_private.uat_evidence(check_key,status,actor_id,catalog_version)
 SELECT p_check,p_status,p_actor,current_catalog_version FROM public.saikiweb_jobseek_settings WHERE singleton
 ON CONFLICT(check_key) DO UPDATE SET status=excluded.status,actor_id=excluded.actor_id,checked_at=excluded.checked_at,catalog_version=excluded.catalog_version;
END;$$;
CREATE OR REPLACE FUNCTION public.saikiweb_jobseek_uat_read(p_actor uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE v_scheduler text; v_last timestamptz; v_status text; v_evidence jsonb;
BEGIN
 PERFORM saikiweb_jobseek_private.require_admin(p_actor);
 SELECT r.status,r.end_time INTO v_status,v_last FROM cron.job j JOIN cron.job_run_details r ON r.jobid=j.jobid
 WHERE j.jobname='saiki-jobseek-worker' AND j.active AND j.schedule='* * * * *' AND position('https://www.saiki.id/api/jobseek/worker' IN j.command)>0 AND r.end_time IS NOT NULL ORDER BY r.runid DESC LIMIT 1;
 v_scheduler:=CASE WHEN v_last IS NULL THEN 'NOT_VERIFIED' WHEN v_last<clock_timestamp()-interval '5 minutes' THEN 'STALE' WHEN v_status='succeeded' THEN 'PASS' ELSE 'FAIL' END;
 SELECT COALESCE(jsonb_object_agg(e.check_key,jsonb_build_object('status',CASE WHEN e.catalog_version=s.current_catalog_version THEN e.status ELSE 'PENDING' END,'checked_at',e.checked_at)),'{}'::jsonb) INTO v_evidence
 FROM saikiweb_jobseek_private.uat_evidence e CROSS JOIN public.saikiweb_jobseek_settings s WHERE s.singleton;
 RETURN jsonb_build_object('scheduler',v_scheduler,'scheduler_checked_at',v_last,'evidence',v_evidence);
END;$$;
CREATE OR REPLACE FUNCTION public.saikiweb_jobseek_uat_disable(p_actor uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 PERFORM saikiweb_jobseek_private.require_admin(p_actor);
 UPDATE public.saikiweb_jobseek_settings SET ordering_enabled=false,email_delivery_enabled=false WHERE singleton;
END;$$;
CREATE OR REPLACE FUNCTION public.saikiweb_jobseek_uat_scenario(p_actor uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE ord uuid; req uuid:=gen_random_uuid(); bank uuid; outbox uuid:=gen_random_uuid(); tok bytea:=sha256(convert_to(gen_random_uuid()::text,'UTF8')); tok2 bytea:=sha256(convert_to(gen_random_uuid()::text,'UTF8')); u uuid; proof uuid; a uuid; res jsonb; claim jsonb; version text; start_j timestamp:=(now() AT TIME ZONE 'Asia/Jakarta')::date::timestamp; end_j timestamp; today_j date:=(now() AT TIME ZONE 'Asia/Jakarta')::date; n integer:=0; email_id uuid; email_lease uuid; status_code text; qa_ok boolean:=false; qa_stage text:='order_payment_license'; settled boolean; observed_status text; observed_next timestamptz; observed_lease uuid; second_id uuid;
BEGIN
 PERFORM saikiweb_jobseek_private.require_admin(p_actor);
 SELECT current_catalog_version INTO STRICT version FROM public.saikiweb_jobseek_settings WHERE singleton AND NOT ordering_enabled AND NOT email_delivery_enabled AND current_catalog_version=desktop_reviewed_version FOR UPDATE;
 -- Synthetic scenario operates only while the commercial database is empty. All test mutations roll back in a subtransaction before the result is committed.
 IF EXISTS(SELECT 1 FROM public.saikiweb_jobseek_orders) OR EXISTS(SELECT 1 FROM saikiweb_jobseek_private.email_outbox) OR EXISTS(SELECT 1 FROM saikiweb_jobseek_private.upload_reservations) THEN RAISE EXCEPTION 'UAT requires an empty commercial database'; END IF;
 BEGIN
  UPDATE public.saikiweb_jobseek_settings SET ordering_enabled=true WHERE singleton;
  res:=public.saikiweb_jobseek_create_order(jsonb_build_object('name','Synthetic QA','email','jobseek-qa-'||replace(gen_random_uuid()::text,'-','')||'@example.invalid','locale','id','package','BASIC','catalog_version',version,'duration_months',1,'terms_accepted',true,'terms_version','qa'),gen_random_uuid(),'qa-admin@example.invalid','qa');
  SELECT id INTO STRICT ord FROM public.saikiweb_jobseek_orders WHERE reference=res->>'reference';
  IF res->>'status'<>'REQUEST_RECEIVED' OR (res->>'total_idr')::bigint<>54900 THEN RAISE EXCEPTION 'QA order mismatch'; END IF; n:=n+1;
  bank:=public.saikiweb_jobseek_save_bank(p_actor,NULL,'QA Bank','000000','QA only',true,0);
  PERFORM public.saikiweb_jobseek_request_payment(p_actor,ord,req,bank,54900,now()+interval '2 days',tok,now()+interval '1 day',outbox,decode(repeat('01',64),'hex'),decode(repeat('01',12),'hex'),decode(repeat('01',16),'hex'),'qa');
  IF public.saikiweb_jobseek_payment_context(tok)->'upload_allowed' IS DISTINCT FROM 'true'::jsonb THEN RAISE EXCEPTION 'QA payment context'; END IF; n:=n+1;
  u:=gen_random_uuid(); PERFORM public.saikiweb_jobseek_reserve_upload(tok,u,'image/png',20);
  res:=public.saikiweb_jobseek_finalize_upload(tok,u,sha256(convert_to('QA-proof-1','UTF8')),20000,today_j,'QA sender',NULL,'qa-admin@example.invalid');
  IF res->>'status'<>'PAYMENT_SUBMITTED' THEN RAISE EXCEPTION 'QA proof'; END IF;
  IF public.saikiweb_jobseek_finalize_upload(tok,u,sha256(convert_to('QA-proof-1','UTF8')),20000,today_j,'QA sender',NULL,'qa-admin@example.invalid') IS DISTINCT FROM res THEN RAISE EXCEPTION 'QA finalize replay'; END IF; n:=n+2;
  SELECT id INTO STRICT proof FROM public.saikiweb_jobseek_payment_proofs WHERE order_id=ord;
  IF public.saikiweb_jobseek_review_proof(p_actor,proof,'VERIFY',20000,now()-interval '1 minute','QA transfer 1',sha256(convert_to('QA-transfer-1','UTF8')),NULL)<>'AWAITING_PAYMENT' THEN RAISE EXCEPTION 'QA partial'; END IF;
  IF (public.saikiweb_jobseek_payment_context(tok)->>'outstanding_idr')::bigint<>34900 THEN RAISE EXCEPTION 'QA outstanding'; END IF; n:=n+1;
  PERFORM public.saikiweb_jobseek_reissue_payment(p_actor,ord,gen_random_uuid(),bank,now()+interval '3 days',tok2,now()+interval '2 days',gen_random_uuid(),decode(repeat('02',64),'hex'),decode(repeat('02',12),'hex'),decode(repeat('02',16),'hex'),'qa');
  IF public.saikiweb_jobseek_payment_context(tok) IS NOT NULL OR public.saikiweb_jobseek_payment_context(tok2) IS NULL THEN RAISE EXCEPTION 'QA reissue'; END IF; n:=n+1;
  PERFORM public.saikiweb_jobseek_submit_proof(tok2,gen_random_uuid()::text||'.png',sha256(convert_to('QA-proof-2','UTF8')),'image/png',20,34900,today_j,'QA sender',NULL,'qa-admin@example.invalid');
  SELECT id INTO STRICT proof FROM public.saikiweb_jobseek_payment_proofs WHERE order_id=ord AND review_status='SUBMITTED';
  IF public.saikiweb_jobseek_review_proof(p_actor,proof,'REJECT',NULL,NULL,NULL,NULL,'QA correction')<>'PAYMENT_REJECTED' THEN RAISE EXCEPTION 'QA rejection'; END IF; n:=n+1;
  PERFORM public.saikiweb_jobseek_submit_proof(tok2,gen_random_uuid()::text||'.pdf',sha256(convert_to('QA-proof-3','UTF8')),'application/pdf',20,35000,today_j,'QA sender',NULL,'qa-admin@example.invalid');
  SELECT id INTO STRICT proof FROM public.saikiweb_jobseek_payment_proofs WHERE order_id=ord AND review_status='SUBMITTED';
  IF public.saikiweb_jobseek_review_proof(p_actor,proof,'VERIFY',35000,now()-interval '1 minute','QA transfer 3',sha256(convert_to('QA-transfer-3','UTF8')),NULL)<>'LICENSE_PENDING' THEN RAISE EXCEPTION 'QA payment verified'; END IF;
  IF (SELECT sum(received_idr) FROM public.saikiweb_jobseek_verified_payments WHERE order_id=ord)<>55000 OR public.saikiweb_jobseek_payment_context(tok2) IS NOT NULL THEN RAISE EXCEPTION 'QA overpayment'; END IF; n:=n+1;
  end_j:=start_j+interval '1 month';
  a:=public.saikiweb_jobseek_assign(p_actor,ord,sha256(convert_to('QA-license','UTF8')),decode('01020304','hex'),decode(repeat('03',12),'hex'),decode(repeat('03',16),'hex'),'qa','DEMO',NULL,start_j AT TIME ZONE 'Asia/Jakarta',end_j AT TIME ZONE 'Asia/Jakarta','QA only; no actual entitlement',true,'{}'::jsonb);
  IF (SELECT status FROM public.saikiweb_jobseek_orders WHERE id=ord)<>'LICENSE_ASSIGNED' OR NOT EXISTS(SELECT 1 FROM saikiweb_jobseek_private.email_outbox WHERE license_assignment_id=a AND template_code='LICENSE_DELIVERY') THEN RAISE EXCEPTION 'QA assignment'; END IF; n:=n+1;
  UPDATE saikiweb_jobseek_private.renewal_settings SET enabled=true,offset_days=(end_j-interval '1 microsecond')::date-today_j,local_send_time='00:00' WHERE singleton;
  PERFORM public.saikiweb_jobseek_tick(); PERFORM public.saikiweb_jobseek_tick();
  IF (SELECT status FROM public.saikiweb_jobseek_orders WHERE id=ord)<>'ACTIVE' OR (SELECT count(*) FROM saikiweb_jobseek_private.email_outbox WHERE license_assignment_id=a AND template_code='RENEWAL_REMINDER')<>1 THEN RAISE EXCEPTION 'QA renewal idempotency'; END IF; n:=n+1;
  IF public.saikiweb_jobseek_claim_email() IS NOT NULL THEN RAISE EXCEPTION 'QA disabled delivery'; END IF; n:=n+1;
  -- Retry and ambiguous-settlement assertions use only synthetic outbox rows.
  -- Explicit fixture allowance keeps this scenario independent of the commercial max-attempts setting.
  qa_stage:='retry_fixture';
  UPDATE saikiweb_jobseek_private.email_outbox SET max_attempts=GREATEST(max_attempts,2) WHERE order_id=ord AND status='QUEUED';
  UPDATE public.saikiweb_jobseek_settings SET email_delivery_enabled=true WHERE singleton;
  qa_stage:='first_claim';
  claim:=public.saikiweb_jobseek_claim_email();
  IF claim IS NULL OR (claim->'event'->>'order_id')::uuid IS DISTINCT FROM ord THEN RAISE EXCEPTION 'QA claim'; END IF;
  email_id:=(claim->'event'->>'id')::uuid; email_lease:=(claim->'event'->>'lease_id')::uuid;
  qa_stage:='retry_settlement';
  settled:=public.saikiweb_jobseek_settle_email(email_id,email_lease,'RETRYABLE','SMTP_TEMPORARY');
  IF settled IS DISTINCT FROM true THEN RAISE EXCEPTION 'QA retry settlement rejected'; END IF;
  -- Separate statement is essential: do not combine a mutating function and a status subquery in one expression.
  qa_stage:='retry_state';
  SELECT status,next_attempt_at,lease_id INTO STRICT observed_status,observed_next,observed_lease FROM saikiweb_jobseek_private.email_outbox WHERE id=email_id;
  IF observed_status IS DISTINCT FROM 'RETRY_WAIT' OR observed_next IS NULL OR observed_next<=clock_timestamp() OR observed_lease IS NOT NULL THEN RAISE EXCEPTION 'QA retry state'; END IF;
  n:=n+1;
  qa_stage:='second_claim';
  claim:=public.saikiweb_jobseek_claim_email();
  IF claim IS NULL OR (claim->'event'->>'order_id')::uuid IS DISTINCT FROM ord THEN RAISE EXCEPTION 'QA second claim'; END IF;
  second_id:=(claim->'event'->>'id')::uuid;
  IF second_id IS NOT DISTINCT FROM email_id THEN RAISE EXCEPTION 'QA premature retry'; END IF;
  qa_stage:='ambiguous_settlement';
  settled:=public.saikiweb_jobseek_settle_email(second_id,(claim->'event'->>'lease_id')::uuid,'AMBIGUOUS','ACCEPTANCE_UNKNOWN');
  IF settled IS DISTINCT FROM true THEN RAISE EXCEPTION 'QA ambiguous settlement rejected'; END IF;
  qa_stage:='ambiguous_state';
  SELECT status,next_attempt_at,lease_id INTO STRICT observed_status,observed_next,observed_lease FROM saikiweb_jobseek_private.email_outbox WHERE id=second_id;
  IF observed_status IS DISTINCT FROM 'AMBIGUOUS' OR observed_next IS NOT NULL OR observed_lease IS NOT NULL THEN RAISE EXCEPTION 'QA ambiguous state'; END IF;
  n:=n+1;
  IF n<>13 THEN RAISE EXCEPTION 'QA counter'; END IF;
  qa_ok:=true;
  RAISE EXCEPTION USING ERRCODE='ZX001',MESSAGE='rollback synthetic scenario';
 EXCEPTION WHEN SQLSTATE 'ZX001' THEN NULL; WHEN OTHERS THEN GET STACKED DIAGNOSTICS status_code=RETURNED_SQLSTATE; qa_ok:=false;
 END;
 IF EXISTS(SELECT 1 FROM public.saikiweb_jobseek_orders) OR EXISTS(SELECT 1 FROM saikiweb_jobseek_private.email_outbox) OR EXISTS(SELECT 1 FROM saikiweb_jobseek_private.upload_reservations) OR EXISTS(SELECT 1 FROM public.saikiweb_jobseek_settings WHERE ordering_enabled OR email_delivery_enabled) THEN RAISE EXCEPTION 'Synthetic scenario left changes'; END IF;
 PERFORM public.saikiweb_jobseek_uat_record(p_actor,'database_scenario',CASE WHEN qa_ok THEN 'PASS' ELSE 'FAIL' END);
 RETURN jsonb_build_object('status',CASE WHEN qa_ok THEN 'PASS' ELSE 'FAIL' END,'checks_passed',n,'checks_expected',13,'rolled_back',true,'sqlstate',status_code,'failure_stage',CASE WHEN qa_ok THEN NULL ELSE qa_stage END);
END;$$;
REVOKE ALL ON FUNCTION public.saikiweb_jobseek_uat_record(uuid,text,text),public.saikiweb_jobseek_uat_read(uuid),public.saikiweb_jobseek_uat_disable(uuid),public.saikiweb_jobseek_uat_scenario(uuid) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.saikiweb_jobseek_uat_record(uuid,text,text),public.saikiweb_jobseek_uat_read(uuid),public.saikiweb_jobseek_uat_disable(uuid),public.saikiweb_jobseek_uat_scenario(uuid) TO service_role;
NOTIFY pgrst,'reload schema';
COMMIT;
