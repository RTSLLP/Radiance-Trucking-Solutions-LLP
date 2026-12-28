import Image from "next/image"
import { Check } from "lucide-react"

export function TripEnvelope() {
  return (
    <div className="stillLife" aria-hidden="true">
      <div className="envelope">
        <div className="sleeve" />
        <div className="sheet">
          <div className="pageTop">
            <b>Trip envelope</b>
            <span>RTS</span>
          </div>
          {["Rate confirmation", "Signed proof of delivery", "Receipts"].map(
            (name) => (
              <div key={name} className="sheetLine">
                <Check />
                {name}
                <i />
              </div>
            ),
          )}
          <div className="paperClip" />
        </div>
        <div className="pocket">
          <Image
            src="/assets/branding/rts-mark-white-red.png"
            alt=""
            width={362}
            height={104}
          />
          <span>Radiance Trucking Solutions</span>
        </div>
      </div>
    </div>
  )
}
