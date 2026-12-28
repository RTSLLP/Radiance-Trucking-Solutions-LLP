import { meta } from "@/lib/metadata"
import { Mast } from "@/components/common"
import { Pricing } from "@/components/pricing"
export const metadata = meta(
  "Dispatch plans & pricing",
  "Compare RTS Dispatch and RTS Operations. Estimate your monthly support costs by active truck in USD or CAD.",
  "/pricing",
)
export default function Page() {
  return (
    <>
      <Mast
        label="Plans & pricing"
        title="Support priced per truck"
        copy="Compare the monthly cost of dispatch and full back office coverage. Adjust the estimate to match your fleet."
      />
      <Pricing />
    </>
  )
}
