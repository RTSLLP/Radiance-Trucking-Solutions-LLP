"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react"
import { Label } from "./common"
const slides = [
  {
    image: "highway",
    alt: "White semi-truck travelling through the mountains at sunrise",
    label: "Radiance Trucking Solutions",
    title: ["Your partner", "behind every mile"],
    copy: "Dedicated dispatch and back office support for owner‑operators and fleets across the US and Canada.",
    cta: "Get a dispatcher",
    url: "/contact",
    secondary: "Explore services",
    link: "/services",
  },
  {
    image: "dispatch",
    alt: "Dispatcher reviewing a route at an operations desk",
    label: "Dispatch coordination",
    title: ["One contact for", "every trip"],
    copy: "From the first broker call to the last delivery update, your dispatcher keeps drivers and customers informed.",
    cta: "Get a dispatcher",
    url: "/contact?plan=dispatch",
    secondary: "How it works",
    link: "/how-we-work",
  },
  {
    image: "route",
    alt: "Tractor-trailer following a curve along a forest highway",
    label: "RTS Operations",
    title: ["Your fleet’s", "back office"],
    copy: "Keep invoices, delivery records and renewal dates organized while your drivers focus on the road.",
    cta: "Compare plans",
    url: "/pricing",
    secondary: "Contact us",
    link: "/contact",
  },
]
export default function Hero() {
  const [index, select] = useState(0)
  const s = slides[index]
  return (
    <section
      className={"hero " + s.image}
      aria-label="Carrier services"
      aria-roledescription="carousel"
    >
      <Image
        key={s.image}
        className="scene"
        alt={s.alt}
        src={"/images/" + s.image + ".webp"}
        fill
        priority={index === 0}
        loading={index === 0 ? undefined : "eager"}
      />
      <div className="wrap heroWrap">
        <div className="heroText" aria-live="polite" aria-atomic="true">
          <Label>{s.label}</Label>
          <h1>
            {s.title[0]}
            <br />
            {s.title[1]}
            <em>.</em>
          </h1>
          <p>{s.copy}</p>
          <div className="actions">
            <Link className="btn red" href={s.url}>
              {s.cta}
              <ArrowUpRight />
            </Link>
            <Link className="btn glass" href={s.link}>
              {s.secondary}
              <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="slidebar">
          <div className="position">
            <strong>0{index + 1}</strong>
            <div className="segments">
              {slides.map((x, i) => (
                <button
                  aria-label={"Show slide " + (i + 1)}
                  aria-current={i === index}
                  key={x.image}
                  onClick={() => select(i)}
                />
              ))}
            </div>
            <span>03</span>
          </div>
          <div className="arrows">
            <button
              aria-label="Previous slide"
              onClick={() => select((index + 2) % 3)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              aria-label="Next slide"
              onClick={() => select((index + 1) % 3)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
