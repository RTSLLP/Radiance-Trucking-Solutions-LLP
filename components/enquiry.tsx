"use client"
import Link from "next/link"
import Image from "next/image"
import { useRef, useState, type FormEvent } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  LoaderCircle,
  Send,
} from "lucide-react"
import { company } from "@/lib/rts"
const fleetTypes = [
  "Owner-operator",
  "Small fleet (2–5 trucks)",
  "Fleet (6 or more trucks)",
  "Other logistics business",
]
const areas = [
  "Finding loads and negotiating rates",
  "Dispatch and driver calls",
  "Billing and paperwork",
  "Compliance reminders",
  "Roadside coordination",
  "Full back office support",
  "Other / I’m not sure",
]
const regions = ["United States", "Canada", "US and Canada"]
const equipment = [
  "Dry van",
  "Reefer",
  "Flatbed",
  "Step deck",
  "Power only",
  "Other / mixed fleet",
]
const blank = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
  location: "",
  website: "",
}
type Props = { compact?: boolean; request?: string; fleet?: number }
export function Enquiry({ compact = false, request = "", fleet = 0 }: Props) {
  const initialFleet = fleet
    ? fleetTypes[fleet === 1 ? 0 : fleet <= 5 ? 1 : 2]
    : ""
  const [business, chooseBusiness] = useState(initialFleet)
  const [needs, chooseNeeds] = useState<string[]>([])
  const [region, chooseRegion] = useState("")
  const [truck, chooseTruck] = useState("")
  const [form, set] = useState(blank)
  const [step, go] = useState(compact ? 4 : 1)
  const [error, fail] = useState("")
  const [sent, finish] = useState(false)
  const [sending, busy] = useState(false)
  const [plan, select] = useState(request)
  const selected =
    plan && business && business === initialFleet
      ? plan + " · " + fleet + (fleet === 1 ? " truck" : " trucks")
      : plan
  const card = useRef<HTMLDivElement>(null)
  function change(field: keyof typeof blank, value: string) {
    set({ ...form, [field]: value })
    fail("")
  }
  function focus() {
    requestAnimationFrame(() => {
      card.current?.focus({ preventScroll: true })
      card.current?.scrollIntoView({
        block:
          (card.current?.offsetHeight ?? 0) > window.innerHeight - 48
            ? "start"
            : "nearest",
      })
    })
  }
  function move(n: number) {
    fail("")
    go(n)
    focus()
  }
  function next() {
    if (step === 1 && !business)
      return fail("Select the option that best describes your business.")
    if (step === 2 && !needs.length)
      return fail("Choose at least one area of support.")
    if (step === 3 && (!region || !truck))
      return fail("Choose your operating region and equipment.")
    move(step + 1)
  }
  function reset() {
    chooseBusiness("")
    chooseNeeds([])
    chooseRegion("")
    chooseTruck("")
    set(blank)
    select("")
    finish(false)
    move(compact ? 4 : 1)
  }
  async function send(e: FormEvent) {
    e.preventDefault()
    if (step < 4) {
      next()
      return
    }
    if (sending) return
    if (!form.name.trim()) return fail("Enter your name.")
    if (compact && !form.message.trim()) return fail("Enter a message.")
    if (!form.email.trim() && !form.phone.trim())
      return fail("Add a phone number or email so we can reach you.")
    busy(true)
    fail("")
    const details = compact
      ? "Website enquiry"
      : [selected, business, region, truck, form.location.trim(), ...needs]
          .filter(Boolean)
          .join(" | ")
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.name,
          companyName: form.company,
          emailAddress: form.email,
          phoneNumber: form.phone,
          message: form.message,
          website: form.website,
          details,
        }),
        signal: AbortSignal.timeout(15000),
      })
      const json = await result.json()
      if (!result.ok || json.success !== true) {
        if (result.status === 400 && typeof json.error === "string")
          return fail(json.error)
        throw new Error()
      }
      finish(true)
      focus()
    } catch {
      fail(
        "We couldn’t confirm your enquiry. Please try again or email " +
          company.email +
          ".",
      )
    } finally {
      busy(false)
    }
  }
  function options(
    list: string[],
    active: string[],
    onSelect: (t: string) => void,
  ) {
    return (
      <div className={step === 2 ? "choices" : "choices single"}>
        {list.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={active.includes(t)}
            onClick={() => {
              fail("")
              onSelect(t)
            }}
          >
            <i>{active.includes(t) && <Check size={14} />}</i>
            {t}
          </button>
        ))}
      </div>
    )
  }
  return (
    <div
      ref={card}
      tabIndex={-1}
      className={"formCard " + (compact ? "compact" : "wizard")}
      role="region"
      aria-label={
        compact ? "Carrier enquiry" : "Carrier enquiry, step " + step + " of 4"
      }
    >
      {sent ? (
        <div className="success" role="status">
          <div className="confirmationCover">
            <Image
              src="/brand/cover.webp"
              alt="Radiance Trucking Solutions LLP"
              width={1940}
              height={776}
            />
          </div>
          <CircleCheck />
          <h2>Enquiry sent.</h2>
          <p>
            Thank you, {form.name.trim()}. Our team will follow up using the
            details you provided.
          </p>
          <button type="button" className="textlink" onClick={reset}>
            Send another enquiry <ArrowRight />
          </button>
        </div>
      ) : (
        <form onSubmit={send}>
          {!compact && (
            <>
              <div className="stepNum" aria-live="polite">
                <span>Step {step} of 4</span>
                <span>
                  {["Fleet", "Support", "Equipment", "Contact"][step - 1]}
                </span>
              </div>
              <div className="progress">
                {[1, 2, 3, 4].map((i) => (
                  <i key={i} className={step >= i ? "done" : ""} />
                ))}
              </div>
              {selected && (
                <div className="request">
                  <span>{selected}</span>
                  <Link href="/pricing">Edit plan</Link>
                </div>
              )}
            </>
          )}
          {step === 1 && (
            <>
              <h2>Tell us about your fleet.</h2>
              <p>Choose one option.</p>
              {options(fleetTypes, [business], chooseBusiness)}
            </>
          )}
          {step === 2 && (
            <>
              <h2>Where do you need help?</h2>
              <p>Select all that apply.</p>
              {options(areas, needs, (t) =>
                chooseNeeds(
                  needs.includes(t)
                    ? needs.filter((n) => n !== t)
                    : [...needs, t],
                ),
              )}
            </>
          )}
          {step === 3 && (
            <>
              <h2>Where do you run?</h2>
              {options(regions, [region], chooseRegion)}
              <label>
                Primary equipment
                <select
                  value={truck}
                  onChange={(e) => {
                    chooseTruck(e.target.value)
                    fail("")
                  }}
                >
                  <option value="">Select equipment</option>
                  {equipment.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                {region === "Canada"
                  ? "Home province or territory"
                  : region === "United States"
                    ? "Home state"
                    : "Home state or province"}{" "}
                (optional)
                <input
                  maxLength={60}
                  autoComplete="address-level1"
                  value={form.location}
                  onChange={(e) => change("location", e.target.value)}
                />
              </label>
            </>
          )}
          {step === 4 && (
            <>
              {!compact && (
                <>
                  <h2>How can we reach you?</h2>
                  <p>Leave a phone number, email or both.</p>
                </>
              )}
              <div className="fields">
                <label>
                  Full name *
                  <input
                    autoComplete="name"
                    required
                    maxLength={120}
                    value={form.name}
                    onChange={(e) => change("name", e.target.value)}
                  />
                </label>
                <label>
                  Company (optional)
                  <input
                    autoComplete="organization"
                    maxLength={180}
                    value={form.company}
                    onChange={(e) => change("company", e.target.value)}
                  />
                </label>
                <label>
                  Phone
                  <input
                    type="tel"
                    autoComplete="tel"
                    maxLength={35}
                    value={form.phone}
                    onChange={(e) => change("phone", e.target.value)}
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={form.email}
                    onChange={(e) => change("email", e.target.value)}
                  />
                </label>
              </div>
              {compact && (
                <p className="hint">
                  Enter a phone number or email so we can respond.
                </p>
              )}
              <label>
                Message {compact ? "*" : "(optional)"}
                <textarea
                  rows={3}
                  required={compact}
                  maxLength={4000}
                  placeholder="Tell us what you need help with."
                  value={form.message}
                  onChange={(e) => change("message", e.target.value)}
                />
              </label>
              <div hidden aria-hidden="true">
                <label>
                  Website
                  <input
                    autoComplete="off"
                    tabIndex={-1}
                    value={form.website}
                    onChange={(e) => change("website", e.target.value)}
                  />
                </label>
              </div>
              <p className="hint">
                RTS will use these details to respond. Please leave out
                financial details, driver documents and passwords.{" "}
                <Link href="/privacy">Privacy policy</Link>
              </p>
            </>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <div className="formActions">
            {!compact && step > 1 && (
              <button
                type="button"
                className="back"
                disabled={sending}
                onClick={() => move(step - 1)}
              >
                <ArrowLeft size={18} />
                Back
              </button>
            )}
            {step === 4 ? (
              <button
                key="send"
                className="btn red"
                type="submit"
                disabled={sending}
              >
                {sending ? "Sending…" : "Send enquiry"}
                {sending ? (
                  <LoaderCircle className="spin" />
                ) : (
                  <Send size={17} />
                )}
              </button>
            ) : (
              <button
                key="next"
                className="btn red"
                type="button"
                onClick={next}
              >
                Continue <ArrowRight />
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  )
}
