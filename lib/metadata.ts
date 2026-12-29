import type { Metadata } from "next"
import { company } from "./rts"

export const pages = {
  "/": {
    name: "Home",
    title: "US & Canada Truck Dispatch | RTS – Radiance Trucking Solutions",
    description:
      "Radiance Trucking Solutions (RTS) helps US and Canadian owner-operators and fleets find loads, negotiate rates and manage dispatch, paperwork and billing.",
    keywords: [
      "RTS",
      "Radiance",
      "Radiance Trucking Solutions",
      "Radiance Trucking Solutions LLP",
      "RTS truck dispatch",
      "Radiance Trucking",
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
    title: "Truck Dispatch & Back Office Services for Carriers | RTS",
    description:
      "Explore load sourcing, rate negotiation, driver check calls, freight invoicing, permit reminders and cross-border paperwork support for US and Canadian carriers.",
    keywords: [
      "truck dispatch and trip planning",
      "load sourcing for carriers",
      "load board research",
      "freight rate negotiation",
      "broker and driver communication",
      "pickup and delivery appointments",
      "trucking invoicing",
      "proof of delivery tracking",
      "fleet compliance support",
      "cross-border trucking paperwork",
      "trucking permit renewal reminders",
      "roadside coordination for carriers",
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
      "who chooses my loads",
      "dry van dispatch",
      "reefer dispatch",
      "flatbed dispatch",
      "step deck dispatch",
      "power-only dispatch",
      "US Canada cross-border dispatch",
      "how to reduce empty miles",
    ],
    share: "How truck dispatch works",
  },
  "/pricing": {
    name: "Pricing",
    title: "Truck Dispatch Fees & Monthly Cost Calculator | RTS",
    description:
      "Compare RTS Dispatch and RTS Operations in USD or CAD. Calculate monthly fees per truck, see biweekly payments and learn which loads qualify for the 6% or 8% fee.",
    keywords: [
      "RTS Dispatch pricing",
      "RTS Operations pricing",
      "truck dispatch fees",
      "dispatcher cost per truck",
      "trucking dispatch rates Canada",
      "dispatch fee calculator",
      "fleet back office pricing",
      "how much does a truck dispatcher cost",
      "monthly truck dispatch cost",
      "dispatch fees in USD and CAD",
    ],
    share: "Dispatch plans & pricing",
  },
  "/about": {
    name: "About us",
    title: "About RTS | Radiance Trucking Solutions LLP",
    description:
      "Meet the RTS operations desk supporting US and Canadian carriers with daily dispatch, trip paperwork and compliance reminders under carrier authorization.",
    keywords: [
      "RTS dispatch",
      "RTS Canada truck dispatch",
      "RTS USA truck dispatch",
      "Radiance dispatch",
      "Radiance Trucking Solutions Canada",
      "Radiance Trucking Solutions USA",
      "North American carrier support",
      "outsourced trucking operations",
    ],
    share: "The people behind your next mile",
  },
  "/contact": {
    name: "Contact us",
    title: "Hire a Truck Dispatcher in the US or Canada | Contact RTS",
    description:
      "Tell Radiance Trucking Solutions about your equipment, preferred lanes and fleet size. Request a dispatcher or discuss back office support for your trucks.",
    keywords: [
      "contact Radiance Trucking Solutions",
      "RTS phone number",
      "hire a truck dispatcher",
      "find a dispatcher for my truck",
      "fleet dispatch quote",
      "get a dispatcher in Canada",
      "US dispatch services for owner-operators",
      "dispatch support for small trucking companies",
    ],
    share: "Get a dispatcher",
  },
  "/terms": {
    name: "Terms of service",
    title: "Carrier Service Terms & Fees | Radiance Trucking Solutions",
    description:
      "Review how RTS works under carrier authorization, how service terms are agreed, when load fees apply and how to request the full terms of service.",
    keywords: [
      "RTS carrier service terms",
      "carrier authorization",
      "dispatch service agreement",
    ],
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

export const shareImage = (path: PublicPath) => company.site + "/share/" + cardSlug(path)

export function meta(path: PublicPath): Metadata {
  const { title, description, keywords, share } = pages[path]
  const url = pageUrl(path)
  const image = {
    url: shareImage(path),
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
