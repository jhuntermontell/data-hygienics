import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import SchemaScript from "./components/SchemaScript"
import { libraryMetadata } from "./components/libraryHelpers"
import HomeHero from "./components/studio/home/HomeHero"
import HomeCheck from "./components/studio/home/HomeCheck"
import HomeSituation from "./components/studio/home/HomeSituation"
import HomeOffers from "./components/studio/home/HomeOffers"
import HomeKeys from "./components/studio/home/HomeKeys"
import HomeWho from "./components/studio/home/HomeWho"
import HomeWork, { homeWorkVisible } from "./components/studio/home/HomeWork"
import HomeFreeTools from "./components/studio/home/HomeFreeTools"
import HomeSteps from "./components/studio/home/HomeSteps"
import HomeClosing from "./components/studio/home/HomeClosing"
import { HOME } from "@/lib/content/studio-home"
import { fillDeep } from "@/lib/studio"
import { SITE } from "@/lib/site"
import { verdicts } from "@/lib/verdicts"

// The homepage (studio plan of Dec 15, 2026, section 3.1, reordered by the
// owner's decision of Dec 17, 2026: lead with what search, AI answers and
// social posts send people to, then let it lead on to the offers). Copy
// lives in lib/content/studio-home.js, prices and shared facts in
// lib/content/studio.js; each section is a component in
// app/components/studio/home/. Night and day alternate: the statement
// (night), the free checks (the Email Spoofing Check live, then the Threat
// Check's verdicts, id="check"), the situations people recognize, each
// linked to its fix, the offers with prices, the custody promise (night),
// the bio, client work you can check (only once a client has approved it;
// until then its "See the work" link moves to the free tools band), the rest
// of the free tools (id="start", where /#start lands), how a project starts,
// and the ask (night).
//
// No statistics and no membership pitch, so no membership funnel event fires
// here. The image passed to the metadata is the root site card
// (app/opengraph-image.js), so Twitter shows the same card as OpenGraph.

const home = fillDeep(HOME)

// Work verdicts first: the homepage speaks to organizations, and those are
// the pages people share when a strange message lands at the office.
const homeVerdicts = [...verdicts].sort(
  (a, b) => Number(b.audience?.includes("business")) - Number(a.audience?.includes("business")),
)

export const metadata = libraryMetadata({
  title: home.metaTitle,
  description: SITE.description,
  path: "",
  image: "/opengraph-image",
})

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  inLanguage: "en-US",
  publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
}

export default function HomePage() {
  return (
    <>
      <SchemaScript schema={websiteSchema} />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        <HomeHero hero={home.hero} />
        <HomeCheck check={home.check} verdicts={homeVerdicts} />
        <HomeSituation situation={home.situation} />
        <HomeOffers offers={home.offers} />
        <HomeKeys />
        <HomeWho who={home.who} />
        <HomeWork work={home.work} />
        <HomeFreeTools
          start={home.start}
          workLink={homeWorkVisible ? null : home.work.link}
          field={homeWorkVisible}
        />
        <HomeSteps steps={home.steps} />
        <HomeClosing closing={home.closing} />
      </main>
      <Footer />
    </>
  )
}
