# JobSeek Studio commercial readiness

## Public flow
Select a plan, review duration and indicative price, complete checkout, and receive an opaque reference. The server validates the current catalog and terms. An ambiguous response is retried with the same idempotency key and original data. The admin approves the request and selects an active bank account. The secure payment link accepts evidence through private signed upload; the administrator verifies the actual bank transaction and manually assigns the desktop license. Email is queued in the existing outbox, not sent from the browser.

## Launch controls
1. Confirm the existing authorized administrator UUID in JOBSEEK_ADMIN_ACTOR_ID. Do not use a fabricated UUID. Use the existing admin portal and Launch readiness tab.
2. Review the current catalog against desktop entitlement and record reconciliation. Configure an active payment account and enable the required transactional templates.
3. Verify existing SMTP settings from Launch readiness (connection only, no message). Confirm scheduler invocation of the protected worker, outbox settlement, and controlled test inbox delivery. The worker secret is never shown in the browser.
4. Keep public ordering disabled until these prerequisites, a controlled payment upload, bank reconciliation, and license delivery have been tested in an isolated environment. Then use the existing deployment and database administration process to enable ordering and email. Do not expose secrets or use production customers for tests.

No migration, configuration change or live payment is performed by this source release. No payment gateway or automatic debit is introduced. The readiness panel distinguishes configuration checks from verified delivery. Full acceptance requires actual deployment credentials and the approved controlled commercial environment.
