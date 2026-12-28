import type { Metadata } from "next"
import { Manrope, Inter } from "next/font/google"
import "./globals.css"
import "./brand.css"
import { PreferencesProvider } from "@/components/preferences"
import { Motion } from "@/components/motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { company } from "@/lib/rts"
import { meta } from "@/lib/metadata"
const heading = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--display",
})
const body = Inter({ subsets: ["latin"], display: "swap", variable: "--body" })
export const metadata: Metadata = {
  metadataBase: new URL(company.site),
  ...meta(
    "Truck Dispatch & Back Office Support",
    "Dedicated truck dispatch, rate negotiation, billing and operations support for owner-operators and trucking fleets across the US and Canada.",
    "/",
  ),
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : { index: true, follow: true },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={heading.variable + " " + body.variable}>
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <PreferencesProvider>
          <Header />
          <main id="content">{children}</main>
          <Footer />
          <Motion />
        </PreferencesProvider>
      </body>
    </html>
  )
}
