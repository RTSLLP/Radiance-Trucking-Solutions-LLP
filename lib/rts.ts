import {
  Headset,
  FileText,
  ShieldCheck,
  MessagesSquare,
  Wrench,
  Route,
  ChartNoAxesCombined,
} from "lucide-react"

export const company = {
  name: "Radiance Trucking Solutions LLP",
  site: "https://www.radiancetrucking.com",
  email: "contactus@radiancetrucking.com",
  canada: "+1-519-937-6622",
  canadaLink: "tel:+15199376622",
  gstin: "06ABNFR9961K1ZB",
  iec: "ABNFR9961K",
  llpin: "ACZ-0433",
  address: "338 Lester St, Waterloo, ON N2L 3W7",
  india: "+91 95186 08147",
  facebook: "https://www.facebook.com/1442139938988494",
  instagram: "https://www.instagram.com/radiancetruckingsolutions",
}
export const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["How it works", "/how-we-work"],
  ["Pricing", "/pricing"],
  ["About us", "/about"],
] as const
export const serviceList = [
  {
    id: "dispatch-trip-coordination",
    icon: Headset,
    title: "Dispatch & trip coordination",
    lead: "Keep drivers, appointments and delivery times aligned.",
    example:
      "If a driver is delayed at pickup, we contact the receiver about the delivery window and update the people waiting on that truck.",
    items: [
      "Driver check calls and dispatch updates",
      "Route and trip planning assistance",
      "Pickup and delivery appointments",
      "ETA updates and reload planning",
      "Daily dispatch reports",
    ],
  },
  {
    id: "freight-commercial-support",
    icon: Route,
    title: "Load sourcing & rate support",
    lead: "Compare opportunities against your lanes, equipment and rate targets.",
    example:
      "Before you approve a load, we can check the pickup window, empty miles and offered rate with the broker and send the details to you.",
    items: [
      "Load board and market research",
      "Lane planning and rate comparisons",
      "Freight opportunity review",
      "Rate negotiation on your behalf",
      "Original rate confirmation follow-up",
    ],
  },
  {
    id: "communication-coordination",
    icon: MessagesSquare,
    title: "Driver & broker communication",
    lead: "Give everyone involved in a trip a reliable point of contact.",
    example:
      "When an appointment changes, we confirm the new time with the shipper, inform the driver and send the broker a written update.",
    items: [
      "Driver, broker and shipper calls",
      "Receiver and appointment follow-up",
      "Delay and exception notifications",
      "Call escalation and status reports",
      "Business email and phone support",
    ],
  },
  {
    id: "documentation-back-office",
    icon: FileText,
    title: "Billing & back office",
    lead: "Get the paperwork for each trip ready for invoicing.",
    example:
      "After delivery, we match the signed proof of delivery to the rate confirmation and flag anything missing before the invoice goes out.",
    items: [
      "Trip envelopes, bills of lading and signed proof of delivery",
      "Carrier packets and certificates of insurance",
      "Detention, lumper and cancellation records",
      "Invoice preparation and factoring support",
      "Payment follow-up and digital filing",
    ],
  },
  {
    id: "compliance-safety",
    icon: ShieldCheck,
    title: "Compliance & safety administration",
    lead: "Track renewal dates and keep driver and equipment files organized.",
    example:
      "Ahead of a permit expiry, we flag the renewal date and organize the supporting documents for your team to review.",
    items: [
      "Permit and insurance renewal reminders",
      "Driver and vehicle records and drug test appointment scheduling",
      "Hours of service and ELD review assistance",
      "Safety files and audit preparation",
      "Government filing checklists and US and Canadian border paperwork support",
    ],
  },
  {
    id: "roadside-emergency",
    icon: Wrench,
    title: "Roadside coordination",
    lead: "Coordinate assistance and revised schedules when a truck stops unexpectedly.",
    example:
      "For a roadside breakdown, we can locate a nearby repair provider, relay the options for approval and update the delivery appointment.",
    items: [
      "Tow, tire and mechanic coordination",
      "Breakdown notifications",
      "Alternative service provider research",
      "Appointment changes and delivery updates",
      "Recovery planning support",
    ],
  },
  {
    id: "carrier-growth",
    icon: ChartNoAxesCombined,
    title: "Carrier growth & business development",
    lead: "Build a consistent process for finding new business and following up.",
    example:
      "When you add a truck, we can research suitable lanes and organize follow-ups with the contacts you want to develop.",
    items: [
      "Sales outreach assistance",
      "Existing broker and customer relationship support",
      "Prospect and CRM administration",
      "Lane expansion research",
      "Customer follow-up and performance reporting",
    ],
  },
]
export const processSteps = [
  [
    "Tell us about your fleet",
    "Share your equipment, preferred lanes, home time, working hours and the parts of your day you would like us to handle.",
  ],
  [
    "Agree on your service",
    "We confirm your scope, fees, currency and start date in an Order Confirmation. Work begins once the agreed authorization is in place.",
  ],
  [
    "Review the load",
    "We present suitable opportunities with the rate, timing and trip details. You decide which loads to accept and contract directly under your own authority.",
  ],
  [
    "Stay informed on the road",
    "Your dispatcher coordinates pickup and delivery appointments, tracks progress and communicates delays to the right people.",
  ],
  [
    "Close out the trip",
    "We follow up on delivery paperwork and, when included in your plan, prepare billing records and track outstanding items. We bill the base fee every 14 days and sourcing fees monthly.",
  ],
]
export const plans = [
  {
    name: "RTS Dispatch",
    slug: "dispatch",
    percent: 6,
    summary:
      "For carriers who want help on the road and have someone to handle the office.",
    items: [
      "Load research and rate negotiation",
      "Pickup and delivery appointments",
      "Driver check calls and broker updates",
      "Delay tracking and revised arrival times",
      "Original rate confirmations and proof of delivery",
      "Daily dispatch summaries and reload planning",
    ],
  },
  {
    name: "RTS Operations",
    slug: "operations",
    percent: 8,
    summary:
      "For carriers who want us to run the daily back office as well as dispatch.",
    items: [
      "Everything in RTS Dispatch",
      "Trip envelopes, invoices and payment follow-up",
      "Permit renewals and government filing support",
      "Driver records and drug test scheduling",
      "Border paperwork and roadside coordination",
      "Business calls, email, reporting and growth support",
    ],
  },
] as const
// Market-specific price cards, without foreign exchange conversion.
export const rates = { USD: [299, 549], CAD: [299, 549] } as const
export type Market = keyof typeof rates
export function money(n: number, currency: Market) {
  return (
    currency +
    " $" +
    n.toLocaleString("en-US", {
      maximumFractionDigits: 2,
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    })
  )
}
