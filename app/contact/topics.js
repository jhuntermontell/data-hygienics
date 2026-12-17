// Topics a link can preselect on the contact form, keyed by the ?topic= slug
// (/contact?topic=tune-up). Only these slugs are accepted: any other value is
// ignored, and query text is never shown on the page or sent with a message.
//
// One entry per topic. `label` is shown above the form as "About: <label>".
// `field` goes to Formspree as `topic`, and `_subject` becomes
// "<field> inquiry" unless `subject` is set. `hint`, optional, sits under the
// message box. To add a topic, add one line, for example:
//   website: { label: "A new or rebuilt website", field: "Website" },
// The Tune-Up names match TUNE_UP.name and TUNE_UP.shortName in
// lib/content/tune-up.js, so change them together.

export const CONTACT_TOPICS = {
  "tune-up": { label: "Ministry Tech & Security Tune-Up", field: "Ministry Tune-Up", hint: "Tell us your ministry's name and a few times that would work for a free 20-minute call." },
}

// The topic for a raw search param value, or null. A repeated param arrives as
// an array and is ignored, as is any slug not listed above.
export function contactTopic(value) {
  if (typeof value !== "string" || !Object.hasOwn(CONTACT_TOPICS, value)) return null
  const topic = CONTACT_TOPICS[value]
  return { ...topic, subject: topic.subject ?? `${topic.field} inquiry` }
}
