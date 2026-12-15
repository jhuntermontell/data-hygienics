import FoldRule from "@/app/components/brand/FoldRule"
import { DaySection } from "@/app/components/brand/Surface"
import { H2 } from "./HomeParts"

// 8. How a project starts, as numbered steps under fold rules, so the first
// contact holds no surprises.
export default function HomeSteps({ steps }) {
  return (
    <DaySection aria-labelledby="steps-heading" className="py-16 sm:py-24">
      <h2 id="steps-heading" className={H2}>
        {steps.heading}
      </h2>
      <ol className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 list-none p-0 m-0">
        {steps.items.map((step, i) => (
          <li key={step.title}>
            <FoldRule />
            <span aria-hidden="true" className="readout mt-4 block text-day-readout">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 font-display font-semibold text-[1.3125rem] leading-tight tracking-[-0.01em] text-[#0F172A]">
              {step.title}
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569]">{step.body}</p>
          </li>
        ))}
      </ol>
    </DaySection>
  )
}
