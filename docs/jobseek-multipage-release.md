# JobSeek multipage release

- Routes: /{id,en}/jobseek-studio/pricing, /demo, /checkout?plan=CODE. Checkout noindex.
- Pricing uses the existing published catalog API. No hardcoded price changes or token allowances. Every plan exposes all quota definitions in a native modal sized at 75% of viewport width and height, all 15 quotas in a responsive grid.
- Calculator preserves the 15-feature deterministic recommendation logic and 17 activity inputs.
- Existing SAIKI Admin session is reused in the same tab. Configure JOBSEEK_ADMIN_ACTOR_ID server-side to the UUID of an existing authorized JobSeek admin actor; each request must pass the existing admin_check RPC. No default actor and no authentication bypass. Do not put it in a NEXT_PUBLIC variable. Existing individual bearer-auth API clients remain compatible. Shared portal credentials do not provide individual attribution.
- Preserve JOBSEEK_WEB_ENABLED, JOBSEEK_ORDERING_ENABLED, JOBSEEK_EMAIL_ENABLED and all database settings. Do not enable ordering/email until gateway, catalog reconciliation, payment storage, worker, SMTP and admin checks are verified.
- Browser acceptance: both locales, 320/393/768/1440 px, keyboard and Escape modal, internal overflow only when needed, five plans and all quota descriptions, sliders and exact inputs, checkout selected plan and disabled ordering, mobile Practice Lab, manual feature carousel and CargoGrid.

- Reference-based claymorphism comparison: 15 catalog quotas and two shared local capabilities, 17 rows, five plans, actual catalog prices and explicit PRO merchandising highlight; capacity recommendation remains calculated.
