import Image from "next/image"
import { PERSON } from "@/lib/content/studio"

// Hunter's portrait. Renders nothing while PERSON.portrait is null
// (lib/content/studio.js), so pages can place it now and the photo appears
// when the file and its alt text land there.
export default function Portrait({ className = "", sizes = "(min-width: 1024px) 20rem, 100vw", preload = false }) {
  const photo = PERSON.portrait
  if (!photo?.src) return null
  return (
    <figure className={`m-0 ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt || PERSON.name}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        preload={preload}
        className="block w-full h-auto"
      />
    </figure>
  )
}
