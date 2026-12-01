# Test report: C2C marketplace (class 11, 24 Nov 2026)

Student: Leopoldo Martinez (F15381071) · Course: AI-Assisted Digital Product Development (Prof. Yi-Ning Tu) · System under test: https://immba-copia.vercel.app

## What the class asked
"Testing & Verification: test it, break it, fix it, verify it." Eleven kinds of test (functional, integration, end to end, access control, positive/negative, boundary, usability, UAT, security-related, feedback/notification, regression), a worksheet with 18 seller cases and 18 buyer cases per website, an issue log (Bug / Missing Requirement / Usability / Security / Suggestion; Critical / Major / Minor) and screenshots. In the class each student tests **four classmates' sites** (two as buyer, two as seller; slide 18). This report is a **self-test of my own site**, a dry run of the same worksheet. It does not replace the four peer tests.

## How I tested (and what I could not)
| Layer | How | Result |
|---|---|---|
| Rules (pure functions) | `npm test`, 59 tests (11 new in `tests/trade.test.js`) | 59 / 59 |
| Database permissions | `testing/permissions-tests.sql`: 28 cases, run in production inside a transaction that cannot commit | 25 / 28 before v8, **28 / 28 after** |
| Anonymous access | anon key over REST (read-only) | orders, order lines, profiles, audit: `[]`; RPCs: 401 |
| Full purchase with clicks | production, super-admin session of the student's own Chrome: add to cart → checkout → I have paid → confirm → ready → shipped → received | order #1001 Completed, stock 10/2/8, 1 order despite a double submit |
| Not done | peer sites, real second account, first-time users (UAT), logout and non-admin URL checks, e-mail delivery | listed as *Pending (student)* in the worksheet |

I did not type any password. Test data: one order (#1001, ref CLASS11-TEST). **It is still in production** (see `testing/cleanup-test-order.sql`).

## Bugs and gaps found, and what I did
| # | Type / severity | What | State |
|---|---|---|---|
| 1 | Bug · Critical | Students could not register: "email rate limit exceeded". The project allows 2 e-mails/hour (default SMTP). | **Fixed in production** (Confirm email turned off, one stuck account confirmed). Needs custom SMTP to re-enable verification. |
| 2 | Security · Major | A seller could rename an approved listing, even to "imMBA Demo Store", without re-review (tests T12/T13 failed). | **Fixed in production** (`supabase/v8.sql`), 28/28 after. |
| 3 | Missing Requirement · Major | No "Forgot password" for members on `/account.html` (only on the admin login). | **Fixed and deployed** (checked as a visitor) |
| 4 | Bug · Minor | Marketplace cards cut the description at 90 characters mid-sentence. | **Fixed and deployed** (3-line clamp, checked in production) |
| 5 | Bug · Minor | Quantity 2.7 accepted by the cart box. | **Fixed and deployed** (`cartAdd` + tests) |
| 6 | Missing Requirement · Major | E-mail verification now off (consequence of #1). | Open: set up SMTP (Resend/Brevo), re-enable, raise the limit |
| 7 | Missing Requirement · Major | No notifications (e-mail) for new order / payment / shipment. | Open (needs the SMTP of #6) |
| 8 | Usability · Major | "How to pay" showed only the default text. | **Fixed in production** 30 Nov: class-demo instructions saved in Marketplace settings (no real money, no bank details) |
| 9 | Suggestion · Minor | Password rule was only 6 characters. | **Partly fixed** 30 Nov: new passwords need 8 characters in the browser; the Supabase server setting was not changed |
| 10 | Suggestion · Minor | Double submit is blocked only in the browser (no server idempotency key). Not reproduced. | Open |
| 11 | Test mistake | T11 failed because my test listing was already approved. | Test fixed |

Regression: after v8 the whole permission battery was run again (28/28) and `npm test` (59/59). The production purchase was done **before** the front-end fixes were deployed; after deploying, cards, the member password-reset screen and the signed-out redirects were checked as a visitor, but the purchase itself was not repeated.

## Follow-up, 30 November
Run on the live site with the super admin account (one account playing buyer, administrator and demo-store seller, so it does not show separation between people).

| Check | Result |
|---|---|
| Order #1006 (NT$ 124): placed → "I have paid" (ref DEMO-1006) → payment confirmed in the back office → ready to ship → shipped → received | **Pass**, ends as Completed |
| New payment instructions shown on the unpaid order | Pass |
| Transactions CSV download with financial summary | Pass |

| # | Type / severity | What | State |
|---|---|---|---|
| 12 | Bug · Major | An administrator saw "Confirm payment received" on their own order in **My orders**. | **Fixed and deployed**: each screen shows only its role's buttons (2 new automated tests; not re-checked by hand in production with an order waiting for confirmation) |
| 13 | Bug · Minor | New listing started with price 0, and 0 was accepted by the form. | **Fixed and deployed** in the form. Database rule (`supabase/v9.sql`) **applied in production** 30 Nov (SQL editor: success) |
| 14 | Missing Requirement · Minor | No page explaining the roles. | **Added**: `/project.html?doc=roles` |

Later the same day (1 December in Taiwan): the Sales badge and **To process** now include orders from the moment they are placed (class 10: "Order created → seller notified"), and the seller screen no longer offers the buyer's buttons when one account is both (2 more automated tests; `npm test` 67/67).

Still open from #12: the database still lets an administrator confirm the payment of an order they placed themselves (from the back office).

`npm test`: 65/65.

## Peer testing (the class's main task)
Done only in part (some cases could not be run). The filled worksheet and its screenshots are kept out of this public repository because they concern classmates' sites.

## Evidence
`testing/evidence/` · `S01` cut descriptions (fail) · `S02` order #1001 Completed · `S03` database check · `permissions-test-output.txt` · worksheet `testing/C2C_Peer_System_Testing_Worksheet_SELF-TEST_Leopoldo.docx`.
