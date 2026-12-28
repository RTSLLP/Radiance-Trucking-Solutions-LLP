import type { MetadataRoute } from "next"
import { company, links } from "@/lib/rts"
export default function sitemap(): MetadataRoute.Sitemap {
  return [...links.map((x) => x[1]), "/contact", "/terms", "/privacy"].map(
    (path) => ({ url: company.site + path }),
  )
}
