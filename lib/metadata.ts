import type { Metadata } from "next"
import { company } from "./rts"

export function meta(
  title: string,
  description: string,
  path: string,
): Metadata {
  const label = title + " | Radiance Trucking Solutions"
  return {
    title: label,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: label,
      description,
      type: "website",
      url: path,
      siteName: company.name,
      locale: "en_US",
      images: [
        {
          url: "/assets/branding/hero-official.png",
          alt: "Radiance Trucking Solutions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: label,
      description,
      images: ["/assets/branding/hero-official.png"],
    },
  }
}
