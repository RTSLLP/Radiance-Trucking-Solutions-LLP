"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { processSteps } from "@/lib/rts"

function RoadPrint() {
  return (
    <svg
      className="roadPrint"
      viewBox="0 0 600 440"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sunset" x2="0" y2="1">
          <stop stopColor="#091830" />
          <stop offset=".32" stopColor="#203f62" />
          <stop offset=".56" stopColor="#cb6b69" />
          <stop offset=".72" stopColor="#ffb767" />
        </linearGradient>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#fff7ca" />
          <stop offset="1" stopColor="#ff774a" />
        </linearGradient>
        <linearGradient id="trailer" x2="0" y2="1">
          <stop stopColor="#fffaf2" />
          <stop offset=".45" stopColor="#e1e7f1" />
          <stop offset="1" stopColor="#99acc4" />
        </linearGradient>
        <g id="pine">
          <path d="M0 0 -9 30 -5 28 -13 51 -7 48 -16 71 -2 69 -2 85H2V69L16 71 7 48 13 51 5 28 9 30Z" />
        </g>
        <g id="wheel">
          <circle r="16" stroke="#63728a" strokeWidth="2" fill="#061023" />
          <circle r="10" fill="url(#trailer)" />
          <circle
            r="7"
            stroke="#1e314d"
            strokeWidth="3"
            strokeDasharray="3 2"
          />
          <circle r="4" fill="#4d637e" />
        </g>
      </defs>
      <path fill="url(#sunset)" d="M0 0h600v440H0z" />
      <circle cx="433" cy="219" r="84" fill="url(#sun)" />
      <path
        d="M600 136 435 153 600 145M288 195l185-13-68 12 138-3-255 10m-288 8 272-37L0 195m250-25 92-15-76 6"
        fill="#fece97"
        opacity=".63"
      />
      <path
        d="M0 206 78 218 158 184 190 198 260 180 322 220 363 211 420 246 501 197 532 207 610 155V369H0"
        fill="#874f68"
      />
      <path
        d="m174 232 86-52-15 28 19-10 29 31-29-18-9 13-14-5m135 38 125-60-15 23 30-6-36 23 6-12-29 18"
        fill="#ef9a75"
      />
      <path
        d="M0 219 69 186 168 238 210 219 281 256 323 241 406 267 459 239 491 252 568 202 600 204V358H0"
        fill="#303855"
      />
      {Array.from({ length: 81 }, (_, n) => (
        <use
          href="#pine"
          key={n}
          fill="#192e4c"
          transform={`translate(${n * 8} ${245 + Math.sin(n * 0.25) * 14 + ((n * 41) % 29)}) scale(.64 1.2)`}
        />
      ))}
      <path d="M0 275 199 318 417 341 600 284V375H0" fill="#071834" />
      {[
        [-4, 122, 2.6],
        [34, 161, 2.1],
        [89, 226, 1.55],
        [62, 194, 1.7],
        [123, 233, 1.3],
        [560, 207, 1.65],
        [589, 116, 2.8],
        [527, 233, 1.3],
      ].map(([x, y, s]) => (
        <use
          href="#pine"
          key={x}
          fill="#071834"
          transform={`translate(${x} ${y}) scale(${s})`}
        />
      ))}
      <path fill="#0a1730" d="M0 353H600V440H0Z" />
      <path fill="#3c4760" d="M0 355H600V385H0Z" />
      <path stroke="#ffae75" strokeWidth="3" d="M0 356H600" />
      <path
        stroke="#d4d6dd"
        strokeWidth="3"
        strokeDasharray="117 58"
        d="M0 370H600"
      />
      <path stroke="#d53e3f" strokeWidth="3" d="M0 383H600" />
      <g className="roadRig">
        <path fill="#061024" d="M75 332H513V352H75z" />
        <rect
          x="77"
          y="243"
          width="304"
          height="87"
          fill="url(#trailer)"
          stroke="#13233e"
          strokeWidth="2"
        />
        <path stroke="#8e9db2" d="M82 246v81m293-81v81M78 250H379M78 320H379" />
        <path d="M79 246H378" stroke="white" strokeWidth="3" />
        <path
          d="M81 325H379"
          stroke="#d91e34"
          strokeWidth="3"
          strokeDasharray="12 9"
        />
        <path d="M260 256h112l-52 60H208Z" fill="#d51b30" />
        <path d="M252 256h16l-52 60h-16Z" fill="#172d4b" />
        <path d="M246 256h-5l-52 60h5" fill="#172d4b" />
        <path d="M385 318V237h6v81" fill="url(#trailer)" stroke="#142843" />
        <path
          d="M393 328v-83q48 0 64 27l21 24 33 7q11 2 11 17v20h-43l-15-12z"
          fill="#e41a30"
          stroke="#071933"
          strokeWidth="2"
        />
        <path
          d="M397 252q38 0 54 17l-54-5M399 305l76-3-8 7-68 3"
          fill="#ffac71"
        />
        <path
          d="M433 275h20l17 21h-37Z"
          fill="#0c2444"
          stroke="#fed3a3"
          strokeWidth="2"
        />
        <path d="m436 277 10 1 17 16H455Z" fill="#6f7e98" />
        <path
          d="M430 273v49h42v-21M439 302h9"
          stroke="#721630"
          strokeWidth="2"
        />
        <rect
          x="389"
          y="329"
          width="47"
          height="15"
          rx="5"
          fill="url(#trailer)"
        />
        <path d="M442 328h29v15h-29zm70-8h14v20h-14z" fill="url(#trailer)" />
        <path d="M516 310h6v15h-6" fill="#ffda94" />
        {[113, 150, 329, 366, 491].map((x) => (
          <use href="#wheel" key={x} x={x} y="338" />
        ))}
      </g>
      <path d="M0 393H600V440H0Z" fill="#08152c" />
    </svg>
  )
}

export function TripGuide() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const stages = processSteps.map((_, i) =>
      document.getElementById("step-" + (i + 1)),
    )
    let frame = 0
    function update() {
      frame = 0
      let stage = 0
      stages.forEach((item, i) => {
        if (item && item.getBoundingClientRect().top <= innerHeight * 0.46)
          stage = i
      })
      setActive(stage)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])
  return (
    <div className="tripGuide">
      <div className="print">
        <RoadPrint />
        <Image
          src="/assets/branding/rts-mark-white-red.png"
          alt="RTS"
          width={362}
          height={104}
        />
        <span>Serving North America</span>
      </div>
      <nav aria-label="Trip stages">
        {processSteps.map(([name], i) => (
          <a
            href={"#step-" + (i + 1)}
            key={name}
            aria-label={name}
            aria-current={i === active ? "step" : undefined}
            title={name}
          >
            0{i + 1}
          </a>
        ))}
      </nav>
    </div>
  )
}
