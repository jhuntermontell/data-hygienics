import PricingPage from "./PricingPage"
import { MEMBERSHIP } from "@/lib/content/membership"
import { SITE } from "@/lib/site"

// Server wrapper so the pricing page can carry its own metadata; the page
// itself is a client component (checkout, promo codes, the join sheet).
//
// Since the studio rebrand membership is open but not promoted: the page is
// noindex and out of the sitemap (app/sitemap.js), but it never moves, renames or
// redirects. The join sheet's magic link returns to
// /pricing?door=<door>&checkout=1, Stripe's cancel URL is /pricing?canceled=1,
// and lib/utils/safe-redirect.js allows /pricing.
// The title doesn't repeat the brand ("Data Hygienics Membership | Data
// Hygienics"), and the description stays under 155 characters.
const title = `Membership | ${SITE.name}`
const description = `Ask answers from our published research and shows you the page. Home from $${MEMBERSHIP.prices.home.monthly} a month, business from $${MEMBERSHIP.prices.business.monthly}. Cancel any time.`

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE.url}/pricing` },
  openGraph: { title, description, url: `${SITE.url}/pricing` },
  robots: { index: false, follow: true },
}

export default function Page() {
  return <PricingPage />
}
