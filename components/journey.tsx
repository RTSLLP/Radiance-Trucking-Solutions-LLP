import {
  ArrowRight,
  Apple,
  Boxes,
  Factory,
  ShoppingBag,
  Snowflake,
  Truck,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Label } from "./common"
const sectors = [
  { name: "Food & beverage", Icon: Apple },
  { name: "Retail goods", Icon: ShoppingBag },
  { name: "Cold chain", Icon: Snowflake },
  { name: "Manufacturing", Icon: Factory },
  { name: "General freight", Icon: Boxes },
]
export function Freight() {
  return (
    <section className="freight">
      <div className="wrap">
        <h2>Freight we can support</h2>
        <ul>
          {sectors.map(({ name, Icon }) => (
            <li key={name}>
              <Icon aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const moments = [
  [
    "Before pickup",
    "A good rate can hide a long detour.",
    "We check the empty miles and appointment window, discuss the rate with the broker and send you the details. You decide whether the trip works.",
  ],
  [
    "On the road",
    "The shipper is two hours behind.",
    "While you’re waiting at the dock, we record the delay, update the broker and check whether the receiver can move your appointment.",
  ],
  [
    "After delivery",
    "One signature is holding up payment.",
    "With RTS Operations, we check the trip envelope, follow up on the missing signature and prepare the invoice for your billing process.",
  ],
]
export function Journey() {
  return (
    <section className="journey" aria-labelledby="trip-title">
      <div className="wrap tripGrid">
        <div className="pinned">
          <Label>One trip with RTS</Label>
          <h2 id="trip-title">
            From the first call
            <br />
            to the last receipt.
          </h2>
          <div className="tripWindow">
            <Image
              src="/images/route.webp"
              fill
              alt="A truck rounding a bend on a forest highway"
            />
            <div className="tripPath" aria-hidden="true">
              <i />
              <i />
              <i />
              <Truck />
            </div>
          </div>
          <Link className="brightLink" href="/how-we-work">
            How we work <ArrowRight />
          </Link>
        </div>
        <ol>
          {moments.map(([tag, title, copy], i) => (
            <li key={tag}>
              <span>
                0{i + 1} <b /> {tag}
              </span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
