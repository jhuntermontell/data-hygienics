-- Migration: hardening (admin flag on insert, promo lockdown, IR deletes,
-- inquiry constraints, news_cache schema drift). Dec 17, 2026.
--
-- NOT APPLIED. The owner must review this file and apply it by hand in the
-- Supabase SQL editor. Nothing in the app depends on it having run: every
-- route below already works against the database as it is today. Apply it
-- after the code from the same change is deployed (part 2 assumes
-- app/api/promo/redeem does all its reads and writes with the service role,
-- which it does from that change on).
--
-- Idempotent: IF EXISTS / IF NOT EXISTS / CREATE OR REPLACE throughout, so
-- re-running is safe.
--
-- What each part does:
--
--   1. profiles: a BEFORE INSERT trigger that forces is_admin to false
--      unless the caller's role is service_role, postgres or supabase_admin.
--      The existing guard_admin_flag trigger covers UPDATE only, and the
--      "Users can insert own profile" policy lets a signed-in user insert
--      their own row, so today a user without a profile row could create
--      one with is_admin = true. Also pins search_path on the guard
--      functions (prevent_self_admin_promotion, check_ir_plan_ownership),
--      bodies otherwise unchanged.
--      Note: both admin guards read current_setting('role'). A SQL editor
--      session that never ran SET ROLE may report 'none', which the guards
--      treat as untrusted. To grant admin by hand, run inside a transaction:
--        BEGIN; SET LOCAL ROLE postgres;
--        UPDATE profiles SET is_admin = true WHERE id = '<user id>';
--        COMMIT;
--
--   2. promo codes: drops "Anyone can read promo codes to validate them"
--      (any signed-in user could list every code) and "Users can redeem
--      codes" (a user could insert their own redemption and skip the
--      route's checks and use count). Only the service role, through
--      app/api/promo/redeem, writes redemptions now. Users keep "Users can
--      see their own redemptions". One narrow read policy replaces the
--      dropped one: a user may read the codes they have redeemed, because
--      lib/stripe/subscription.js reads its own redemptions in the browser
--      with the code embedded (promo_redemptions -> promo_codes); without
--      it, promo members would show as free in the UI.
--
--   3. ir_incidents and ir_exercises: DELETE policies scoped to the owner
--      (ir_plans already has one), and an index on ir_exercises(user_id)
--      for the per-user reads and RLS checks.
--
--   4. project_inquiries: a CHECK that email or phone is present, and
--      length caps on name (200) and notes (4000), above the form's own
--      limits (lib/intake/fields.js: name 120, notes 2000), so they only
--      stop a write that bypassed the route. Both are NOT VALID: existing
--      rows aren't checked; new and updated rows are. Run
--        ALTER TABLE project_inquiries VALIDATE CONSTRAINT <name>;
--      later to check old rows too. The created_at index for the 12-month
--      retention delete already exists (20261216_project_inquiries.sql); the
--      statement here is a no-op that makes sure.
--
--   5. news_cache: production has a cached_at column that no migration
--      created (the dashboard orders the feed by it). Add it here so the
--      migrations match production (a no-op there), and index
--      (industry, cached_at DESC) for the dashboard's per-industry read.

-- 1. profiles: admin flag guards ---------------------------------------------

CREATE OR REPLACE FUNCTION public.prevent_self_admin_promotion()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NEW.is_admin IS DISTINCT FROM OLD.is_admin THEN
    IF current_setting('role') NOT IN ('service_role', 'postgres', 'supabase_admin') THEN
      NEW.is_admin := OLD.is_admin;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.prevent_admin_on_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF current_setting('role') NOT IN ('service_role', 'postgres', 'supabase_admin') THEN
    NEW.is_admin := false;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_admin_flag_insert ON public.profiles;
CREATE TRIGGER guard_admin_flag_insert
  BEFORE INSERT ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_admin_on_insert();

-- Same check as 20260410_ir_plan_tables.sql, with the table schema-qualified
-- so the empty search_path holds.
CREATE OR REPLACE FUNCTION public.check_ir_plan_ownership()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.ir_plans WHERE id = NEW.plan_id AND user_id = NEW.user_id
  ) THEN
    RAISE EXCEPTION 'plan_id does not belong to user_id';
  END IF;
  RETURN NEW;
END;
$$;

-- 2. promo codes: service role writes only ----------------------------------

DROP POLICY IF EXISTS "Anyone can read promo codes to validate them" ON public.promo_codes;
DROP POLICY IF EXISTS "Users can redeem codes" ON public.promo_redemptions;

DROP POLICY IF EXISTS "Users can read codes they redeemed" ON public.promo_codes;
CREATE POLICY "Users can read codes they redeemed"
  ON public.promo_codes FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.promo_redemptions r
      WHERE r.promo_code_id = promo_codes.id
        AND r.user_id = (SELECT auth.uid())
    )
  );

-- 3. IR incidents and exercises: owner deletes, user index -------------------

DROP POLICY IF EXISTS "ir_incidents_delete" ON public.ir_incidents;
CREATE POLICY "ir_incidents_delete"
  ON public.ir_incidents FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "ir_exercises_delete" ON public.ir_exercises;
CREATE POLICY "ir_exercises_delete"
  ON public.ir_exercises FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE INDEX IF NOT EXISTS idx_ir_exercises_user ON public.ir_exercises (user_id);

-- 4. project_inquiries: contact present, length caps, retention index --------

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'project_inquiries_contact_present'
      AND conrelid = 'public.project_inquiries'::regclass
  ) THEN
    ALTER TABLE public.project_inquiries
      ADD CONSTRAINT project_inquiries_contact_present
      CHECK (coalesce(btrim(email), '') <> '' OR coalesce(btrim(phone), '') <> '')
      NOT VALID;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'project_inquiries_name_length'
      AND conrelid = 'public.project_inquiries'::regclass
  ) THEN
    ALTER TABLE public.project_inquiries
      ADD CONSTRAINT project_inquiries_name_length
      CHECK (char_length(name) <= 200)
      NOT VALID;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'project_inquiries_notes_length'
      AND conrelid = 'public.project_inquiries'::regclass
  ) THEN
    ALTER TABLE public.project_inquiries
      ADD CONSTRAINT project_inquiries_notes_length
      CHECK (notes IS NULL OR char_length(notes) <= 4000)
      NOT VALID;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS project_inquiries_created_at_idx
  ON public.project_inquiries (created_at DESC);

-- 5. news_cache: cached_at, as production has it ----------------------------

ALTER TABLE public.news_cache
  ADD COLUMN IF NOT EXISTS cached_at TIMESTAMPTZ NOT NULL DEFAULT now();

CREATE INDEX IF NOT EXISTS idx_news_cache_industry_cached_at
  ON public.news_cache (industry, cached_at DESC);
