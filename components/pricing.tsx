"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Check,
  ArrowUpRight,
  Minus,
  Plus,
  ArrowRight,
  Calculator,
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
export function Pricing() {
  const { market, setMarket } = useCurrency()
  const [plan, pick] = useState(0)
  const [count, setCount] = useState("1")
  const [linehaul, enter] = useState("")
  const trucks = Number(count)
  const countValid = /^[1-9]\d{0,2}$/.test(count)
  const amountValid = linehaul === "" || /^\d{1,9}(\.\d{0,2})?$/.test(linehaul)
  const valid = countValid && amountValid
  const f = (n: number) => money(n, market)
  const payment = (monthly: number) =>
    f(Math.round((monthly * 1200) / 26) / 100)
  const base = rates[market][plan] * trucks
  const percent = plans[plan].percent
  const fee =
    Math.round((Math.round(Number(linehaul) * 100) * percent) / 100) / 100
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
          <h2>Choose your coverage.</h2>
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
          <CalendarDays size={19} /> Biweekly payments by email invoice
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
              <b>{f(rates[market][i])}</b> per active truck / month
            </div>
            <p className="perPeriod">
              About {payment(rates[market][i])} per truck every two weeks
            </p>
            <p className="fee">
              + {p.percent}% Load Sourcing &amp; Coordination Fee
            </p>
            <small>
              Only on the linehaul for loads RTS sources and coordinates.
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
          <FileCheck2 />
          <h3>What the base covers</h3>
          <p>
            The monthly fee pays for ongoing support for each active truck,
            including the calls, scheduling and records in your plan. It still
            applies in a month when you find all your own loads.
          </p>
        </div>
        <div>
          <Calculator />
          <h3>When the percentage applies</h3>
          <p>
            We use the gross linehaul on the rate confirmation for completed
            loads that RTS both sources and coordinates. Your own loads,
            separately listed fuel surcharges, detention, layover and lumper
            charges are excluded.
          </p>
        </div>
      </div>
      <div className="estimate" id="estimate">
        <div>
          <Label>Fleet estimator</Label>
          <h2>Monthly estimate</h2>
          <p>
            Enter the total eligible linehaul for all your trucks this month.
            Leave it blank to see the base alone.
          </p>
          <p>
            For example, a {f(2000)} linehaul adds {f((2000 * percent) / 100)}{" "}
            with {plans[plan].name}. A separate {f(300)} fuel surcharge adds
            nothing to the fee.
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
          <label htmlFor="linehaul">Eligible monthly linehaul ({market})</label>
          <input
            id="linehaul"
            type="text"
            inputMode="decimal"
            placeholder="Optional"
            maxLength={15}
            value={linehaul}
            aria-invalid={!amountValid}
            onChange={(e) => enter(e.target.value.replace(/[, $]/g, ""))}
          />
        </div>
        <div className="total" aria-live="polite">
          {valid ? (
            <>
              <span>
                {linehaul ? "Estimated monthly total" : "Monthly base"}
              </span>
              <strong>{f(base + fee)}</strong>
              <p>
                {trucks} × {f(rates[market][plan])} per truck
              </p>
              <p>
                {percent}% load fee {linehaul ? f(fee) : "excluded"}
              </p>
              <p>Before taxes and third-party costs</p>
              <div className="interval">
                <span>Biweekly base</span>
                <b>≈ {payment(base)}</b>
                <p>Plus fees on eligible loads in that period</p>
              </div>
              <Link
                className="textlink"
                href={destination(plans[plan].slug, trucks)}
              >
                Request this plan <ArrowRight />
              </Link>
            </>
          ) : (
            <p role="alert">
              {!countValid
                ? "Enter a whole number from 1 to 999."
                : "Enter a nonnegative amount below 1 billion with up to two decimal places."}
            </p>
          )}
        </div>
      </div>
      <div className="billingNote">
        <CalendarDays />
        <div>
          <h3>How payment works</h3>
          <p>
            We email your invoice every two weeks. For each active truck, we
            multiply the monthly price by 12 and divide it across 26 payments.
            We adjust for rounding by a cent where needed, then add the fees on
            eligible loads for that period.
          </p>
          <p>
            For one truck on {plans[plan].name}, that’s{" "}
            {f(rates[market][plan] * 12)} in base fees for a full year. Your
            Order Confirmation lists the payment dates. US carriers pay in USD
            and Canadian carriers in CAD.
          </p>
          <details className="billExample">
            <summary>See a sample two-week invoice</summary>
            <div>
              <p>
                One active truck on {plans[plan].name}, with {f(2000)} of
                eligible linehaul and {f(300)} of separate fuel surcharges.
              </p>
              <dl>
                <div>
                  <dt>Approximate base</dt>
                  <dd>{payment(rates[market][plan])}</dd>
                </div>
                <div>
                  <dt>
                    {percent}% of {f(2000)}
                  </dt>
                  <dd>{f((2000 * percent) / 100)}</dd>
                </div>
                <div>
                  <dt>Fee on fuel surcharge</dt>
                  <dd>{f(0)}</dd>
                </div>
                <div>
                  <dt>Estimated subtotal</dt>
                  <dd>
                    {f(
                      Math.round((rates[market][plan] * 1200) / 26) / 100 +
                        (2000 * percent) / 100,
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </details>
          <p>
            Taxes and third-party costs such as government filing fees, testing,
            towing or repairs are separate. We confirm custom work in writing
            before it begins. Freight payments go to your business or your
            designated payee.
          </p>
          <Link href="/terms" className="textlink">
            Read the terms overview <ArrowRight />
          </Link>
        </div>
      </div>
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
