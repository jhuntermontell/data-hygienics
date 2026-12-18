// The site's illustrations: one entry per file in public/images/illustrations/,
// with its size and its alt text. Pages and copy modules name an illustration
// by key (`illustration: "emptyDesk"`); app/components/brand/Illustration.jsx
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
//   An illustration that carries words of its own (the reset screen's text) or
//   stands alone gets a real description.
// - `surface` is the background the art was drawn for. The lone key is
//   white on transparent and vanishes on a day surface.
//
// The pictures were generated with an image model from prompts written for
// this style, then trimmed and converted. Regenerate one in the same style
// rather than mixing in a different look.

const DIR = "/images/illustrations"

export const ILLUSTRATIONS = {
  // Hero on the homepage and both Tune-Up pages (owner's picture, Dec 17,
  // 2026: it replaced the reset-code card). The person who ran the accounts
  // has left: an empty chair, a packed box and a laptop still open. The desk
  // is white and the background is transparent, so it reads on navy.
  emptyDesk: {
    src: `${DIR}/empty-desk.webp`,
    width: 1180,
    height: 1106,
    surface: "night",
    alt: "An empty office chair pulled back from a desk. On the desk are an open laptop and a packed box of folders, and an unplugged cord hangs over the edge.",
  },
  // The heroes' picture before the empty desk. No page uses it now; the key
  // and the file stay so a page can name it again.
  resetCode: {
    src: `${DIR}/reset-code.webp`,
    width: 1202,
    height: 1164,
    surface: "night",
    alt: "A password reset screen that says a code was sent to a Gmail address with most of its letters hidden. A handwritten note beside it asks: Whose email is that?",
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
