"use client"

import { createContext, useContext, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Cookie, X } from "lucide-react"
import type { Market } from "@/lib/rts"

type Preferences = {
  market: Market
  setMarket: (v: Market) => void
  open: () => void
}
const CurrencyContext = createContext<Preferences | null>(null)
export function useCurrency() {
  const value = useContext(CurrencyContext)
  if (!value) throw Error("Missing currency context")
  return value
}
function save(name: string, value: string) {
  try {
    const secure = location.protocol === "https:" ? "; Secure" : ""
    document.cookie =
      name +
      "=" +
      value +
      "; Path=/; SameSite=Lax; Max-Age=" +
      (value ? 15552000 : 0) +
      secure
  } catch {
    /* Keep the choice for the current page if browser storage is disabled. */
  }
}

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [show, display] = useState(false)
  const [market, choose] = useState<Market>("USD")
  const [remember, allow] = useState(false)
  const [reopened, manage] = useState(false)
  const focusReturn = useRef<HTMLElement | null>(null)
  const banner = useRef<HTMLElement>(null)
  useEffect(() => {
    let values: string[] = []
    try {
      values = document.cookie.split(/;\s*/)
    } catch {
      values = []
    }
    const yes = values.includes("rts_choice=allow")
    allow(yes)
    if (yes && values.includes("rts_market=CAD")) choose("CAD")
    if (!yes && !values.includes("rts_choice=essential")) display(true)
  }, [])
  function setMarket(v: Market) {
    choose(v)
    if (remember) save("rts_market", v)
  }
  function close() {
    display(false)
    if (reopened) focusReturn.current?.focus({ preventScroll: true })
    manage(false)
  }
  function apply(enabled: boolean) {
    save("rts_choice", enabled ? "allow" : "essential")
    save("rts_market", enabled ? market : "")
    allow(enabled)
    close()
  }
  function open() {
    focusReturn.current = document.activeElement as HTMLElement
    manage(true)
    display(true)
    requestAnimationFrame(() => banner.current?.focus({ preventScroll: true }))
  }
  return (
    <CurrencyContext.Provider value={{ market, setMarket, open }}>
      {children}
      {show && (
        <aside
          className="cookies"
          ref={banner}
          aria-label="Cookie preferences"
          tabIndex={-1}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              if (reopened) close()
              else apply(false)
            }
          }}
        >
          <div className="cookieText">
            <Cookie aria-hidden="true" />
            <div>
              <strong>Cookies &amp; privacy</strong>
              <p>
                {reopened
                  ? remember
                    ? "Currency saving is on. "
                    : "Only essential cookies are on. "
                  : ""}
                Allow us to remember your pricing currency for 180 days. We use
                no advertising cookies.{" "}
                <Link
                  href="/privacy#cookies"
                  onClick={() => {
                    display(false)
                    manage(false)
                  }}
                >
                  Privacy policy
                </Link>
              </p>
            </div>
          </div>
          <div className="cookieButtons">
            <button onClick={() => apply(false)}>Essential only</button>
            <button onClick={() => apply(true)}>Remember currency</button>
            {reopened && (
              <button aria-label="Close cookie settings" onClick={close}>
                <X size={18} />
              </button>
            )}
          </div>
        </aside>
      )}
    </CurrencyContext.Provider>
  )
}
export function CookieSettings() {
  const { open } = useCurrency()
  return (
    <button className="cookieLink" onClick={open}>
      Cookie settings
    </button>
  )
}
