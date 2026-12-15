import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import HubPage from "@/app/components/hub/HubPage"
import BusinessToolsStrip from "@/app/components/BusinessToolsStrip"
import { HUBS, hubMetadata } from "@/lib/hubs"
import { getHubContent } from "@/lib/library"
import { getIndustryBriefs } from "@/lib/threats"

const hub = HUBS.business

export const metadata = hubMetadata(hub)

// One quiet line to the hands-on Ministry Tune-Up (/ministries), a 90-day
// test beside the tools. Not a card or a band, so the tools stay the lead.
function MinistryTuneUpLine() {
  return (
    <section aria-label="Ministry Tech & Security Tune-Up" className="px-4 sm:px-6 pb-14 bg-white">
      <p className="max-w-7xl mx-auto text-[0.9375rem] leading-relaxed text-[#475569]">
        Run a church or ministry? The{" "}
        <Link
          href="/ministries"
          className="group inline-flex items-center gap-1 font-semibold text-[#1D4ED8] underline underline-offset-2 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          Ministry Tech &amp; Security Tune-Up
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </Link>{" "}
        is hands-on help at a fixed price.
      </p>
    </section>
  )
}

export default function BusinessHubPage() {
  const content = {
    ...getHubContent(hub.audience, { featuredTools: hub.featuredTools }),
    briefs: getIndustryBriefs(),
  }

  return (
    <>
      <Navbar surface="night" />
      <HubPage hub={hub} content={content}>
        <BusinessToolsStrip withGauge className="bg-white border-t border-[#E2E8F0]" />
        <MinistryTuneUpLine />
      </HubPage>
      <Footer />
    </>
  )
}
