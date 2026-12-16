import Image from "next/image"
import { PERSON } from "@/lib/content/studio"

// Hunter's portrait. Renders nothing while PERSON.portrait is null
// (lib/content/studio.js), so pages can place it now and the photo appears
// when the file and its alt text land there. An optional `aspect` and focus
// point (`focusX`, `focusY`, percentages) crop the frame in CSS
// (object-cover), so the source file stays whole and the crop can change
// without re-exporting the photo.
export default function Portrait({ className = "", sizes = "(min-width: 1024px) 20rem, 100vw", preload = false }) {
  const photo = PERSON.portrait
  if (!photo?.src) return null
  const crop = photo.aspect
    ? { aspectRatio: photo.aspect, objectFit: "cover", objectPosition: `${photo.focusX ?? 50}% ${photo.focusY ?? 50}%` }
    : undefined
  return (
    <figure className={`m-0 ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt || PERSON.name}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        preload={preload}
        style={crop}
        className="block w-full h-auto"
      />
    </figure>
  )
}
