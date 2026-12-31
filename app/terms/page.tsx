import { PageInfo } from "@/components/page-info"
import Link from "next/link"
import { Label } from "@/components/common"
import { meta } from "@/lib/metadata"
export const metadata = meta("/terms")
const sections = [
  [
    "Contract formation",
    "This website and its forms are informational. Browsing or requesting a quote does not create a client relationship. A binding engagement begins only when an authorized representative accepts an Order Confirmation identifying the exact Terms version, scope, fees, currency and commencement date.",
  ],
  [
    "RTS status",
    "RTS is an independent outsourced logistics operations and back-office support provider. RTS is not a motor carrier, freight broker, freight forwarder, customs broker, importer/exporter of record, factoring company, insurer or lender.",
  ],
  [
    "Carrier authority",
    "The Carrier remains responsible for its operating authority, equipment, drivers, insurance, safety, HOS/ELD, cargo, transportation contracts and decisions to accept or reject freight. RTS communicates only within the authority granted by the Client.",
  ],
  [
    "Scope of services",
    "RTS performs only the Services expressly stated in an accepted Order Confirmation. Support may include dispatch coordination, documentation, compliance administration, billing support, communication and commercial support. RTS does not promise freight volumes, rates, revenue, response times or regulatory outcomes unless expressly agreed.",
  ],
  [
    "Fees and currency",
    "Your accepted Order Confirmation sets your rates, active trucks and currency (USD for U.S. clients and CAD for Canadian clients). Standard plans spread 12 monthly base fees over 26 payments. We invoice the base fee on day 14 and every 14 days thereafter. We bill the sourcing fee once a month on linehaul for loads RTS finds and coordinates, grouped by calendar month of delivery. No sourcing fee applies to loads you find yourself. Each invoice is due within seven calendar days.",
  ],
  [
    "Data and confidentiality",
    "Client data is processed only to deliver Services, manage security and billing, or comply with applicable law. Sensitive credentials, banking information and driver records must not be sent through public enquiry forms.",
  ],
  [
    "Suspension and termination",
    "RTS may pause risky, unlawful, unsafe or unpaid work. Cancellation, renewal, termination, notices, liability, indemnity, dispute resolution and governing law are controlled by the accepted Order Confirmation and Terms version.",
  ],
]

export default function Terms() {
  return (
    <article className="wrap section document">
      <PageInfo path="/terms" />
      <Label>Public reference · Version 1.1</Label>
      <h1>Terms of service and conditions of business</h1>
      <div className="notice">
        Requesting a quote or submitting an enquiry does not create a contract.
        The accepted Order Confirmation and the terms it identifies govern the
        engagement.
      </div>
      {sections.map(([title, copy], i) => (
        <section key={title}>
          <h2>
            <span>0{i + 1}</span>
            {title}
          </h2>
          <p>{copy}</p>
        </section>
      ))}
      <p>
        For a complete copy of the terms applicable to your order,{" "}
        <Link href="/contact">contact RTS</Link>.
      </p>
    </article>
  )
}
