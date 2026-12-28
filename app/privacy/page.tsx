import { company } from "@/lib/rts"
import { Label } from "@/components/common"
import { meta } from "@/lib/metadata"
export const metadata = meta(
  "Privacy notice",
  "How we handle the information you send through our public enquiry forms.",
  "/privacy",
)
export default function Privacy() {
  return (
    <article className="wrap section document">
      <Label>Website enquiries</Label>
      <h1>Privacy notice</h1>
      <div className="notice">
        Please keep banking details, driver documents, passwords and other
        sensitive information out of the enquiry forms.
      </div>
      <section>
        <h2>Information you share</h2>
        <p>
          We ask for your name and a way to reach you. You can also tell us
          about your business, fleet, equipment, operating region and the
          support you need. When you request a plan, we include the selection
          and any fleet estimate you choose in your enquiry.
        </p>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>
          Radiance Trucking Solutions LLP uses these details to reply, discuss
          your requirements and prepare a proposal. Submitting a form does not
          create an account or start a subscription.
        </p>
      </section>
      <section>
        <h2>Website and email providers</h2>
        <p>
          Vercel hosts the site and processes web requests. Mailtrap delivers
          submitted enquiries to the RTS team by email. Our website does not
          maintain a separate database of these enquiries. Messages and replies
          may remain in our business email records.
        </p>
      </section>
      <section>
        <h2>Questions or corrections</h2>
        <p>
          To ask about your enquiry or request a correction or deletion, email{" "}
          <a href={"mailto:" + company.email}>{company.email}</a> with the date
          and contact details you used.
        </p>
      </section>
    </article>
  )
}
