# Get Paid for Automation Live 2027 — draft review

The draft adds a separate, two-day, in-person seminar to the home page. It does not edit the
ten existing workshops, their database rows, the workshop checkout, or the cohort pathway.

## Owner-approved planning assumptions

- Accra, Ghana; two days; dates and venue not yet confirmed.
- Proposed 9:00 AM–5:00 PM GMT agenda both days; 50 seats across all tickets.
- Early bird GHS 850; Standard GHS 1,100; VIP GHS 1,600 includes private 60-minute mentoring.
- Section order: overview, audience, two-day agenda, practical case and toolkit, instructor,
  ticket pricing, registration and FAQs.
- Seminar is business training, not certification. It guarantees no contracts, income or work.

## Review and deployment safety

The page is in `seminars/get-paid-for-automation-live-2027/index.html`, with a homepage include.
The build includes both in opt-in local review builds (SEMINAR_DRAFT_PREVIEW=1 npm run build) and the explicitly named Cloudflare preview branch
`draft/get-paid-for-automation-live-2027` only. No live form, waitlist, Paystack checkout or
database integration exists. The page is noindex/nofollow and intentionally absent from sitemap.

Run `node --test tests/seminar-preview.test.mjs` to check production exclusion and preview inclusion.
It builds with inert local placeholders and does not contact the production database.

## Required before public launch

- Confirm dates and venue, catering/inclusions, early-bird quantity or cutoff, and mentoring logistics.
- Finalize attendee materials, practical exercise and certificate of participation.
- Confirm applicable in-person cancellation/refund policy and operating terms.
- Implement and test seminar-specific ticket inventory, checkout, payment webhook reconciliation
  and admin booking records. Reuse existing safe patterns where appropriate, but do not
  change the ten workshops or cohort payments.
- Verify actual Paystack MoMo/card availability and all three approved ticket amounts.
- Securely enforce the shared 50-seat cap across tiers on the server. Test duplicate attempts,
  simultaneous checkout, abandoned reservations, confirmed payment and cancellation/refund.
- Conduct complete responsive and accessibility review.
- Only after explicit owner approval: replace the draft status, publish confirmed details,
  remove the build preview guard and noindex, add the route to the sitemap, and deploy through
  an approved PR to main.
