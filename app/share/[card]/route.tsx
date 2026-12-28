import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { cardSlug, publicPaths, pages } from "@/lib/metadata"

// Pre-render a single Open Graph template with the approved RTS artwork at build time.
export const dynamic = "force-static"
export const dynamicParams = false
export function generateStaticParams() {
  return publicPaths.map((path) => ({ card: cardSlug(path) }))
}
async function artwork(file: string) {
  const data = await readFile(
    join(process.cwd(), "public/assets/branding", file),
  )
  return "data:image/png;base64," + data.toString("base64")
}
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ card: string }> },
) {
  const { card } = await params
  const path = publicPaths.find((path) => cardSlug(path) === card)
  if (!path) return new Response(null, { status: 404 })
  const [scene, mark] = await Promise.all([
    artwork("hero-official.png"),
    artwork("rts-mark-white-red.png"),
  ])
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          backgroundColor: "#061329",
          width: "100%",
          height: "100%",
          color: "white",
        }}
      >
        {/* ImageResponse renders raw image nodes from local files. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          src={scene}
          width={1080}
          height={720}
          style={{ position: "absolute", right: 0, top: -36 }}
        />
        <div
          style={{
            position: "absolute",
            display: "flex",
            width: 1200,
            height: 630,
            backgroundImage:
              "linear-gradient(90deg, #061329 0%, #061329 33%, rgba(6,19,41,0.92) 46%, rgba(6,19,41,0) 69%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "65px 64px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="RTS" src={mark} width={187} height={54} />
          <div
            style={{
              display: "flex",
              width: 516,
              fontSize: 66,
              letterSpacing: -2,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {pages[path].share}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 2,
              color: "#f4f8ff",
              alignItems: "center",
            }}
          >
            <div
              style={{
                background: "#ef1d36",
                width: 46,
                height: 5,
                marginRight: 15,
              }}
            />{" "}
            RADIANCE TRUCKING SOLUTIONS
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
