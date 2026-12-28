import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"
import { Mast, ContactBar, Label } from "@/components/common"
import { serviceList, plans } from "@/lib/rts"
import { meta } from "@/lib/metadata"
export const metadata = meta(
  "Carrier services",
  "Explore dispatch, freight research, driver communication, billing, compliance administration, roadside coordination and business support.",
  "/services",
)
export default function Services() {
  return (
    <>
      <Mast
        label="Our services"
        title="Carrier services"
        copy="Build a support team around your lanes, equipment and working hours. Explore what RTS can handle on your behalf."
        photo="dispatch"
      />
      <div className="wrap section serviceLayout">
        <aside>
          <Label>Service directory</Label>
          <nav aria-label="Service directory">
            {serviceList.map((s, i) => (
              <a href={"#" + s.id} key={s.id}>
                <span>0{i + 1}</span>
                {s.title}
              </a>
            ))}
          </nav>
          <Link className="textlink" href="/pricing">
            Compare plans <ArrowRight />
          </Link>
        </aside>
        <div>
          {serviceList.map((s, i) => (
            <section key={s.id} id={s.id} className="category">
              <div className="catLabel">
                <s.icon />
                <span>0{i + 1} / 07</span>
              </div>
              <h2>{s.title}</h2>
              <p>{s.lead}</p>
              <ul className="checklist">
                {s.items.map((t) => (
                  <li key={t}>
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
              <details className="example">
                <summary>How this works on a trip</summary>
                <p>{s.example}</p>
              </details>
            </section>
          ))}
        </div>
      </div>
      <section className="tinted">
        <div className="wrap section">
          <Label>Service plans</Label>
          <h2>Find the right coverage.</h2>
          <div className="twocol planShort">
            {plans.map((p) => (
              <Link key={p.slug} href={"/pricing#" + p.slug}>
                <h3>
                  {p.name} <ArrowUpRight />
                </h3>
                <p>{p.summary}</p>
              </Link>
            ))}
          </div>
          <Link href="/pricing#custom" className="textlink">
            Discuss custom support <ArrowRight />
          </Link>
        </div>
      </section>
      <ContactBar />
    </>
  )
}
