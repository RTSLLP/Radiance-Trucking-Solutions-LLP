import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Radio,
  Files,
  ShieldCheck,
} from "lucide-react"
import { ContactBar, Label } from "@/components/common"
import { meta } from "@/lib/metadata"
export const metadata = meta(
  "About RTS",
  "Meet the operations desk behind Radiance Trucking Solutions and see how we support carriers across the US and Canada.",
  "/about",
)
const desk = [
  {
    Icon: Radio,
    title: "Dispatch",
    copy: "We check lanes, rates and pickup windows against your schedule, then bring you the details you need to make a decision.",
  },
  {
    Icon: Files,
    title: "Back office",
    copy: "We match signed delivery records with the rate confirmation, check receipts and keep outstanding invoices on the follow-up list.",
  },
  {
    Icon: ShieldCheck,
    title: "Compliance support",
    copy: "We keep a calendar of renewals and appointments, assemble the paperwork and flag anything that needs your approval.",
  },
]
const marks = [
  ["Horizontal logo", "shiny", "horizontal-logo-shiny"],
  ["Vertical logo", "vertical", "vertical-logo"],
  ["RTS wordmark", "navigation", "RTS_NAVIGATION_LOGO"],
  ["Logo variations", "logos", "logo-sheet"],
  ["Brand guidelines", "standards", "brand-sheet"],
  ["Cover artwork", "cover", "cover-image"],
]
export default function About() {
  return (
    <>
      <section className="aboutHero">
        <div className="wrap">
          <div>
            <Label>About RTS</Label>
            <h1>
              The people behind <em>your next mile.</em>
            </h1>
            <p>
              Radiance Trucking Solutions LLP gives owner-operators and fleets
              one place to turn for dispatch, paperwork and day-to-day
              coordination across the US and Canada.
            </p>
            <Link className="btn red" href="/contact">
              Meet your dispatcher <ArrowUpRight />
            </Link>
          </div>
          <Image
            src="/brand/master.webp"
            width={700}
            height={700}
            priority
            alt="Radiance Trucking Solutions LLP — Your partner behind every mile"
          />
        </div>
      </section>
      <section className="wrap section split about">
        <div className="editorialPhoto aboutPhoto">
          <Image
            src="/images/dispatch.webp"
            alt="A dispatcher at work with a headset and route screens"
            fill
          />
        </div>
        <div className="aboutStory">
          <Label>Why we do this work</Label>
          <h2>A late pickup rarely ends with one phone call.</h2>
          <p>
            The receiver needs a new arrival time. The broker wants an update.
            Someone has to record when the truck checked in, keep the signed
            paperwork and follow up on detention.
          </p>
          <p>
            For an owner-operator, all of that can land on the same person who
            just spent the day driving. That’s where our team comes in.
          </p>
          <p>
            You tell us how you run, who to contact and which decisions need
            your approval. We make the calls, keep a written record and flag
            what still needs your attention.
          </p>
          <Link className="textlink" href="/how-we-work">
            Follow a trip with RTS <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="tinted">
        <div className="wrap section">
          <Label>Our operations desk</Label>
          <h2>Who handles what?</h2>
          <div className="who">
            {desk.map(({ Icon, title, copy }) => (
              <div key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
          <Link className="textlink" href="/services">
            Explore all seven services <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="wrap section aboutRole">
        <div>
          <Label>Your authority</Label>
          <h2>The load decision stays with you.</h2>
        </div>
        <div>
          <p>
            We work under your written authorization. You choose your lanes,
            accept freight directly and decide who can speak on your behalf. We
            give you the original rate confirmation so you can see exactly what
            was agreed.
          </p>
          <p>
            Freight payments go to your business or your designated payee. We
            invoice you separately for the work we do.
          </p>
          <Link className="textlink" href="/terms">
            Read the terms overview <ArrowRight />
          </Link>
        </div>
      </section>
      <div className="wrap brandCollection">
        <details>
          <summary>RTS logos and brand materials</summary>
          <div className="brandGallery">
            {marks.map(([title, short, filename]) => (
              <a
                href={"/assets/branding/" + filename + ".png"}
                target="_blank"
                rel="noopener noreferrer"
                key={title}
              >
                <div>
                  <Image alt="" fill src={"/brand/" + short + ".webp"} />
                </div>
                {title} <ArrowUpRight />
              </a>
            ))}
          </div>
        </details>
      </div>
      <ContactBar />
    </>
  )
}
