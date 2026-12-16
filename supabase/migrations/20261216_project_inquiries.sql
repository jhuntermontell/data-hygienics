-- Migration: project inquiries (app/api/inquiries; the forms on
-- /start-a-project and /urgent). Studio plan of Dec 15, 2026, section 5.2.
--
-- One row per inquiry. The API route emails Hunter first and writes the row
-- second, with the service-role client, so a paused database never loses a
-- lead; `notified` records whether that email went out, so a row whose email
-- failed can be found here. The route makes `id` itself, and the
-- notification email carries the same reference.
--
-- The answer columns hold the stored keys from lib/intake/fields.js (never
-- labels). They carry no CHECK constraints on purpose: the route validates
-- every value against that file, and a new choice must never be able to
-- break an insert. `kind` and `status` are checked, because Hunter edits
-- `status` by hand.
--
-- The funnel columns (status through board_date) are filled by hand in the
-- Supabase table editor as each inquiry moves. No admin screen is built.
-- Between them they give the 90-day test its numbers: delivery hours per
-- tier, conversion at each step, the care-plan attach rate, the share that
-- chose "not sure" and the days from proposal to approval.
--
-- Access: row-level security on, with no policies, and nothing granted to
-- anon or authenticated. Only the service role (which bypasses RLS) reads or
-- writes this table. Never add a policy that lets a browser read it.
--
-- Retention: an inquiry that didn't become a project (any status but
-- `won`) is deleted 12 months after it arrived, and the privacy page says
-- so. A won inquiry is kept as the engagement letter says. Until that runs
-- on a schedule, run this by hand once a month:
--
--   DELETE FROM project_inquiries
--   WHERE status <> 'won'
--     AND created_at < now() - INTERVAL '12 months';
--
-- Idempotent: re-running is safe.

CREATE TABLE IF NOT EXISTS project_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- Which form: the three-step intake or the urgent route's short form.
  kind TEXT NOT NULL DEFAULT 'project' CHECK (kind IN ('project', 'urgent')),
  -- Where the visitor came from (?for= on /start-a-project): ministry,
  -- office, services, home, tool or direct.
  source TEXT NOT NULL DEFAULT 'direct',

  -- Step 1
  needs TEXT[] NOT NULL DEFAULT '{}',
  org_type TEXT,
  -- Step 2
  logins_band TEXT,
  email_host TEXT,
  timeline TEXT,
  budget_band TEXT,
  approvers TEXT,
  -- Step 3. The urgent form stores its "email or phone" answer in `email` or
  -- `phone`, and its one line about what happened in `notes`.
  name TEXT NOT NULL,
  org_name TEXT,
  email TEXT,
  domain TEXT,
  phone TEXT,
  reach_by TEXT,
  notes TEXT,

  -- Whether Hunter's notification email went out when the row was written.
  notified BOOLEAN NOT NULL DEFAULT false,

  -- The funnel, filled by hand.
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'booked', 'called', 'proposal_sent', 'won', 'lost', 'no_reply')),
  booked_at TIMESTAMPTZ,
  proposal_sent_at TIMESTAMPTZ,
  signed_at TIMESTAMPTZ,
  -- The signed value of the work, in US cents.
  value_cents BIGINT CHECK (value_cents IS NULL OR value_cents >= 0),
  -- Whether a Keep the Keys care plan was taken at close-out.
  care_plan BOOLEAN,
  -- Hours Hunter actually spent delivering the work, for pricing the tiers.
  delivery_hours NUMERIC(6, 2) CHECK (delivery_hours IS NULL OR delivery_hours >= 0),
  -- When the board, committee or partner next meets to decide.
  board_date DATE
);

CREATE INDEX IF NOT EXISTS project_inquiries_created_at_idx ON project_inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS project_inquiries_status_idx ON project_inquiries (status);

ALTER TABLE project_inquiries ENABLE ROW LEVEL SECURITY;

-- No policies: with RLS on, anon and signed-in users can't read or write a
-- row. Revoke the default table grants too, so nothing reaches the table
-- except the service role.
REVOKE ALL ON TABLE project_inquiries FROM anon, authenticated;

CREATE OR REPLACE FUNCTION touch_project_inquiries_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS project_inquiries_touch ON project_inquiries;
CREATE TRIGGER project_inquiries_touch
  BEFORE UPDATE ON project_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION touch_project_inquiries_updated_at();
