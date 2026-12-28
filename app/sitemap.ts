import type { MetadataRoute } from "next"
import { publicPaths, pageUrl } from "@/lib/metadata"

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: pageUrl(path) }))
}
