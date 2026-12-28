import Hero from "@/components/hero"
import { Label } from "@/components/common"
import { Enquiry } from "@/components/enquiry"
import {
  Headset,
  ShieldCheck,
  FileCheck2,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  Phone,
  Mail,
  Check,
} from "lucide-react"
import { company, serviceList, plans } from "@/lib/rts"
import Image from "next/image"
import Link from "next/link"

const values = [
  {
    icon: Headset,
    title: "24/7 operations desk",
    description: "Support across time zones",
  },
  {
    icon: ShieldCheck,
    title: "No forced dispatch",
    description: "You decide which loads to take",
  },
  {
    icon: FileCheck2,
    title: "Transparent rates",
    description: "Original rate confirmations",
  },
  {
    icon: MapPin,
    title: "US & Canada",
    description: "Domestic and cross-border lanes",
  },
]
export default function Home() {
  return (
    <>
      <Hero />
      <section aria-label="Our commitments" className="trust">
        <div className="wrap trustGrid">
          {values.map((v) => (
            <div className="benefit" key={v.title}>
              <v.icon aria-hidden="true" />
              <div>
                <h2>{v.title}</h2>
                <p>{v.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap section split feature">
        <div>
          <Label>Carrier services</Label>
          <h2>
            The work behind
            <br />
            each delivery.
          </h2>
          <p className="lead">
            Choose the tasks you want to hand over, from finding your next load
            to following up on the last invoice.
          </p>
          <div className="serviceLinks">
            {[1, 0, 3, 4].map((i) => {
              const s = serviceList[i]
              return (
                <Link key={s.id} href={"/services#" + s.id}>
                  <s.icon />
                  {s.title}
                  <ArrowUpRight />
                </Link>
              )
            })}
          </div>
          <Link className="textlink" href="/services">
            View all seven services <ArrowRight />
          </Link>
        </div>
        <div className="editorialPhoto">
          <Image
            fill
            alt="A dispatcher checks trip details with a driver by phone"
            src="/images/dispatch.webp"
          />
          <div>
            <span>01</span> Operations desk
          </div>
        </div>
      </section>
      <section className="routeBand">
        <Image fill alt="" src="/images/route.webp" />
        <div className="wrap">
          <Label>How we work</Label>
          <h2>You have the final say.</h2>
          <p>
            We check the lane, timing and rate against your preferences. You
            review the details and choose the load. Once you approve it, we
            coordinate the trip.
          </p>
          <Link className="btn glass" href="/how-we-work">
            See the process <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="wrap section homePlans">
        <div className="sectionHead">
          <div>
            <Label>Service plans</Label>
            <h2>Choose your level of support.</h2>
          </div>
          <Link className="textlink" href="/pricing">
            See pricing <ArrowRight />
          </Link>
        </div>
        <div className="twocol">
          {plans.map((p) => (
            <article key={p.slug}>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <ul className="checklist">
                {p.items.slice(0, 3).map((t) => (
                  <li key={t}>
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
              <Link href={"/pricing#" + p.slug} className="textlink">
                View plan <ArrowUpRight />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section id="contact" className="quick">
        <div className="wrap split section">
          <div>
            <Label>Contact us</Label>
            <h2>Talk to our team.</h2>
            <p className="lead">
              Have a question about a lane, a plan or your fleet? Leave a
              message or reach the operations desk directly.
            </p>
            <a href="tel:+15199376622">
              <Phone />
              {company.canada}
            </a>
            <a href={"mailto:" + company.email}>
              <Mail />
              {company.email}
            </a>
            <Link className="textlink" href="/contact">
              Request a dispatcher <ArrowUpRight />
            </Link>
          </div>
          <Enquiry compact />
        </div>
      </section>
    </>
  )
}
