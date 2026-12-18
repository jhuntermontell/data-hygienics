// The site's illustrations: one entry per file in public/images/illustrations/,
// with its size and its alt text. Pages and copy modules name an illustration
// by key (`illustration: "keyRing"`); app/components/brand/Illustration.jsx
// renders it. Keys are referenced from copy, so add entries and never rename
// one.
//
// Pure data, import-free, so scripts/validate-content.mjs can load it (it is
// one of the validator's STUDIO_FILES).
//
// The rules for what goes here (owner decision, Dec 17, 2026):
// - Flat illustration only, in the brand's planes and colors (navy, cobalt,
//   Action Teal, white, light gray). Nothing that looks like a photograph: on
//   a site that sells work a visitor can check, a made-up photo of an office,
//   a church, a person or a document costs trust. Photos are real or absent.
// - No people, padlocks, shields, binary, glowing networks or gradients
//   (design/brand-book/personality.md, section 8).
// - Transparent WebP, so the page's own navy or Field White shows through and
//   the background always matches.
// - `alt` is "" when the words beside the picture already say what it shows.
//   An illustration that carries words of its own (the key ring's tags) or
//   stands alone gets a real description.
// - `surface` is the background the art was drawn for. The key rings and the
//   lone key are white on transparent and vanish on a day surface.
//
// Two kinds of entry. Most are files: `src`, `width`, `height`. Those were
// generated with an image model from prompts written for this style, then
// trimmed and converted; regenerate one in the same style rather than mixing
// in a different look. The hero key rings are drawn in code instead
// (`art: "keyRing"`, app/components/brand/KeyRingArt.jsx), because the
// generated ones looked crude at hero size: `labels` are the five tags, left
// to right, set in the readout face as real text. Keep each label short
// enough to fit a tag (about 15 characters).

const DIR = "/images/illustrations"

export const ILLUSTRATIONS = {
  // Hero, homepage and Business Tune-Up.
  keyRing: {
    art: "keyRing",
    labels: ["Web address", "Email", "Website", "Payments", "Social"],
    surface: "night",
    alt: "A key ring with five keys, each tagged with what it opens: web address, email, website, payments and social. A sixth key is only an outline, and its tag is blank.",
  },
  // Hero, Ministry Tune-Up.
  keyRingMinistry: {
    art: "keyRing",
    labels: ["Web address", "Email", "Website", "Giving", "Church software"],
    surface: "night",
    alt: "A key ring with five keys, each tagged with what it opens: web address, email, website, giving and church software. A sixth key is only an outline, and its tag is blank.",
  },
  // The 404 page.
  loneKey: { src: `${DIR}/lone-key.webp`, width: 871, height: 976, surface: "night", alt: "" },
  // What a Tune-Up leaves behind, in the order the page lists them.
  documents: {
    src: `${DIR}/documents.webp`,
    width: 1232,
    height: 490,
    surface: "day",
    alt: "Four printed pages side by side: a table of accounts, a dated log of changes, a one-page rule with a signature, and a numbered list of five items.",
  },
  // The homepage's four situations.
  keyHooks: { src: `${DIR}/key-hooks.webp`, width: 1068, height: 682, surface: "day", alt: "" },
  giftCardMessage: { src: `${DIR}/gift-card-message.webp`, width: 750, height: 1027, surface: "day", alt: "" },
  renewalCalendar: { src: `${DIR}/renewal-calendar.webp`, width: 1041, height: 1061, surface: "day", alt: "" },
  paperIntoChat: { src: `${DIR}/paper-into-chat.webp`, width: 968, height: 982, surface: "day", alt: "" },
  // The Threat Check: the printed card a verdict can be passed on as.
  fridgeCard: { src: `${DIR}/fridge-card.webp`, width: 802, height: 1065, surface: "day", alt: "" },
}
