import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import { DaySection } from "@/app/components/brand/Surface"
import { H2 } from "./HomeParts"

// 2. The problems people recognize before any offer: one fold rule per item.
export default function HomeSituation({ situation }) {
  return (
    <DaySection field aria-labelledby="situation-heading" className="py-16 sm:py-24 border-b border-[#E2E8F0]">
      <FoldRule />
      <Readout label className="mt-7">
        {situation.eyebrow}
      </Readout>
      <h2 id="situation-heading" className={`mt-3 max-w-3xl ${H2}`}>
        {situation.heading}
      </h2>
      <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-8 list-none p-0 m-0">
        {situation.items.map((item) => (
          <li key={item}>
            <FoldRule />
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#334155]">{item}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-2xl text-[#475569] leading-relaxed">{situation.after}</p>
    </DaySection>
  )
}
