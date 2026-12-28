"use client"
import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react"
import { Label } from "./common"

const slides = [
  {
    image: "port",
    src: "/brand/port.webp",
    alt: "RTS truck at a port beneath a globe showing North America",
    label: "Radiance Trucking Solutions",
    title: ["Your partner", "behind ", "every mile"],
    copy: "Dedicated truck dispatch and back office support for owner-operators and fleets across the US and Canada.",
    cta: "Get a dispatcher",
    url: "/contact",
    secondary: "Explore services",
    link: "/services",
  },
  {
    image: "highway",
    src: "/images/highway.webp",
    alt: "White tractor-trailer on a mountain highway at sunrise",
    label: "RTS Dispatch",
    title: ["The right load,", "on your terms", ""],
    copy: "We check rates, timing and empty miles against your priorities. You choose the load and we coordinate the trip.",
    cta: "Explore Dispatch",
    url: "/pricing#dispatch",
    secondary: "How it works",
    link: "/how-we-work",
  },
  {
    image: "operations",
    src: "/brand/operations.webp",
    alt: "An RTS trip folder on a road map with a pen and a scale model truck",
    label: "RTS Operations",
    title: ["You drive.", "We run the office", ""],
    copy: "From the first pickup call to the last invoice, we organize your trip files, appointments and payment follow-ups.",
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
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault()
          slide(e.key === "ArrowLeft" ? -1 : 1)
        }
      }}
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
      <div className="heroArt">
        {slides.map(({ image, src, alt }, i) => (
          <div
            key={image}
            className={"poster " + image}
            aria-hidden={index !== i}
          >
            <Image
              alt={alt}
              src={src}
              fill
              loading="eager"
              fetchPriority={i === 0 ? "high" : "low"}
            />
          </div>
        ))}
      </div>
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
        <div className="segments" role="group" aria-label="Choose a slide">
          {slides.map((x, i) => (
            <button
              aria-label={"Show slide " + (i + 1)}
              aria-current={i === index}
              key={x.image}
              onClick={() => select(i)}
            />
          ))}
        </div>
      </div>
      <div className="arrows">
        <button aria-label="Previous slide" onClick={() => slide(-1)}>
          <span>
            <ArrowLeft size={20} />
          </span>
        </button>
        <button aria-label="Next slide" onClick={() => slide(1)}>
          <span>
            <ArrowRight size={20} />
          </span>
        </button>
      </div>
    </section>
  )
}
