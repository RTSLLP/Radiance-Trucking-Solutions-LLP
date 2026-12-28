import { ContactBar, Mast, Label } from "@/components/common"
import { processSteps } from "@/lib/rts"
import Image from "next/image"
import { meta } from "@/lib/metadata"
export const metadata = meta(
  "How we work",
  "Follow the process from your initial enquiry through load decisions, driver communication, delivery records and invoicing.",
  "/how-we-work",
)
const questions = [
  [
    "Who decides which loads I take?",
    "You do. RTS can research loads, discuss rates and relay offers on your behalf. You review the details and decide whether to accept each load.",
  ],
  [
    "Can I keep working with my existing brokers?",
    "Yes. Tell us which relationships and lanes you want to maintain. We agree on who handles each contact and which activities you authorize.",
  ],
  [
    "When does the load fee apply?",
    "The Load Sourcing & Coordination Fee applies only when RTS sources the opportunity and performs the agreed coordination. Loads you find independently are excluded.",
  ],
  [
    "How will I receive my invoices?",
    "We email your invoice every two weeks for biweekly payment. Your Order Confirmation sets the currency, fees, timing and due dates. Freight payments go directly to your business or its designated payee.",
  ],
  [
    "What information should I have ready?",
    "Start with your equipment, preferred lanes, number of trucks and current priorities. Keep driver records, identity documents and financial details out of the public form.",
  ],
]
export default function Process() {
  return (
    <>
      <Mast
        label="How it works"
        photo="highway"
        title="From first call to delivery"
        copy="See how our team works with your drivers, brokers and customers while you stay in control of each trip."
      />
      <div className="wrap section split process">
        <div className="stepPhoto">
          <Image
            src="/assets/na-truck-3.jpg"
            alt="A semi-trailer parked as the sun sets"
            fill
          />
        </div>
        <ol>
          {processSteps.map(([title, copy], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <div>
                <h2>{title}</h2>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <section className="tinted" id="questions">
        <div className="wrap section split faq">
          <div>
            <Label>Frequently asked questions</Label>
            <h2>Before you start.</h2>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ContactBar />
    </>
  )
}
