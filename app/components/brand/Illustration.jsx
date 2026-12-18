import Image from "next/image"
import { ILLUSTRATIONS } from "@/lib/content/illustrations"
import KeyRingArt from "./KeyRingArt"

// One of the site's illustrations, by key (lib/content/illustrations.js,
// which also holds the rules for what may be added). Renders nothing for an
// unknown or missing key, so copy can name an illustration before its file
// lands. `sizes` should say how wide the picture really gets: most are small.
// `className` goes on the image; pass `fit` to hold it inside a fixed box
// (object-contain) instead of letting its own shape set the height.
export default function Illustration({ name, sizes = "(min-width: 1024px) 24rem, 100vw", fit = false, className = "" }) {
  const art = name ? ILLUSTRATIONS[name] : null
  // Drawn in code (the hero key rings): no file, labels as real text.
  if (art?.art === "keyRing") return <KeyRingArt labels={art.labels} alt={art.alt} className={className} />
  if (!art?.src) return null
  return (
    <Image
      src={art.src}
      alt={art.alt || ""}
      width={art.width}
      height={art.height}
      sizes={sizes}
      className={`block ${fit ? "w-full h-full object-contain" : "w-full h-auto"} ${className}`}
    />
  )
}
