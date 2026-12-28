import { meta } from "@/lib/metadata"
import { Mast } from "@/components/common"
import { Pricing } from "@/components/pricing"
export const metadata = meta(
  "Dispatch plans & pricing",
  "Compare per-truck dispatch and operations fees in USD or CAD. Estimate your monthly cost and review how biweekly payments work.",
  "/pricing",
)
export default function Page() {
  return (
    <>
      <Mast
        label="Plans & pricing"
        title="Dispatch or full back office support?"
        photo="fleet"
        copy="Compare daily responsibilities, check exactly when a load fee applies and estimate what you’ll pay."
      />
      <Pricing />
    </>
  )
}
