import type { MetadataRoute } from "next"
import { company } from "@/lib/rts"
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/portal/"] },
    sitemap: company.site + "/sitemap.xml",
  }
}
