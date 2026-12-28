import Image from "next/image"
import { company, plans } from "@/lib/rts"
import { meta } from "@/lib/metadata"
import { Enquiry } from "@/components/enquiry"
import { Label } from "@/components/common"
import { Phone, Mail, MapPin } from "lucide-react"
export const metadata = meta(
  "Get a dispatcher",
  "Tell RTS about your fleet, equipment and operating lanes, or reach our US and Canada dispatch support team by phone or email.",
  "/contact",
)
type Query = Promise<Record<string, string | string[] | undefined>>
export default async function Contact({
  searchParams,
}: {
  searchParams: Query
}) {
  const { plan, currency, trucks } = await searchParams
  const selection =
    plan === "custom"
      ? "Custom proposal"
      : plans.find((p) => p.slug === plan)?.name
  const n =
    typeof trucks === "string" && /^[1-9][0-9]{0,2}$/.test(trucks)
      ? Number(trucks)
      : 0
  const request = selection
    ? [selection, currency === "CAD" || currency === "USD" ? currency : ""]
        .filter(Boolean)
        .join(" · ")
    : ""
  return (
    <section className="contactPage">
      <div className="wrap section contactLayout">
        <div className="contactIntro">
          <Label>Contact RTS</Label>
          <h1>Get a dispatcher.</h1>
          <p>
            Tell us about your operation in four short steps. We’ll follow up to
            discuss the service and pricing that fit your fleet.
          </p>
          <div className="direct">
            <h2>
              <Image src="/brand/emblem.webp" alt="" width={77} height={54} />
              Speak with our team
            </h2>
            <a href={company.canadaLink}>
              <Phone />
              <span>
                <small>Canada</small>
                {company.canada}
              </span>
            </a>
            <a href="tel:+919518608147">
              <Phone />
              <span>
                <small>India</small>
                {company.india}
              </span>
            </a>
            <a href={"mailto:" + company.email}>
              <Mail />
              <span>
                <small>Email</small>
                {company.email}
              </span>
            </a>
            <div>
              <MapPin />
              <span>
                <small>Mailing Address</small>
                {company.address}
              </span>
            </div>
          </div>
        </div>
        <Enquiry
          key={request + n}
          request={request}
          fleet={selection ? n : 0}
        />
      </div>
    </section>
  )
}
