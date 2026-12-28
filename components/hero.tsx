"use client"
import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react"
import { Label } from "./common"
import { Highway } from "./highway"

const slides = [
  {
    image: "original",
    label: "Radiance Trucking Solutions",
    title: ["Your partner", "behind ", "every mile"],
    copy: "Dedicated dispatch and back office support for owner‑operators and fleets across the US and Canada.",
    cta: "Get a dispatcher",
    url: "/contact",
    secondary: "Explore services",
    link: "/services",
  },
  {
    image: "highway",
    label: "RTS Dispatch",
    title: ["The right load,", "on your terms", ""],
    copy: "We check rates, timing and empty miles against your priorities. You choose the load and we coordinate the trip.",
    cta: "Explore Dispatch",
    url: "/pricing#dispatch",
    secondary: "How it works",
    link: "/how-we-work",
  },
  {
    image: "dispatch",
    label: "RTS Operations",
    title: ["You drive.", "We run the office", ""],
    copy: "From the first pickup call to the last invoice, we organize your trip files, appointments and payment follow‑ups.",
    cta: "Compare plans",
    url: "/pricing",
    secondary: "Talk to RTS",
    link: "/contact?plan=operations",
  },
]
export default function Hero() {
  const [index, select] = useState(0)
  const start = useRef<[number, number] | null>(null)
  const s = slides[index]
  function slide(delta: number) {
    select((i) => (i + delta + slides.length) % slides.length)
  }
  return (
    <section
      className={"hero " + s.image}
      aria-label="Carrier services"
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        const p = e.touches[0]
        start.current = e.touches.length === 1 ? [p.clientX, p.clientY] : null
      }}
      onTouchEnd={(e) => {
        if (!start.current) return
        const p = e.changedTouches[0]
        const dx = p.clientX - start.current[0]
        if (
          Math.abs(dx) > 55 &&
          Math.abs(dx) > Math.abs(p.clientY - start.current[1]) * 1.6
        )
          slide(dx < 0 ? 1 : -1)
        start.current = null
      }}
      onTouchCancel={() => {
        start.current = null
      }}
    >
      {index === 0 ? (
        <picture className="portArt">
          <source media="(max-width: 760px)" srcSet="/brand/port.webp" />
          <Image
            loading="eager"
            fetchPriority="high"
            src="/brand/hero.webp"
            alt="RTS truck at a port beneath a globe showing North America"
            width={1717}
            height={916}
          />
        </picture>
      ) : index === 1 ? (
        <Highway />
      ) : (
        <Image
          className="scene"
          alt="Dispatcher reviewing a trip at the operations desk"
          src="/images/dispatch.webp"
          fill
          loading="eager"
        />
      )}
      <div className="wrap heroWrap">
        <div className="heroText" aria-live="polite" aria-atomic="true">
          <div key={s.image} className="slideContent">
            <Label>{s.label}</Label>
            <h1>
              {s.title[0]}
              <br />
              {s.title[1]}
              <em>{s.title[2]}.</em>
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
            <button aria-label="Previous slide" onClick={() => slide(-1)}>
              <ArrowLeft size={20} />
            </button>
            <button aria-label="Next slide" onClick={() => slide(1)}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
