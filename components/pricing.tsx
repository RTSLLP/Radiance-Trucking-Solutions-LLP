"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Check,
  ArrowUpRight,
  Minus,
  Plus,
  ArrowRight,
  Truck,
  CalendarDays,
  FileCheck2,
  ArrowDown,
} from "lucide-react"
import { plans, rates, money } from "@/lib/rts"
import { Label } from "./common"
import { useCurrency } from "./preferences"

const comparison = [
  [
    "A load becomes available",
    "We compare the lane, empty miles and pickup time, then negotiate under your instructions. You approve the load.",
    "All Dispatch coverage, plus the related carrier setup, document requests and follow-up.",
  ],
  [
    "Your truck gets held at the dock",
    "We update the broker, check the next appointment and report the delay.",
    "We also assemble detention records and receipts, submit the request as authorized and track the response.",
  ],
  [
    "A trip envelope is incomplete",
    "We follow up on the signed proof of delivery and pass the trip documents to your office.",
    "We match the bill of lading, proof of delivery, receipts and rate confirmation. We chase missing items before billing.",
  ],
  [
    "An invoice is overdue",
    "Your office prepares the invoice and follows up on payment.",
    "We prepare invoices, submit documents to your factor when authorized and follow up on outstanding balances.",
  ],
  [
    "A permit or driver file needs attention",
    "Your team manages government forms, driver records and renewals.",
    "We track deadlines, prepare filing checklists, organize records and schedule drug test appointments with your provider.",
  ],
  [
    "A breakdown disrupts the next pickup",
    "We advise the broker and receiver and help reschedule the trip.",
    "We also locate repair or towing options, arrange your approved provider and file the service paperwork.",
  ],
]
// Divide the annual base once for the whole fleet, then round to cents.
const twoWeekCents = (monthly: number) => Math.round((monthly * 12 * 100) / 26)

export function Pricing() {
  const { market, setMarket } = useCurrency()
  const [plan, pick] = useState(0)
  const [count, setCount] = useState("1")
  const [invoice, setInvoice] = useState(false)
  // A month's freight must never carry over to a two-week invoice.
  const [amounts, setAmounts] = useState({ month: "", fortnight: "" })
  const period = invoice ? "fortnight" : "month"
  const linehaul = amounts[period]
  const enter = (value: string) =>
    setAmounts((prev) => ({ ...prev, [period]: value }))
  const trucks = Number(count)
  const countValid = /^[1-9]\d{0,2}$/.test(count)
  const amountValid = linehaul === "" || /^\d{1,9}(\.\d{0,2})?$/.test(linehaul)
  const valid = countValid && amountValid
  const f = (n: number) => money(n, market)
  const monthlyRate = rates[market][plan]
  const monthlyBase = monthlyRate * trucks
  const baseCents = invoice ? twoWeekCents(monthlyBase) : monthlyBase * 100
  const percent = plans[plan].percent
  const feeCents = Math.round(
    (Math.round(Number(linehaul) * 100) * percent) / 100,
  )
  const destination = (slug: string, number?: number) =>
    "/contact?plan=" +
    slug +
    "&currency=" +
    market +
    (number ? "&trucks=" + number : "")
  return (
    <section className="wrap section pricing">
      <div className="sectionHead">
        <div>
          <Label>Monthly plans</Label>
          <h2>Choose your plan</h2>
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
      <div className="billingLine">
        <span>
          <CalendarDays size={19} /> We email invoices every two weeks.
        </span>
        <a href="#estimate">
          Estimate my cost <ArrowDown size={16} />
        </a>
      </div>
      <div className="twocol">
        {plans.map((p, i) => (
          <article
            key={p.slug}
            id={p.slug}
            className={"plan " + (i ? "dark" : "")}
          >
            <div className="tier">
              {i ? "Dispatch + full back office" : "Daily dispatch"}
            </div>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <div className="cost">
              <b>{f(rates[market][i])}</b> per truck per month
            </div>
            <p className="fee">+ {p.percent}% on eligible loads</p>
            <small>
              Only on the linehaul for completed loads RTS finds and coordinates
              for you.
            </small>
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
      <div className="priceExplainer">
        <div>
          <Truck aria-hidden="true" />
          <h3>You keep the full freight payment</h3>
          <p>
            RTS never books freight. You book each load under your own
            authority. The full freight payment belongs to you and goes directly
            to you or your designated payee. We invoice you separately for our
            services.
          </p>
        </div>
        <div>
          <FileCheck2 aria-hidden="true" />
          <h3>We confirm your price in writing</h3>
          <p>
            Published rates may change over time. Your quote may vary based on
            the services you need. The Order Confirmation you accept sets your
            fees, currency and payment dates.
          </p>
        </div>
      </div>
      <section
        className="estimate"
        id="estimate"
        aria-labelledby="estimate-title"
      >
        <div className="estimateHead">
          <h2 id="estimate-title">Estimate your cost</h2>
          <div className="switch" role="group" aria-label="Estimate period">
            <button aria-pressed={!invoice} onClick={() => setInvoice(false)}>
              Monthly
            </button>
            <button aria-pressed={invoice} onClick={() => setInvoice(true)}>
              Every 2 weeks
            </button>
          </div>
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
              disabled={countValid && trucks === 1}
              onClick={() => setCount(String(countValid ? trucks - 1 : 1))}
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
              aria-invalid={!countValid}
              aria-describedby={countValid ? undefined : "trucks-error"}
              onChange={(e) => setCount(e.target.value)}
            />
            <button
              disabled={countValid && trucks === 999}
              onClick={() => setCount(String(countValid ? trucks + 1 : 1))}
              aria-label="Add truck"
            >
              <Plus />
            </button>
          </div>
          {!countValid && (
            <p id="trucks-error" role="alert">
              Enter a whole number from 1 to 999.
            </p>
          )}
          <label htmlFor="linehaul">
            {invoice ? "Freight for these 2 weeks" : "Freight for the month"} (
            {market})
          </label>
          <input
            id="linehaul"
            type="text"
            inputMode="decimal"
            placeholder="Optional"
            maxLength={15}
            value={linehaul}
            aria-invalid={!amountValid}
            aria-describedby={
              amountValid ? "freight-help" : "freight-error freight-help"
            }
            onChange={(e) => enter(e.target.value.replace(/[, $]/g, ""))}
          />
          {!amountValid && (
            <p id="freight-error" role="alert">
              Enter an amount from 0 to 999,999,999.99 with up to two decimal
              places.
            </p>
          )}
          <p id="freight-help">
            Use the linehaul amount on each rate confirmation for completed
            loads RTS found and coordinated. Leave out extra charges and loads
            you found yourself.
          </p>
          <button
            className="freightExample"
            onClick={() => enter(linehaul ? "" : "2000")}
          >
            {linehaul ? "Clear amount" : "Use $2,000 as an example"}
          </button>
        </div>
        <div className="total">
          <div aria-live="polite" aria-atomic="true">
            <h3>{invoice ? "Two-week estimate" : "Monthly estimate"}</h3>
            {valid ? (
              <>
                <dl>
                  <div>
                    <dt>
                      Base for {trucks} {trucks === 1 ? "truck" : "trucks"}
                    </dt>
                    <dd>{f(baseCents / 100)}</dd>
                  </div>
                  <div>
                    <dt>{percent}% load fee</dt>
                    <dd>{linehaul ? f(feeCents / 100) : "Not included"}</dd>
                  </div>
                </dl>
                <span>{linehaul ? "Estimated total" : "Base fee only"}</span>
                <strong>{f((baseCents + feeCents) / 100)}</strong>
                <p>Before taxes and third-party costs</p>
              </>
            ) : (
              <p>Check the highlighted fields to see your estimate.</p>
            )}
          </div>
          {valid && (
            <Link
              className="btn red"
              href={destination(plans[plan].slug, trucks)}
            >
              Request this plan <ArrowUpRight />
            </Link>
          )}
        </div>
        <div className="billingNote">
          <h3>
            <CalendarDays size={21} aria-hidden="true" /> How billing works
          </h3>
          <p>
            We email you an invoice every two weeks. It covers the base fee for
            those two weeks plus any load fees for that period. If you find all
            your own loads, you pay only the base fee.
          </p>
          <details className="billExample">
            <summary>How do you calculate the two-week base fee?</summary>
            <p>
              We spread 12 months of base fees across 26 invoices. For one truck
              on {plans[plan].name}, {f(monthlyRate)} a month works out to{" "}
              {f(monthlyRate * 12)} a year, or{" "}
              {(monthlyRate * 1200) % 26 !== 0 ? "about " : ""}
              {f(twoWeekCents(monthlyRate) / 100)} every two weeks. We adjust
              for rounding by a cent when needed.
            </p>
          </details>
          <details>
            <summary>What costs are separate?</summary>
            <p>
              Taxes and third-party charges such as permit fees, drug tests,
              towing and repairs are separate. We agree on any custom work and
              its cost in writing before we start.
            </p>
          </details>
          <Link href="/terms" className="textlink">
            Read the terms overview <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="comparison">
        <Label>Side by side</Label>
        <h2>What changes in your day?</h2>
        <p className="lead">
          With Operations, you can focus on driving while our team handles the
          daily office work. You keep control of load acceptance, safety
          decisions, signatures and regulatory compliance.
        </p>
        <div className="compareHeading">
          <span>On a typical trip</span>
          <span>RTS Dispatch</span>
          <span>RTS Operations</span>
        </div>
        {comparison.map(([task, d, o]) => (
          <article key={task}>
            <h3>{task}</h3>
            <p>
              <b>RTS Dispatch</b>
              {d}
            </p>
            <p>
              <b>RTS Operations</b>
              {o}
            </p>
          </article>
        ))}
      </section>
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
