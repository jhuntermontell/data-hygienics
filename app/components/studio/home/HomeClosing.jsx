import Link from "next/link"
import FoldRule from "@/app/components/brand/FoldRule"
import { NightSection } from "@/app/components/brand/Surface"
import ContactPaths from "@/app/components/studio/ContactPaths"
import { H2 } from "./HomeParts"

// 9. The ask: the contact paths side by side (the form, call or text once
// CONTACT.phone is set, and email), the response and capacity readout
// ContactPaths adds, then one quiet line for anyone with a problem happening
// now.
export default function HomeClosing({ closing }) {
  return (
    <NightSection aria-labelledby="closing-heading" className="py-16 sm:py-24">
      <div className="max-w-2xl">
        <FoldRule tone="night" />
        <h2 id="closing-heading" className={`mt-7 ${H2}`}>
          {closing.heading}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-night-ink-2">{closing.body}</p>
      </div>
      <ContactPaths
        tone="night"
        className="mt-10"
        formHref={closing.form.href}
        formLabel={closing.form.label}
        showCapacity
      />
      <p className="mt-8 text-[15px] text-night-ink-2">
        {closing.urgent.lead}{" "}
        <Link
          href={closing.urgent.href}
          className="font-semibold text-white underline underline-offset-4 decoration-night-line-2 hover:decoration-white rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"
        >
          {closing.urgent.label}
        </Link>
      </p>
    </NightSection>
  )
}
