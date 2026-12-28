"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { Menu, X, ChevronDown, ArrowUpRight, ArrowRight } from "lucide-react"
import { links, serviceList } from "@/lib/rts"

export function Header() {
  const path = usePathname()
  const [mobile, setMobile] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const dropdown = useRef<HTMLButtonElement>(null)
  function close() {
    setMobile(false)
    setExpanded(false)
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close()
    }
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (expanded) {
          setExpanded(false)
          dropdown.current?.focus()
        } else if (mobile) {
          close()
          toggle.current?.focus()
        }
      }
    }
    function resize() {
      if (window.innerWidth > 940) setMobile(false)
    }
    document.addEventListener("pointerdown", outside)
    document.addEventListener("keydown", esc)
    window.addEventListener("resize", resize)
    return () => {
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("keydown", esc)
      window.removeEventListener("resize", resize)
    }
  }, [expanded, mobile])
  return (
    <header
      className="topbar"
      ref={header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close()
      }}
    >
      <div className="wrap bar">
        <Link
          className="brand"
          href="/"
          onClick={close}
          aria-label="Radiance Trucking Solutions home"
        >
          <Image
            src="/assets/branding/rts-mark-white-red.png"
            width={362}
            height={104}
            alt="RTS"
            priority
          />
        </Link>
        <nav
          aria-label="Main"
          id="primary"
          className={mobile ? "nav open" : "nav"}
        >
          {links.map(([name, url]) => (
            <div
              className={"navItem" + (url === path ? " current" : "")}
              key={url}
            >
              <Link
                onClick={close}
                aria-current={path === url ? "page" : undefined}
                href={url}
              >
                {name}
              </Link>
              {url === "/services" && (
                <>
                  <button
                    ref={dropdown}
                    aria-label="Browse service categories"
                    aria-controls="serviceMenu"
                    aria-expanded={expanded}
                    onClick={() => setExpanded(!expanded)}
                  >
                    <ChevronDown size={15} />
                  </button>
                  <div hidden={!expanded} className="drop" id="serviceMenu">
                    {serviceList.map((s) => (
                      <Link
                        key={s.id}
                        onClick={close}
                        href={"/services#" + s.id}
                      >
                        <s.icon size={18} />
                        {s.title}
                      </Link>
                    ))}
                    <Link href="/services" onClick={close}>
                      All services <ArrowRight size={17} />
                    </Link>
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>
        <div className="barActions">
          <Link onClick={close} className="btn red small" href="/contact">
            Contact us <ArrowUpRight size={18} />
          </Link>
          <button
            ref={toggle}
            className="menu"
            onClick={() => {
              setMobile(!mobile)
              setExpanded(false)
            }}
            aria-label="Toggle navigation"
            aria-expanded={mobile}
            aria-controls="primary"
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
