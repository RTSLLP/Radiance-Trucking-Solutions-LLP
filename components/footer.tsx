import Image from "next/image"
import Link from "next/link"
import {
  Building2,
  Globe2,
  FileCheck2,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react"
import { links, company } from "@/lib/rts"
import { CookieSettings } from "./preferences"

function MarketFlags() {
  return (
    <span className="marketFlags">
      <svg viewBox="0 0 190 100" role="img" aria-label="United States">
        <rect width="190" height="100" fill="white" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect
            key={i}
            y={(i * 200) / 13}
            width="190"
            height={100 / 13}
            fill="#b31942"
          />
        ))}
        <rect width="76" height={700 / 13} fill="#273569" />
        {Array.from({ length: 9 }, (_, row) =>
          Array.from({ length: row % 2 ? 5 : 6 }, (_, col) => (
            <path
              key={col}
              transform={`translate(${((1 + (row % 2) + col * 2) * 76) / 12} ${((row + 1) * 70) / 13})`}
              d="M0-3 0.7-0.9 2.9-0.9 1.1.4 1.8 2.5 0 1.2 -1.8 2.5 -1.1.4 -2.9-.9 -.7-.9Z"
              fill="white"
            />
          )),
        )}
      </svg>
      <svg viewBox="0 0 200 100" role="img" aria-label="Canada">
        <rect width="200" height="100" fill="white" />
        <path
          fill="#ed1c2e"
          d="M0 0H50V100H0ZM150 0H200V100H150ZM100 5 92 21 83 17 87 43 75 30 73 37 57 34 62 50 56 53 81 73 78 80 98 77 98 95H102L102 77 122 80 119 73 144 53 138 50 143 34 127 37 125 30 113 43 117 17 108 21Z"
        />
      </svg>
    </span>
  )
}

export function Registrations() {
  return (
    <div className="credentials" aria-label="Company registrations">
      {(
        [
          [Building2, "LLP registration", company.llpin],
          [FileCheck2, "GSTIN", company.gstin],
          [Globe2, "Import Export Code (IEC)", company.iec],
        ] as const
      ).map(([Icon, title, number]) => (
        <div key={String(title)}>
          <i aria-hidden="true">
            <Icon size={23} />
          </i>
          <div>
            <span>{String(title)}</span>
            <strong>{String(number)}</strong>
          </div>
        </div>
      ))}
    </div>
  )
}
export function Social() {
  return (
    <div className="social">
      <a
        aria-label="RTS on Instagram"
        href={company.instagram}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <rect x="2.25" y="2.25" width="19.5" height="19.5" rx="5.7" />
          <circle cx="12" cy="12" r="4.65" />
          <circle
            fill="currentColor"
            stroke="none"
            cx="17.8"
            cy="6.35"
            r="1.32"
          />
        </svg>
      </a>
      <a
        aria-label="RTS on Facebook"
        href={company.facebook}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M14 23V13.2h3.3l.5-3.8H14V7c0-1.1.3-1.9 1.95-1.9H18V1.6c-.4-.06-1.64-.16-3.1-.16-3.1 0-5.2 1.89-5.2 5.34V9.4H6.4v3.8h3.3V23H14Z" />
        </svg>
      </a>
    </div>
  )
}
export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Link href="/" aria-label="RTS home">
              <Image
                src="/assets/branding/rts-mark-white-red.png"
                width={120}
                height={34}
                alt="RTS"
              />
            </Link>
            <p className="footdesc">
              Dispatch and back office support for owner-operators and fleets
              across the United States and Canada.
            </p>
            <Social />
          </div>
          <nav aria-label="Footer navigation">
            <h3>Company</h3>
            {links.slice(1).map(([text, href]) => (
              <Link key={href} href={href}>
                {text}
              </Link>
            ))}
            <Link href="/contact">Contact us</Link>
          </nav>
          <nav aria-label="Support">
            <h3>Carrier support</h3>
            <Link href="/pricing#dispatch">RTS Dispatch</Link>
            <Link href="/pricing#operations">RTS Operations</Link>
            <Link href="/pricing#custom">Custom plans</Link>
            <Link href="/how-we-work#questions">Common questions</Link>
            <Link href="/contact">Get a dispatcher</Link>
          </nav>
          <div>
            <h3>Operations desk</h3>
            <a href={company.canadaLink}>
              <Phone />
              Canada &nbsp;{company.canada}
            </a>
            <a href="tel:+919518608147">
              <Phone />
              India &nbsp;{company.india}
            </a>
            <a href={"mailto:" + company.email}>
              <Mail />
              {company.email}
            </a>
            <p>
              Mailing Address
              <br />
              {company.address}
            </p>
          </div>
        </div>
        <Registrations />
        <div className="footnote">
          <div>
            <ShieldCheck size={28} aria-hidden="true" />
            <strong>
              Carrier-authorized
              <br /> &amp; independent
            </strong>
          </div>
          <p>
            Radiance Trucking Solutions LLP provides dispatch and administrative
            support under each carrier’s written authorization. We do not act as
            a freight broker or motor carrier, accept loads in our own name or
            allocate freight between carriers. Each carrier chooses its loads,
            contracts directly and retains responsibility for safety, compliance
            and transportation.
          </p>
          <div>
            <MarketFlags />
            <strong>Serving North America</strong>
          </div>
        </div>
        <div className="footline">
          <span>
            © {new Date().getFullYear()} {company.name}
          </span>
          <div>
            <Link href="/terms">Terms of service</Link>
            <Link href="/privacy">Privacy policy</Link>
            <CookieSettings />
          </div>
        </div>
      </div>
    </footer>
  )
}
