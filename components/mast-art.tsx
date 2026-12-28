import Image from "next/image"
import { Wordmark } from "./wordmark"
import { Folders, Route, Truck } from "lucide-react"
import { plans } from "@/lib/rts"

export type Illustration = "catalogue" | "workflow" | "coverage"

// This street plan illustrates the handoff between stops. It isn't a live lane.
function RoutePlan() {
  return (
    <div className="routePlan" aria-hidden="true">
      <svg viewBox="0 0 720 430" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="blocks"
            width="114"
            height="88"
            patternTransform="rotate(-24)"
            patternUnits="userSpaceOnUse"
          >
            <path
              stroke="#45658b"
              opacity=".32"
              d="M0 0H114V88H0ZM38 0V88M76 0V88M0 44H76M38 22H114M0 66H114M95 44V66"
            />
            <path
              fill="#36577a"
              opacity=".28"
              d="M3 3h32v38H3zM79 25h30v37H79zM40 70h32v16H40z"
            />
          </pattern>
          <pattern
            id="cross"
            width="70"
            height="60"
            patternTransform="rotate(23)"
            patternUnits="userSpaceOnUse"
          >
            <path
              stroke="#466993"
              opacity=".36"
              d="M0 0H70V60H0ZM0 15H70M0 30H70M0 45H70M35 30V60"
            />
          </pattern>
          <path
            id="streets"
            d="m-35 145 385 171q22 10 44 0l365-162M120 -70l139 316q9 20-1 39L116 480 M345 -20 545 437M66 80 390 -65 M597 -10l-48 115q-10 22-32 32l-156 70q-36 14-58-29L205 -28 M428 480l99-199q15-29 51-23l272 68 M-50 290l167-75q22-10 46-1l232 101 M450 25l351 156"
          />
          <path
            id="river"
            d="M85-51c22 150 178 59 254 155 45 56-6 87 86 117 106 35 152 24 190 105 42 92 140 30 219 130"
          />
          <path
            id="route"
            d="M150 293l97-43q18-8 35 0l50 22q21 9 43 0l101-45q17-8 26-26l40-90q5-13 18-7l30 13"
          />
        </defs>
        <rect width="720" height="430" fill="url(#blocks)" />
        <path d="M335-30 570 500H860V-30Z" fill="#122c4c" />
        <path d="M335-30 570 500H860V-30Z" fill="url(#cross)" />
        <use href="#river" stroke="#386387" strokeWidth="31" />
        <use href="#river" stroke="#09213e" strokeWidth="28" />
        <use href="#streets" stroke="#365375" strokeWidth="4" />
        <path
          d="M-10 361q38-14 85-35L590 97c113-51 116-39 181-41M286 480l83-178q14-27 4-49L231-75"
          stroke="#152c4b"
          strokeWidth="12"
        />
        <path
          d="M-10 361q38-14 85-35L590 97c113-51 116-39 181-41M286 480l83-178q14-27 4-49L231-75"
          stroke="#567397"
          strokeWidth="5"
        />
        <use href="#route" stroke="#071327" strokeWidth="13" />
        <use
          href="#route"
          stroke="#ff344c"
          strokeWidth="6"
          className="hotline"
          strokeLinecap="round"
        />
        {[
          [150, 293, "Pickup"],
          [590, 117, "Delivery"],
        ].map(([x, y, name]) => (
          <g key={name} transform={`translate(${x},${y})`}>
            <circle r="22" fill="#f22b45" fillOpacity=".22" />
            <circle r="10" fill="#eb1432" stroke="white" strokeWidth="4" />
            <g
              transform={
                name === "Delivery" ? "translate(0 54)" : "translate(0 -53)"
              }
            >
              <rect
                x="-62"
                y="-23"
                width="124"
                height="46"
                rx="7"
                fill="#08162e"
                stroke="#6981a2"
              />
              <text
                textAnchor="middle"
                y="7"
                fill="white"
                fontSize="20"
                fontWeight="600"
              >
                {name}
              </text>
            </g>
          </g>
        ))}
        <g transform="translate(407 258)">
          <circle r="43" fill="white" fillOpacity=".16" />
          <circle r="32" fill="white" />
          <Truck
            x="-18"
            y="-18"
            width="36"
            height="36"
            color="#091e3b"
            strokeWidth="1.8"
          />
        </g>
      </svg>
    </div>
  )
}

function PlanPair() {
  return (
    <div className="planPair" aria-hidden="true">
      {plans.map((plan, i) => (
        <div className={"pass " + plan.slug} key={plan.slug}>
          <svg
            className="passMark"
            viewBox="0 0 362 104"
            shapeRendering="geometricPrecision"
          >
            <Wordmark />
          </svg>
          {i === 0 ? (
            <Route className="passIcon" />
          ) : (
            <Folders className="passIcon" />
          )}
          <div>{plan.name.split(" ")[1]}</div>
          <svg viewBox="0 0 320 160" fill="none" className="engraving">
            {Array.from({ length: 17 }, (_, n) => (
              <path
                key={n}
                d={`M-20 ${195 + n * 2} Q100 ${125 - n * 2} 210 ${148 - n * 2} T380 ${62 - 6 * n}`}
                stroke="currentColor"
                strokeWidth=".7"
              />
            ))}
          </svg>
        </div>
      ))}
    </div>
  )
}

// Use the original banner's coordinate space for both the art and the sign.
// The trailer is 130 units high at the front and 75 at the rear.
function trailerPoint(x: number, y: number): [number, number] {
  const u = 0.115 + (0.73 * x) / 362
  const v = 0.317 + (0.366 * y) / 104
  const t = (130 * u) / (75 + 55 * u)
  return [1472 + 158 * t, 509 + 74 * t + (130 - 55 * t) * v]
}

function TrailerPanel() {
  return (
    <svg
      className="trailerPanel"
      viewBox="0 0 1940 776"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="trailerInk" x1="0" y1="0" x2="0.3" y2="1">
          <stop stopColor="#09172d" />
          <stop offset=".52" stopColor="#142e4d" />
          <stop offset=".86" stopColor="#081729" />
          <stop offset="1" stopColor="#294361" />
        </linearGradient>
        <linearGradient id="trailerSun" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#050b19" stopOpacity=".2" />
          <stop offset=".7" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="#ffcb87" stopOpacity=".16" />
        </linearGradient>
      </defs>
      <path d="M1472 509 1630 583 1630 658 1472 639Z" fill="url(#trailerInk)" />
      {[23, 44, 64, 82, 98, 112, 125, 136, 146, 153].map((dx) => (
        <path
          key={dx}
          d={`M${1472 + dx} ${509 + (74 * dx) / 158}V${639 + (19 * dx) / 158}`}
          stroke="#dbe8ff"
          strokeWidth=".5"
          opacity=".13"
        />
      ))}
      <Wordmark project={trailerPoint} />
      <path d="M1472 509 1630 583 1630 658 1472 639Z" fill="url(#trailerSun)" />
    </svg>
  )
}

export function MastArt({ art }: { art: Illustration }) {
  if (art === "workflow") return <RoutePlan />
  if (art === "coverage") return <PlanPair />
  return (
    <div className="catalogueScene" aria-hidden="true">
      <div className="cataloguePlate">
        <Image
          src="/brand/cover.webp"
          alt=""
          width={1940}
          height={776}
          priority
        />
        <TrailerPanel />
      </div>
    </div>
  )
}
