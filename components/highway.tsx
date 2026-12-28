import Image from "next/image"

// Keep the artwork and the trailer on the same coordinate plane at every aspect ratio.
export function Highway() {
  return (
    <div className="highwayFrame">
      <div className="roadShot">
        <Image
          alt="White tractor-trailer on a mountain highway at sunrise"
          src="/images/highway.webp"
          loading="eager"
          width={1962}
          height={802}
        />
        <div className="trailerMark">
          <Image alt="" src="/brand/wordmark.webp" width={540} height={148} />
        </div>
      </div>
    </div>
  )
}
