"use client"
import { useState } from "react"
import Link from "next/link"
import { Check, ArrowUpRight, Minus, Plus, ArrowRight } from "lucide-react"
import { plans, rates, money, type Market } from "@/lib/rts"
import { Label } from "./common"

export function Pricing() {
  const [market, setMarket] = useState<Market>("USD")
  const [plan, pick] = useState(0)
  const [count, setCount] = useState("1")
  const trucks = Number(count)
  const valid = Number.isInteger(trucks) && trucks >= 1 && trucks <= 999
  const destination = (slug: string, number?: number) =>
    "/contact?plan=" +
    slug +
    "&currency=" +
    market +
    (number ? "&trucks=" + number : "")
  const cost = (index: number, n = 1) => money(rates[market][index] * n, market)
  return (
    <section className="wrap section pricing">
      <div className="sectionHead">
        <div>
          <Label>Monthly plans</Label>
          <h2>Compare coverage.</h2>
        </div>
        <div className="switch" role="group" aria-label="Billing market">
          {(["USD", "CAD"] as const).map((currency) => (
            <button
              key={currency}
              onClick={() => setMarket(currency)}
              aria-pressed={currency === market}
            >
              {currency === "USD" ? "US · USD" : "Canada · CAD"}
            </button>
          ))}
        </div>
      </div>
      <div className="twocol">
        {plans.map((p, i) => (
          <article
            key={p.slug}
            id={p.slug}
            className={"plan " + (i ? "dark" : "")}
          >
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <div className="cost">
              <span>Estimated starting price</span>
              <b>{cost(i)}</b> per truck / month
            </div>
            <p className="fee">
              + {p.percent}% Load Sourcing &amp; Coordination Fee
            </p>
            <ul className="checklist">
              {p.items.map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
            <Link
              className={"btn " + (i ? "red" : "navy")}
              href={destination(p.slug)}
            >
              Ask about {p.name}
              <ArrowUpRight />
            </Link>
          </article>
        ))}
      </div>
      <p className="clarify">
        <strong>When does the load fee apply?</strong> Only when RTS both
        sources the load and provides the agreed coordination. Loads you source
        independently are excluded. Your Order Confirmation specifies the
        calculation basis and payment schedule.
      </p>
      <div className="estimate">
        <div>
          <Label>Fleet estimator</Label>
          <h2>Monthly estimate</h2>
          <p>
            The base amount covers your active trucks. Taxes, load fees and
            custom services are separate.
          </p>
        </div>
        <div className="estimateForm">
          <label htmlFor="plan">Service plan</label>
          <select
            id="plan"
            value={plan}
            onChange={(e) => pick(Number(e.target.value))}
          >
            {plans.map((p, i) => (
              <option key={p.slug} value={i}>
                {p.name}
              </option>
            ))}
          </select>
          <label htmlFor="trucks">Active trucks</label>
          <div className="stepper">
            <button
              disabled={valid && trucks === 1}
              onClick={() => setCount(String(valid ? trucks - 1 : 1))}
              aria-label="Remove truck"
            >
              <Minus />
            </button>
            <input
              id="trucks"
              type="number"
              inputMode="numeric"
              min="1"
              max="999"
              step="1"
              value={count}
              aria-invalid={!valid}
              onChange={(e) => setCount(e.target.value)}
            />
            <button
              disabled={valid && trucks === 999}
              onClick={() => setCount(String(valid ? trucks + 1 : 1))}
              aria-label="Add truck"
            >
              <Plus />
            </button>
          </div>
        </div>
        <div className="total" aria-live="polite">
          {valid ? (
            <>
              <span>Estimated monthly base</span>
              <strong>{cost(plan, trucks)}</strong>
              <p>
                {trucks} × {cost(plan)} per truck
              </p>
              <Link
                className="textlink"
                href={destination(plans[plan].slug, trucks)}
              >
                Request this plan <ArrowRight />
              </Link>
            </>
          ) : (
            <p role="alert">Enter a whole number from 1 to 999.</p>
          )}
        </div>
      </div>
      <p className="note">
        The rates shown are indicative for the selected market. We confirm the
        final price, currency, fleet size and scope in writing before services
        begin.
      </p>
      <div id="custom" className="custom">
        <div>
          <h3>Need a different mix of services?</h3>
          <p>
            Ask about custom hours, fleet requirements or additional
            administrative coverage.
          </p>
        </div>
        <Link href={destination("custom")} className="btn red">
          Request a proposal <ArrowUpRight />
        </Link>
      </div>
    </section>
  )
}
