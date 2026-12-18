// Analytics events. Exactly ten events exist on the site (CLAUDE.md lists
// them): chip_clicked, path_completed, step_done, path_saved, the two
// membership funnel events join_viewed and join_started, map_checked, and the
// studio intake trio intake_started, intake_submitted and call_booked.
//
// map_checked: the home map never reaches a server, so home_map_results only counts signed-in members; without this event the intake-to-readout funnel for the free tier (most of the audience) is invisible, and that funnel decides whether the Watch's device half gets a year two. Props are bucketed so no single home is described.
//
// intake_started, intake_submitted, call_booked: the studio's pilot (Jan 4 to Feb 26, 2027, reviewed on Mar 1, 2027, with the services' go or no-go on Jun 30, 2027; studio plan section 9) is decided by conversion from service page to form to booked call. Those three steps happen on this site and nowhere else; without them the only number available is finished inquiries, which cannot show where people give up. Later steps (proposal, signature) happen off the site and are counted by hand in project_inquiries. Props are buckets only: no names, emails, domains or free text.
//   intake_started    the first answer in step 1 of /start-a-project is chosen; { source: "ministry" | "office" | "services" | "home" | "tool" | "library" | "direct" }
//   intake_submitted  the inquiry API returns success; { org_type, logins_band, need (the first need chosen), not_sure: true | false }
//   call_booked       the calendar embed reports a booking; { length: "20" | "45" }
//
// `track` is safe to call anywhere: it no-ops on the server and when the
// Vercel package is unavailable, and logs in development so events can be checked
// in the browser console without a dashboard.
import { track as vercelTrack } from "@vercel/analytics"

export const EVENTS = Object.freeze({
  chipClicked: "chip_clicked",
  pathCompleted: "path_completed",
  stepDone: "step_done",
  pathSaved: "path_saved",
  joinViewed: "join_viewed",
  joinStarted: "join_started",
  mapChecked: "map_checked",
  intakeStarted: "intake_started",
  intakeSubmitted: "intake_submitted",
  callBooked: "call_booked",
})

export function track(name, props = {}) {
  if (typeof window === "undefined") return
  try {
    if (process.env.NODE_ENV !== "production") console.debug("[analytics]", name, props)
    vercelTrack(name, props)
  } catch {
    // Never let analytics break the page.
  }
}
