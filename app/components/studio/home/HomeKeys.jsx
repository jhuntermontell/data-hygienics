import { Check } from "lucide-react"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import { NightSection } from "@/app/components/brand/Surface"
import { ACCESS_RULES, STUDIO } from "@/lib/content/studio"
import { H2 } from "./HomeParts"

// 4. The custody promise: the six access rules, the AI line and the custody
// readout, all from lib/content/studio.js so every studio page says them the
// same way.
export default function HomeKeys() {
  return (
    <NightSection aria-labelledby="keys-heading" className="py-16 sm:py-24">
      <FoldRule tone="night" />
      <Readout tone="night" label className="mt-7">
        {ACCESS_RULES.eyebrow}
      </Readout>
      <h2 id="keys-heading" className={`mt-3 ${H2}`}>
        {ACCESS_RULES.heading}
      </h2>
      <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-5 list-none p-0 m-0 max-w-5xl">
        {ACCESS_RULES.items.map((item) => (
          <li key={item} className="flex gap-3 text-[1.0625rem] leading-relaxed text-night-ink-2">
            <Check className="mt-1 w-5 h-5 shrink-0 text-night-accent" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-12 max-w-3xl">
        <FoldRule tone="night" />
        <p className="mt-6 font-display font-medium text-[1.375rem] sm:text-[1.75rem] leading-snug tracking-[-0.01em] text-white text-balance">
          {STUDIO.ai.short}
        </p>
      </div>
      <Readout tone="night" className="mt-10">
        {ACCESS_RULES.readout}
      </Readout>
    </NightSection>
  )
}
