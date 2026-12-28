import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { MastArt, type Illustration } from "./mast-art"
import { company } from "@/lib/rts"

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="kicker">
      <i aria-hidden="true" />
      {children}
    </div>
  )
}
export function Mast({
  label,
  title,
  copy,
  art,
}: {
  label: string
  title: string
  copy: string
  art: Illustration
}) {
  return (
    <section className={"pageIntro " + art}>
      <div className="wrap">
        <div className="introCopy">
          <Label>{label}</Label>
          <h1>{title}</h1>
          <p>{copy}</p>
        </div>
        <MastArt art={art} />
      </div>
    </section>
  )
}
export function ContactBar() {
  return (
    <section className="closing">
      <div className="wrap">
        <div>
          <Label>Talk to RTS</Label>
          <h2>What does your fleet need?</h2>
          <p>Tell us where you operate and what you’d like us to handle.</p>
        </div>
        <div>
          <Link href="/contact" className="btn red">
            Get a dispatcher <ArrowUpRight />
          </Link>
          <a className="brightLink" href={company.canadaLink}>
            {company.canada} <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  )
}
