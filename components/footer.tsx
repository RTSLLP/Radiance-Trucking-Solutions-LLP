import Image from "next/image"
import Link from "next/link"
import { Instagram, Facebook, Mail, Phone } from "lucide-react"
import { links, company } from "@/lib/rts"

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Link href="/" aria-label="RTS home">
              <Image
                src="/assets/branding/rts-mark-white-red.png"
                width={112}
                height={32}
                alt="RTS"
              />
            </Link>
            <p className="footdesc">
              Dispatch and back office support for owner-operators and fleets
              across the United States and Canada.
            </p>
            <div className="social">
              <a aria-label="RTS on Instagram" href={company.instagram}>
                <Instagram size={19} />
              </a>
              <a aria-label="RTS on Facebook" href={company.facebook}>
                <Facebook size={19} />
              </a>
            </div>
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
            <a href="tel:+15199376622">
              <Phone />
              {company.canada}
            </a>
            <a href="tel:+919518608147">
              <Phone />
              {company.india}
            </a>
            <a href={"mailto:" + company.email}>
              <Mail />
              {company.email}
            </a>
            <p>
              Canada mailing address
              <br />
              338 Lester St, Waterloo, ON N2L 3W7
            </p>
          </div>
        </div>
        <div className="footnote">
          <p>
            Radiance Trucking Solutions LLP provides operational and
            administrative support under the carrier’s authorization. Carriers
            accept freight directly and retain responsibility for transport,
            safety and compliance.
          </p>
          <p>LLPIN ACZ-0433 &nbsp; · &nbsp; UDYAM-HR-11-0071744</p>
        </div>
        <div className="footline">
          <span>
            © {new Date().getFullYear()} {company.name}
          </span>
          <div>
            <Link href="/terms">Terms of service</Link>
            <Link href="/privacy">Privacy notice</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
