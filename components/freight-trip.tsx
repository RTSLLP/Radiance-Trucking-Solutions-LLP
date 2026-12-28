import { Wordmark } from "./wordmark"

const skyline = [
  54, 90, 76, 128, 68, 148, 175, 121, 80, 125, 65, 105, 50, 75, 67, 121, 148,
  81, 54, 133, 86, 108, 117, 146, 134, 95, 160, 188, 130, 74, 96, 50, 61, 87,
  160, 145, 87, 94,
]
function City() {
  return (
    <>
      <rect width="800" height="320" fill="url(#freightSky)" />
      <circle cx="590" cy="154" r="113" fill="url(#freightGlow)" />
      <circle cx="590" cy="154" r="46" fill="#ffddac" />
      <path
        d="M0 90l242-35-65 14 172-14-349 48m390 28 174-16-66 12 144-3-201 11m187-70 172-12v13z"
        fill="#ffded0"
        opacity=".23"
      />
      <g className="skyline">
        {skyline.map((height, i) => (
          <g key={i} transform={`translate(${i * 39} ${270 - height})`}>
            <rect
              width="40"
              height={height}
              fill={i % 3 === 0 ? "#40557c" : "#50658b"}
            />
            <rect
              width="11"
              height={height}
              x="29"
              fill="#f9ac98"
              opacity=".29"
            />
            <rect
              width="26"
              height={height}
              x="2"
              y="5"
              fill="url(#litWindows)"
            />
            {height > 130 && (
              <path
                d="M10 0v-10h14V0M17-10v-20"
                stroke="#445272"
                strokeWidth="3"
              />
            )}
          </g>
        ))}
      </g>
      <g className="viaduct">
        {[0, 550, 1100, 1650].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                d={`M${244 - i * 32} 243L275 ${60 + i * 16}L${306 + i * 32} 243`}
                stroke="#71637a"
                strokeWidth="2"
              />
            ))}
            <path d="M264 260 270 44H280L286 260" fill="#213759" />
            <path d="M279 44 286 245" stroke="#f2998b" strokeWidth="3" />
            <path d="M0 246H550" stroke="#1a3353" strokeWidth="12" />
            <circle cx="275" cy="40" r="3" fill="#ff4249" />
          </g>
        ))}
      </g>
      <path fill="#182d49" d="M0 251H800V316H0Z" />
      <path fill="url(#freightRoad)" d="M0 305H800V370H0Z" />
      <path d="M0 307H800" stroke="#f1aa88" strokeWidth="3" />
      <path
        className="laneMarks"
        d="M0 341H2300"
        stroke="#e7effc"
        opacity=".5"
        strokeWidth="5"
        strokeDasharray="95 72"
      />
    </>
  )
}
function Dock() {
  return (
    <g className="tripDock">
      <path d="M0 55H213V274H0Z" fill="#142d50" />
      <path d="M0 64H205V262H0Z" fill="url(#siding)" />
      <path d="M0 51H224V61H0Z" fill="#315176" />
      <path
        d="M0 123H168V270H0"
        fill="#081834"
        stroke="#405a78"
        strokeWidth="6"
      />
      <path d="M0 124H164V146H0" fill="#405672" />
      <path d="M0 154H156" stroke="#ffddaa" strokeWidth="4" />
      <path d="M0 266H323V318H0Z" fill="#132541" />
      <path d="M0 266H324V278H0" fill="url(#dockSafety)" />
      <path d="M0 289H317V315H0" fill="#0a1930" />
      <rect x="174" y="128" width="20" height="28" rx="3" fill="#0a162d" />
      <circle cx="184" cy="142" r="6" fill="#54ddc1" />
      <g fontWeight="700" fontSize="19" letterSpacing="2" fill="#f7faff">
        <text x="25" y="100" className="shipperSign">
          PICKUP
        </text>
        <text x="25" y="100" className="receiverSign">
          RECEIVING
        </text>
      </g>
    </g>
  )
}
function Tractor() {
  return (
    <g className="freightRig">
      <ellipse
        cx="530"
        cy="317"
        rx="222"
        ry="12"
        fill="#020d1c"
        opacity=".56"
      />
      <path d="M332 265H720V294H332Z" fill="#081126" />
      <path
        d="M324 142H596V269H324Z"
        fill="#0d1f39"
        stroke="#c2cede"
        strokeWidth="4"
      />
      <path d="M326 153H451V265H326Z" fill="url(#siding)" opacity=".37" />
      <path d="M324 262H592" stroke="#d8e0e9" strokeWidth="6" />
      <path d="M437 143H595V264H437Z" fill="url(#metal)" />
      <g color="#071d39" transform="translate(449 185) scale(.355)">
        <Wordmark />
      </g>
      <path d="M443 250H593" stroke="#becbdb" strokeWidth="2" />
      <g className="loadedBay">
        <rect x="325" y="147" width="114" height="117" fill="url(#metal)" />
        <path d="M325 259 395 147H420L350 259Z" fill="#102749" />
        <path d="M358 259 428 147H438V165L379 259Z" fill="#ec1631" />
      </g>
      <path d="M323 143H595" stroke="#e8edf6" strokeWidth="6" />
      <path
        d="M325 268H594"
        stroke="#c41e36"
        strokeWidth="4"
        strokeDasharray="13 10"
      />
      <path
        d="M608 271V152Q668 154 684 190L705 224 747 237Q760 242 760 263V291H730L700 273Z"
        fill="url(#cabRed)"
        stroke="#67172c"
        strokeWidth="2"
      />
      <path d="M610 156Q649 157 672 180L610 175Z" fill="#ff9881" />
      <path d="M617 182H650V252H617Z" stroke="#96122a" strokeWidth="2" />
      <path
        d="M657 196H682L699 224H657Z"
        fill="#102746"
        stroke="#bfd2df"
        strokeWidth="2"
      />
      <path d="M660 198H668L691 222H681Z" fill="#435e81" />
      <path d="M657 232V265H696V232" stroke="#921629" strokeWidth="2" />
      <path d="M663 237H674M704 226 747 238" stroke="#ffc2a5" strokeWidth="3" />
      <path d="M706 220v14M704 220h7" stroke="#141d33" strokeWidth="5" />
      <path d="M602 249V156" stroke="#9dafc1" strokeWidth="5" />
      <path
        d="M610 275H657V293H610Z M665 274H695V292H665Z M749 267H764V291H749Z"
        fill="url(#metal)"
      />
      <path d="M743 245H756V260H743Z" fill="#2a3750" />
      <path d="M739 263H758" stroke="#fff1c2" strokeWidth="5" />
      <path d="M758 261 849 247V306L758 269Z" fill="#ffe6a2" opacity=".24" />
      {[363, 413, 530, 580, 721].map((x) => (
        <g key={x} transform={`translate(${x} 293)`}>
          <g className="rollingTire">
            <use href="#rigTire" />
          </g>
        </g>
      ))}
    </g>
  )
}
function Pallet() {
  return (
    <g className="palletLoad">
      {[0, 1, 2, 3].map((i) => (
        <g
          key={i}
          transform={`translate(${(i % 2) * 40} ${Math.floor(i / 2) * 36})`}
        >
          <rect width="39" height="35" rx="2" fill="url(#parcel)" />
          <path d="M16 0H23V12L20 10 16 12" fill="#ffe4aa" />
          <rect x="5" y="20" width="15" height="9" fill="#fff1da" />
          <path d="M7 24h10M7 26h6" stroke="#805538" />
        </g>
      ))}
      <path d="M-4 73H84V82H-4Z" fill="#c2844f" />
      <path d="M1 79H27M53 79H79" stroke="#503733" strokeWidth="5" />
    </g>
  )
}
function Lift() {
  return (
    <g className="palletLift">
      <path
        d="M-92 250V204L-80 189H-35L-25 238"
        stroke="#091832"
        strokeWidth="8"
      />
      <path d="M-87 191H-28" stroke="#ffd067" strokeWidth="5" />
      <path d="M-87 184H-78" stroke="#ff9a30" strokeWidth="6" />
      <path d="M-101 227H-64L-53 237H-19V256H-101Z" fill="#f6ae3c" />
      <path
        d="M-102 248H-32M-75 211V228H-58"
        stroke="#12233c"
        strokeWidth="5"
      />
      <path d="M-17 172V260M-9 173V260" stroke="#0b162d" strokeWidth="6" />
      <path d="M-13 172V255" stroke="#97a5ba" strokeWidth="2" />
      <path
        className="forks"
        d="M-9 225V259H78"
        stroke="#95a5b5"
        strokeWidth="4"
      />
      <use href="#rigTire" transform="translate(-82 255) scale(.45)" />
      <use href="#rigTire" transform="translate(-32 253) scale(.54)" />
    </g>
  )
}

export function FreightTrip() {
  return (
    <div className="tripWindow">
      <svg
        viewBox="0 0 800 370"
        role="img"
        aria-label="A forklift loads a pallet into an RTS trailer. The truck crosses a city bridge and the receiver unloads the pallet."
      >
        <defs>
          <linearGradient id="freightSky" x2="0" y2="1">
            <stop stopColor="#1a355f" />
            <stop offset=".35" stopColor="#705980" />
            <stop offset=".73" stopColor="#ffa07a" />
            <stop offset="1" stopColor="#efbc91" />
          </linearGradient>
          <radialGradient id="freightGlow">
            <stop stopColor="#ffae70" />
            <stop offset="1" stopColor="#ffa76c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="metal" x2="0.1" y2="1">
            <stop stopColor="white" />
            <stop offset=".68" stopColor="#d9e3ee" />
            <stop offset="1" stopColor="#92a6c3" />
          </linearGradient>
          <linearGradient id="cabRed" x2=".3" y2="1">
            <stop stopColor="#ff6753" />
            <stop offset=".54" stopColor="#ed1631" />
            <stop offset="1" stopColor="#930f31" />
          </linearGradient>
          <linearGradient id="parcel">
            <stop stopColor="#ffcb80" />
            <stop offset="1" stopColor="#d78945" />
          </linearGradient>
          <linearGradient id="freightRoad" x2="0" y2="1">
            <stop stopColor="#485979" />
            <stop offset="1" stopColor="#182c48" />
          </linearGradient>
          <pattern
            id="litWindows"
            width="11"
            height="17"
            patternUnits="userSpaceOnUse"
          >
            <path d="M1 2h5v8H1z" fill="#ffd99f" opacity=".48" />
          </pattern>
          <pattern
            id="dockSafety"
            width="32"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0h16L32 16H16Z" fill="#ffc566" />
          </pattern>
          <pattern
            id="siding"
            width="14"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <rect width="14" height="100" fill="#243e60" />
            <path d="M1 0V100" stroke="#365479" strokeWidth="2" />
          </pattern>
          <g id="rigTire">
            <circle r="23" fill="#081123" stroke="#344358" strokeWidth="2" />
            <circle r="14" fill="#cad6df" />
            <circle
              r="10"
              fill="#526883"
              stroke="#22334b"
              strokeWidth="4"
              strokeDasharray="4 4"
            />
            <circle r="5" fill="#dbebfb" />
          </g>
        </defs>
        <City />
        <Dock />
        <Tractor />
        <Pallet />
        <Lift />
        <g className="proofTick">
          <circle
            cx="200"
            cy="180"
            r="32"
            fill="#0a2638"
            stroke="#6de3c3"
            strokeWidth="3"
          />
          <path
            d="m185 180 10 10 19-21"
            fill="none"
            stroke="#6de3c3"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <div className="tripPath" aria-hidden="true">
        <span>Pickup</span>
        <span>In transit</span>
        <span>Delivered</span>
      </div>
    </div>
  )
}
