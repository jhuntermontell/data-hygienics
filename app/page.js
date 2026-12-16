import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import SchemaScript from "./components/SchemaScript"
import { libraryMetadata } from "./components/libraryHelpers"
import HomeHero from "./components/studio/home/HomeHero"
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

// The homepage: Hunter Montell's studio (studio plan of Dec 15, 2026,
// section 3.1). Copy lives in lib/content/studio-home.js, prices and shared
// facts in lib/content/studio.js; each section is a component in
// app/components/studio/home/. Night and day alternate: the statement (night),
// the situations people recognize, the offers with prices, the custody
// promise (night), the person, client work you can check (only once a client
// has approved it; until then its "See the work" link moves to the free
// tools band), the free tools (id="start", where /#start lands), how a
// project starts, and the ask (night).
//
// No statistics and no membership pitch, so no membership funnel event fires
// here. The image passed to the metadata is the root site card
// (app/opengraph-image.js), so Twitter shows the same card as OpenGraph.

const home = fillDeep(HOME)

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
