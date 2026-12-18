// The hero key ring, drawn as vector so it stays sharp at any size and uses
// the site's own colors and readout face. Five keys carry a tag naming what
// they open; the sixth is only an outline with a blank tag: the key somebody
// else still holds. Labels come from lib/content/illustrations.js, so the
// words are real text a person can edit, never pixels.
//
// Night surfaces only: the keys are white on transparent. Geometry is worked
// out below from a few numbers (ring, fan angles, key lengths), so a change
// to one of them moves everything that hangs from it.

const NAVY = "#0F172A"
const WHITE = "#F8FAFC"
const SLATE = "#CBD5E1"
const MUTED = "#94A3B8"
const COBALT = "#1D4ED8"
const TEAL = "#0F8F83"

const WIDTH = 400
const HEIGHT = 392
const RING = { x: 200, y: 78, r: 70 }
const BLADE = 5.5 // half the blade's width
const HOLE = 5.2 // radius of the hole in each bow
const TAG_HEIGHT = 34
const TAG_ROWS = [304, 352] // tags alternate between two rows so they never collide
const FONT = 11
const CHAR = 7.28 // advance of one readout character at FONT, tracking included

// angle: degrees from straight down, negative to the left. cuts: how deep each
// notch of the bitting goes (1 shallow to 5 deep), read from the tip upward.
const KEYS = [
  { angle: -65, length: 110, bow: "round", fill: WHITE, cuts: [3, 5, 2, 4] },
  { angle: -39, length: 104, bow: "hex", fill: COBALT, cuts: [2, 4, 5, 3] },
  { angle: -13, length: 116, bow: "round", fill: WHITE, cuts: [5, 2, 4, 3] },
  { angle: 13, length: 108, bow: "square", fill: SLATE, cuts: [3, 4, 2, 5] },
  { angle: 39, length: 112, bow: "hex", fill: WHITE, cuts: [4, 2, 5, 3] },
  { angle: 65, length: 104, bow: "round", ghost: true, cuts: [3, 5, 2, 4] },
]

const n = (value) => Math.round(value * 100) / 100
const rad = (degrees) => (degrees * Math.PI) / 180

// The blade, pointing down from a hole at the origin: a straight spine on the
// left, a pointed tip, then V-notches up the right side to a shoulder. Left
// open at the top, where the bow covers it.
function bladePath(length, cuts) {
  const top = 15
  const peak = BLADE + 6
  const points = [`M${-BLADE} ${top}`, `L${-BLADE} ${length - 6}`, `L0 ${length}`, `L${BLADE} ${length - 6}`, `L${peak} ${length - 11}`]
  let y = length - 11
  for (const depth of cuts) {
    points.push(`L${peak - depth} ${n(y - 5)}`, `L${peak} ${n(y - 10)}`)
    y -= 10
  }
  points.push(`L${peak} ${n(y - 3)}`, `L${BLADE} ${n(y - 8)}`, `L${BLADE} ${top}`)
  return points.join(" ")
}

// The bow (the part you hold), centered a little below the hole.
function Bow({ shape, ...paint }) {
  if (shape === "hex") {
    const points = [0, 60, 120, 180, 240, 300].map((a) => `${n(15 * Math.cos(rad(a)))},${n(4 + 15 * Math.sin(rad(a)))}`).join(" ")
    return <polygon points={points} strokeLinejoin="round" {...paint} />
  }
  if (shape === "square") return <rect x={-13.5} y={-9.5} width={27} height={27} rx={6} {...paint} />
  return <circle cx={0} cy={4} r={15} {...paint} />
}

// Where a key's hole sits on the ring.
const holeAt = (angle) => ({ x: n(RING.x + RING.r * Math.sin(rad(angle))), y: n(RING.y + RING.r * Math.cos(rad(angle))) })

function Key({ angle, length, bow, fill, ghost, cuts }) {
  const hole = holeAt(angle)
  const blade = bladePath(length, cuts)
  const place = `translate(${hole.x} ${hole.y}) rotate(${-angle})`
  if (ghost) {
    // The key that isn't on the ring any more: a thin outline, nothing filled.
    const outline = { fill: WHITE, fillOpacity: 0.04, stroke: MUTED, strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" }
    return (
      <g transform={place}>
        <path d={blade} {...outline} />
        <Bow shape={bow} {...outline} />
        <circle cx={0} cy={0} r={HOLE} fill="none" stroke={MUTED} strokeWidth={1.25} />
      </g>
    )
  }
  return (
    <g transform={place}>
      <path d={`${blade} Z`} fill={fill} />
      <Bow shape={bow} fill={fill} stroke={fill} strokeWidth={1.5} />
      {/* The hole the ring runs through, and the groove milled down the blade. */}
      <circle cx={0} cy={0} r={HOLE} fill={NAVY} />
      <path d={`M-1 27 V${length - 14}`} stroke={NAVY} strokeOpacity={0.26} strokeWidth={1.5} strokeLinecap="round" />
    </g>
  )
}

// A string from the key's tip down to a paper tag with chamfered shoulders.
function Tag({ keyDef, row, label }) {
  const reach = RING.r + keyDef.length
  const tip = { x: RING.x + reach * Math.sin(rad(keyDef.angle)), y: RING.y + reach * Math.cos(rad(keyDef.angle)) }
  const text = (label || "").toUpperCase()
  const width = text ? Math.max(56, text.length * CHAR + 22) : 60
  const half = width / 2
  const x = Math.min(WIDTH - half - 4, Math.max(half + 4, tip.x))
  const y = TAG_ROWS[row]
  const outline = `M${n(x - half + 8)} ${y} H${n(x + half - 8)} L${n(x + half)} ${y + 8} V${y + TAG_HEIGHT} H${n(x - half)} V${y + 8} Z`
  const string = `M${n(tip.x)} ${n(tip.y)} C${n(tip.x)} ${n(tip.y + 44)} ${n(x)} ${n(y - 40)} ${n(x)} ${y + 6}`
  const dash = keyDef.ghost ? "3.5 3.5" : undefined
  return (
    <g>
      <path d={string} fill="none" stroke={MUTED} strokeWidth={1} strokeLinecap="round" strokeDasharray={dash} />
      {keyDef.ghost ? (
        <path d={outline} fill="none" stroke={MUTED} strokeWidth={1.25} strokeLinejoin="round" strokeDasharray={dash} />
      ) : (
        <>
          <path d={outline} fill={WHITE} stroke={WHITE} strokeWidth={1.5} strokeLinejoin="round" />
          <circle cx={n(x)} cy={y + 7} r={2.1} fill={NAVY} />
          <text
            x={n(x)}
            y={y + 25.5}
            textAnchor="middle"
            fill={NAVY}
            fontSize={FONT}
            fontWeight={600}
            letterSpacing="0.06em"
            style={{ fontFamily: "var(--font-readout-face), ui-monospace, monospace" }}
          >
            {text}
          </text>
        </>
      )}
    </g>
  )
}

export default function KeyRingArt({ labels = [], alt = "", className = "" }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : "true"}
      className={`block w-full h-auto ${className}`}
    >
      {/* Tags first, so every string runs behind the keys. */}
      {KEYS.map((keyDef, i) => (
        <Tag key={`tag-${keyDef.angle}`} keyDef={keyDef} row={i % 2} label={keyDef.ghost ? "" : labels[i]} />
      ))}
      <defs>
        {/* The holes of the keys that are on the ring, to show it running through them. */}
        <clipPath id="key-ring-holes">
          {KEYS.filter((keyDef) => !keyDef.ghost).map((keyDef) => {
            const hole = holeAt(keyDef.angle)
            return <circle key={keyDef.angle} cx={hole.x} cy={hole.y} r={HOLE} />
          })}
        </clipPath>
      </defs>
      <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke={TEAL} strokeWidth={6} />
      {KEYS.map((keyDef) => (
        <Key key={`key-${keyDef.angle}`} {...keyDef} />
      ))}
      <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke={TEAL} strokeWidth={6} clipPath="url(#key-ring-holes)" />
    </svg>
  )
}
