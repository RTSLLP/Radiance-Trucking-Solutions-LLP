"use client"
import { useEffect } from "react"
import { usePathname } from "next/navigation"

export function Motion() {
  const path = usePathname()
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!("IntersectionObserver" in window)) return
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".benefit, .feature>div, .twocol>article, .who>div, .freight li, .process li, .category, .aboutStory, .aboutPhoto, .journey li, .comparison article, .standards > div",
      ),
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("inView")
            observer.unobserve(entry.target)
          }
      },
      { rootMargin: "0px 0px 4% 0px" },
    )
    const trip = document.querySelector<HTMLElement>(".tripGrid")
    const scene = trip?.querySelector<HTMLElement>(".tripWindow")
    const hero = document.querySelector<HTMLElement>(".hero")
    let frame = 0
    const update = () => {
      frame = 0
      if (reduced.matches) {
        trip?.style.removeProperty("--progress")
        hero?.style.removeProperty("--shift")
        return
      }
      if (hero) {
        const rect = hero.getBoundingClientRect()
        if (rect.bottom > 0)
          hero.style.setProperty(
            "--shift",
            Math.max(0, -rect.top * 0.09) + "px",
          )
      }
      if (trip) {
        const mobile =
          (window.innerWidth <= 760 || window.innerHeight <= 600) && scene
        const r = (mobile || trip).getBoundingClientRect()
        const height = window.innerHeight
        const progress = mobile
          ? (height * 0.78 - r.top) / (0.69 * height)
          : (height * 0.31 - r.top) / Math.max(320, r.height - height * 0.93)
        if (r.top < height && r.bottom > 0)
          trip.style.setProperty(
            "--progress",
            String(Math.min(1, Math.max(0, progress))),
          )
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    for (const node of nodes) {
      if (
        !reduced.matches &&
        node.getBoundingClientRect().top > window.innerHeight * 0.92
      ) {
        node.classList.add("reveal")
        observer.observe(node)
      }
    }
    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    reduced.addEventListener("change", schedule)
    return () => {
      observer.disconnect()
      for (const node of nodes) node.classList.remove("reveal", "inView")
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      reduced.removeEventListener("change", schedule)
      cancelAnimationFrame(frame)
    }
  }, [path])
  return null
}
