# JobSeek Studio controlled commercial UAT

The release adds narrowly scoped admin-only component UAT to the existing website/database. It does not open ordering or enable normal email delivery. No new cloud service is used.

- `uat_database`: invokes existing commercial RPCs in a rolled-back PostgreSQL subtransaction (13 assertions). Requires an empty commercial database, both global switches off, and reviewed catalog. Synthetic rows, temporary switches, and simulated payment/assignment state are never committed. No SMTP, storage object, transfer, or desktop entitlement is produced by this scenario.
- `uat_storage`: actual signed upload, signed download, public URL denial and cleanup for a harmless PNG in the `_uat/` namespace of the existing private bucket. It does not use a customer's proof.
- `uat_email`: sends a single prominently marked test email to info@saiki.id only. No customer, CC, payment link or real license is used. SMTP acceptance is not inbox receipt; an explicit administrator attestation is separate. Failed/ambiguous test sends are not retried automatically.
- `uat_read`: server-owned evidence for current catalog version, with actual latest cron execution and a five-minute freshness threshold. SMTP evidence persists after a page reload.
- `uat_disable`: admin-only emergency off switch for both commercial flags. It does not revoke already accepted email or active licenses. Public activation is not part of this release.
- Login fallback uses existing SAIKI admin password and actor authorization. No new account or separate authentication service.

## Acceptance boundary

A passed component test does not prove the complete customer checkout-to-desktop lifecycle, real bank settlement, outbox SMTP delivery, renewal/upgrade/cancellation end-to-end, or license activation. Keep public ordering and email delivery disabled until all remaining integrated acceptance tests are completed. Record the actual test inbox receipt after observing the message. Any manual test receipt is an attestation, not an automated inbox check. The deployment runner will never activate either global flag.

## Migration and rollback

The migration is additive and namespaced. Apply it through the scoped Supabase Management API for the existing SAIKI website project. It verifies the active administrator and disabled reviewed commercial configuration before creating objects. It does not touch the BlastMail schema, existing cron jobs, keys, templates or bank details. If code deployment fails after successful migration, the previous website remains compatible with the added SQL objects. Do not drop evidence automatically; use a separately reviewed rollback if needed.
