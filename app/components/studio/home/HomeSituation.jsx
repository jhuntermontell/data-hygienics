import FoldRule from "@/app/components/brand/FoldRule"
import Illustration from "@/app/components/brand/Illustration"
import Readout from "@/app/components/brand/Readout"
import { DaySection } from "@/app/components/brand/Surface"
import { ArrowLink, H2 } from "./HomeParts"

// 3. The problems people recognize before any offer: one fold rule per item,
// and under each, a link to the page that deals with it (a verdict, an
// offer). An item may also be a plain string, with no link. An item's
// `illustration` (a key in lib/content/illustrations.js) is a small picture
// beside the words; it repeats what they say, so its alt text is empty.
export default function HomeSituation({ situation }) {
  return (
    <DaySection field aria-labelledby="situation-heading" className="py-16 sm:py-24 border-b border-[#E2E8F0]">
      <FoldRule />
      {situation.eyebrow ? (
        <Readout label className="mt-7">
          {situation.eyebrow}
        </Readout>
      ) : null}
      <h2 id="situation-heading" className={`${situation.eyebrow ? "mt-3" : "mt-7"} max-w-3xl ${H2}`}>
        {situation.heading}
      </h2>
      <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-10 list-none p-0 m-0">
        {situation.items.map((item) => {
          const { text, link, illustration } = typeof item === "string" ? { text: item, link: null } : item
          return (
            <li key={text} className="flex flex-col">
              <FoldRule />
              <div className="mt-5 flex items-start gap-5">
                {illustration ? (
                  <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20">
                    <Illustration name={illustration} sizes="5rem" fit />
                  </div>
                ) : null}
                <div className="min-w-0">
                  <p className="text-[1.0625rem] leading-relaxed text-[#334155]">{text}</p>
                  {link ? (
                    <ArrowLink href={link.href} className="mt-3">
                      {link.label}
                    </ArrowLink>
                  ) : null}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="mt-12 max-w-2xl text-[#475569] leading-relaxed">{situation.after}</p>
    </DaySection>
  )
}
