-- Migration: three more columns on project inquiries (app/api/inquiries; the
-- form on /start-a-project). Owner's strategy decision of Dec 16, 2026, memo
-- section 5, item 6: store a ref tag, and ask how the visitor heard about
-- Hunter and whether the organization keeps patient health information or
-- takes card numbers itself. Runs after 20261216_project_inquiries.sql.
--
--   ref             The short tag on the link the visitor followed to the
--                   site, such as ?ref=li-page (the LinkedIn company page) or
--                   ?ref=li-hunter (Hunter's own profile). The browser keeps
--                   the first one a tab lands with (app/components/
--                   RefCapture.jsx) and sends it with the inquiry; the route
--                   stores it only if it is lowercase letters, digits and
--                   hyphens, at most 32 characters (cleanRef in
--                   lib/intake/fields.js). Separate from `source`, which
--                   comes from ?for= on /start-a-project.
--   heard_from      "How did you hear about Hunter?" (step 3, optional):
--                   linkedin, referral, search, church_network, event, other.
--   sensitive_data  Patient health information or card numbers (step 2,
--                   optional): health, cards, both, neither, not_sure.
--
-- Like the other answer columns, these hold stored keys from
-- lib/intake/fields.js (never labels) and carry no CHECK constraints, so a
-- new choice can never break an insert. Access and retention are the
-- table's: row-level security with no policies, service role only, and the
-- 12-month delete in 20261216_project_inquiries.sql covers these columns too.
--
-- Until this runs, an insert naming these columns fails; the route then
-- stores the row without them and logs a warning that names this file
-- (deliverInquiry in lib/intake/email.js). Hunter's notification email
-- carries all three answers either way.
--
-- Idempotent: re-running is safe.

ALTER TABLE project_inquiries ADD COLUMN IF NOT EXISTS ref TEXT;
ALTER TABLE project_inquiries ADD COLUMN IF NOT EXISTS heard_from TEXT;
ALTER TABLE project_inquiries ADD COLUMN IF NOT EXISTS sensitive_data TEXT;

-- PostgREST caches the table's columns; reload it so inserts can use the new
-- ones at once rather than after the next automatic reload.
NOTIFY pgrst, 'reload schema';
