import type { Metadata } from "next"
import { company } from "./rts"

export const pages = {
  "/": {
    name: "Home",
    title: "US & Canada Truck Dispatch | Radiance Trucking Solutions",
    description:
      "Truck dispatch and back office support for US and Canadian owner-operators and fleets. Compare loads, coordinate deliveries and stay on top of billing with RTS.",
    keywords: [
      "truck dispatch services USA",
      "truck dispatch services Canada",
      "owner-operator dispatch",
      "small fleet dispatch",
      "trucking back office support",
    ],
    share: "Truck dispatch for the US & Canada",
  },
  "/services": {
    name: "Services",
    title: "Truck Dispatch, Billing & Compliance Services | RTS",
    description:
      "Explore load sourcing, rate negotiation, driver check calls, freight invoicing, permit reminders and cross-border paperwork support for US and Canadian carriers.",
    keywords: [
      "load sourcing for carriers",
      "freight rate negotiation",
      "truck dispatch and trip planning",
      "trucking invoicing",
      "proof of delivery tracking",
      "fleet compliance support",
      "cross-border trucking paperwork",
    ],
    share: "Dispatch & back office services",
  },
  "/how-we-work": {
    name: "How it works",
    title: "How Truck Dispatch Works for Owner-Operators | RTS",
    description:
      "See how an RTS dispatcher checks rates, confirms pickups and follows up on proof of delivery. You choose each load and keep control of your operating authority.",
    keywords: [
      "how truck dispatch works",
      "independent dispatch service",
      "dry van dispatch",
      "reefer dispatch",
      "flatbed dispatch",
      "US Canada cross-border dispatch",
    ],
    share: "How truck dispatch works",
  },
  "/pricing": {
    name: "Pricing",
    title: "Truck Dispatch Fees & Monthly Cost Calculator | RTS",
    description:
      "Compare RTS Dispatch and Operations fees per truck in USD or CAD. Estimate your monthly cost, see the biweekly base payment and check when load fees apply.",
    keywords: [
      "truck dispatch fees",
      "dispatcher cost per truck",
      "trucking dispatch rates Canada",
      "dispatch fee calculator",
      "fleet back office pricing",
    ],
    share: "Dispatch plans & pricing",
  },
  "/about": {
    name: "About us",
    title: "About Radiance Trucking Solutions | Carrier Support",
    description:
      "Meet the RTS operations desk supporting US and Canadian carriers with daily dispatch, trip paperwork and compliance reminders under carrier authorization.",
    keywords: [
      "Radiance Trucking Solutions LLP",
      "RTS dispatch",
      "North American carrier support",
      "outsourced trucking operations",
    ],
    share: "The people behind your next mile",
  },
  "/contact": {
    name: "Contact us",
    title: "Get a Truck Dispatcher in the US or Canada | RTS",
    description:
      "Tell Radiance Trucking Solutions about your equipment, preferred lanes and fleet size. Request a dispatcher or discuss back office support for your trucks.",
    keywords: [
      "hire a truck dispatcher",
      "find a dispatcher for my truck",
      "fleet dispatch quote",
      "contact Radiance Trucking Solutions",
    ],
    share: "Get a dispatcher",
  },
  "/terms": {
    name: "Terms of service",
    title: "Carrier Service Terms & Fees | Radiance Trucking Solutions",
    description:
      "Review how RTS works under carrier authorization, how service terms are agreed, when load fees apply and how to request the full terms of service.",
    keywords: ["RTS carrier service terms", "carrier authorization"],
    share: "Carrier service terms",
  },
  "/privacy": {
    name: "Privacy policy",
    title: "Privacy Policy & Cookie Choices | Radiance Trucking Solutions",
    description:
      "Learn how RTS handles carrier enquiries and contact details, choose your cookie settings and find out how to contact us about your information.",
    keywords: ["RTS privacy policy", "RTS cookie settings"],
    share: "Privacy & cookie choices",
  },
}
export type PublicPath = keyof typeof pages

export const publicPaths = Object.keys(pages) as PublicPath[]
export const pageUrl = (path: PublicPath) => new URL(path, company.site).href
export const cardSlug = (path: PublicPath) => (path.slice(1) || "home") + ".png"

export function meta(path: PublicPath): Metadata {
  const { title, description, keywords, share } = pages[path]
  const url = pageUrl(path)
  const image = {
    url: company.site + "/share/" + cardSlug(path),
    alt: "Radiance Trucking Solutions — " + share,
    width: 1200,
    height: 630,
    type: "image/png",
  }
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: "website",
      url,
      siteName: "Radiance Trucking Solutions",
      locale: "en_US",
      alternateLocale: "en_CA",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}
