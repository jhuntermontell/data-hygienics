import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import { SITE } from "@/lib/site"
import { parseCalLink } from "@/lib/intake/fields"
import Booking from "./Booking"

// After the intake form sends (studio plan 3.5 and 5.3). Kept out of search
// results. The calendar links are read here, on the server, and parsed into
// { calLink, url } or null; Booking.jsx does the rest in the browser.
// NEXT_PUBLIC_CAL_LINK_20 and NEXT_PUBLIC_CAL_LINK_45 are documented at the
// top of app/api/inquiries/route.js.

export const metadata = {
  title: "Thanks for writing to Hunter | Data Hygienics",
  description: "Your message reached Hunter Montell. Pick a time for a free call, or do nothing and he'll reply by the end of the next business day.",
  alternates: { canonical: `${SITE.url}/start-a-project/thanks` },
  robots: { index: false, follow: false },
}

export default function ThanksPage() {
  const cal = {
    20: parseCalLink(process.env.NEXT_PUBLIC_CAL_LINK_20),
    45: parseCalLink(process.env.NEXT_PUBLIC_CAL_LINK_45),
  }
  return (
    <>
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        <Booking cal={cal} />
      </main>
      <Footer />
    </>
  )
}
