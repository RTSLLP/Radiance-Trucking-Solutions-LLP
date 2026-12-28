import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ContactBar, Mast, Label } from "@/components/common"
import { meta } from "@/lib/metadata"
export const metadata = meta(
  "About RTS",
  "Learn how Radiance Trucking Solutions LLP works with owner-operators and fleets throughout the United States and Canada.",
  "/about",
)
export default function About() {
  return (
    <>
      <Mast
        label="About RTS"
        title="Radiance Trucking Solutions"
        copy="We help independent carriers and fleet teams manage dispatch, communication and paperwork across North America."
        photo="highway"
      />
      <section className="wrap section split about">
        <div>
          <Label>Our role</Label>
          <h2>An operations team for your fleet.</h2>
          <p>
            A delivery can involve dozens of calls and documents, even when
            everything runs on time. A changed appointment or a missing
            signature can add hours of follow-up.
          </p>
          <p>
            Radiance Trucking Solutions LLP helps carriers manage that work. We
            coordinate with drivers, brokers and receivers, organize trip
            records and follow up on billing under your direction.
          </p>
          <p>
            You keep your operating authority and decide which opportunities to
            accept. RTS acts as your authorized support representative. We do
            not broker freight, operate your trucks or take custody of cargo.
          </p>
          <Link className="textlink" href="/how-we-work">
            How we work <ArrowRight />
          </Link>
        </div>
        <div className="editorialPhoto">
          <Image
            src="/images/dispatch.webp"
            alt="Dispatch coordination at a workstation"
            fill
          />
        </div>
      </section>
      <section className="tinted">
        <div className="wrap section">
          <Label>Who we serve</Label>
          <h2>Support that fits your operation.</h2>
          <div className="who">
            {[
              [
                "Owner-operators",
                "Keep control of your schedule while we research freight, coordinate appointments and follow up on delivery paperwork.",
              ],
              [
                "Small fleets",
                "Give drivers a consistent contact for daily check calls, route changes and updates from customers.",
              ],
              [
                "Established carriers",
                "Add coverage for defined lanes, documentation, compliance calendars or billing without replacing the workflows you already use.",
              ],
            ].map(([h, p], i) => (
              <div key={h}>
                <b>0{i + 1}</b>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap registration">
        <strong>Radiance Trucking Solutions LLP</strong>
        <span>Registered in India</span>
        <span>LLPIN ACZ-0433</span>
        <span>UDYAM-HR-11-0071744</span>
      </div>
      <ContactBar />
    </>
  )
}
