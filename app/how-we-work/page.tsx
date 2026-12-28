import { PageInfo } from "@/components/page-info"
import { ContactBar, Mast, Label } from "@/components/common"
import { processSteps } from "@/lib/rts"
import { TripGuide } from "@/components/trip-guide"
import { meta } from "@/lib/metadata"
export const metadata = meta("/how-we-work")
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
    "What equipment can I discuss with a dispatcher?",
    "Tell us if you run a dry van, reefer, flatbed, step deck or power-only truck. For a reefer, include the temperature range you can maintain. For a flatbed, tell us about deck space and tarping preferences. We use these details when reviewing loads for your lanes.",
  ],
  [
    "Can RTS help with US–Canada cross-border loads?",
    "Yes. Tell us the crossing, your delivery window and who handles customs clearance. We can help organize border paperwork, follow up on missing documents and relay revised arrival times. Customs clearance stays with you or your broker.",
  ],
  [
    "What information should I have ready?",
    "Start with your equipment, preferred lanes, number of trucks and current priorities. Keep driver records, identity documents and financial details out of the public form.",
  ],
]
export default function Process() {
  return (
    <>
      <PageInfo path="/how-we-work" />
      <Mast
        label="How it works"
        art="workflow"
        title="From first call to delivery"
        copy="See how our team works with your drivers, brokers and customers while you stay in control of each trip."
      />
      <div className="wrap section split process">
        <TripGuide />
        <ol>
          {processSteps.map(([title, copy], i) => (
            <li id={"step-" + (i + 1)} key={title}>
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
