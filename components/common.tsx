import { ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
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
  photo = "route",
}: {
  label: string
  title: string
  copy: string
  photo?: "route" | "dispatch" | "highway"
}) {
  return (
    <section className={"mast " + photo}>
      <Image fill src={"/images/" + photo + ".webp"} priority alt="" />
      <div className="wrap">
        <Label>{label}</Label>
        <h1>{title}</h1>
        <p>{copy}</p>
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
          <a className="brightLink" href="tel:+15199376622">
            {company.canada} <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  )
}
