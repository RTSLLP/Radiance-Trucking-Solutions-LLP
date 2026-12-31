import { PageInfo } from "@/components/page-info"
import { meta } from "@/lib/metadata"
import { Mast } from "@/components/common"
import { Pricing } from "@/components/pricing"
export const metadata = meta("/pricing")
export default function Page() {
  return (
    <>
      <PageInfo path="/pricing" />
      <Mast
        label="Plans & pricing"
        title="Dispatch or full back office support?"
        art="coverage"
        copy="Compare plans, see your 14-day base payment and estimate your monthly sourcing fee."
      />
      <Pricing />
    </>
  )
}
