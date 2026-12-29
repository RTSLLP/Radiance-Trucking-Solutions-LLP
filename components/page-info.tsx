import { pages, pageUrl, shareImage, type PublicPath } from "@/lib/metadata"
import { company, plans, serviceList } from "@/lib/rts"

const home = pageUrl("/")
const organizationId = home + "#organization"
const websiteId = home + "#website"
const markets = ["United States", "Canada"].map((name) => ({
  "@type": "Country",
  name,
}))
const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: "Radiance Trucking Solutions",
  legalName: company.name,
  alternateName: "RTS",
  url: home,
  logo: company.site + "/assets/branding/RTS_MASTER_LOGO.png",
  description: pages["/"].description,
  email: company.email,
  telephone: company.canada,
  sameAs: [company.instagram, company.facebook],
  areaServed: markets,
  contactPoint: [company.canada, company.india].map((telephone) => ({
    "@type": "ContactPoint",
    contactType: "customer support",
    telephone,
    email: company.email,
  })),
}

// Keep coverage and contact information consistent with the visible catalogue.
// The mailing address isn't a public storefront.
export function PageInfo({ path }: { path: PublicPath }) {
  const url = pageUrl(path)
  const { name, title, description } = pages[path]
  const crumb = url + "#breadcrumb"
  const graph: object[] = [
    organization,
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: home,
      name: organization.name,
      alternateName: "RTS",
      publisher: { "@id": organizationId },
    },
  ]
  if (path !== "/")
    graph.push({
      "@type": "BreadcrumbList",
      "@id": crumb,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: home },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    })
  const services =
    path === "/services"
      ? serviceList.map((s) => ({
          name: s.title,
          description: s.lead,
          anchor: s.id,
        }))
      : path === "/pricing"
        ? plans.map((p) => ({
            name: p.name,
            description: p.summary,
            anchor: p.slug,
          }))
        : []
  const catalogue = services.length
    ? {
        "@type": "ItemList",
        name,
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            name: s.name,
            description: s.description,
            url: url + "#" + s.anchor,
            provider: { "@id": organizationId },
            areaServed: markets,
          },
        })),
      }
    : undefined
  graph.push({
    "@type":
      path === "/about"
        ? "AboutPage"
        : path === "/contact"
          ? "ContactPage"
          : "WebPage",
    "@id": url + "#page",
    url,
    primaryImageOfPage: shareImage(path),
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    breadcrumb: path === "/" ? undefined : { "@id": crumb },
    mainEntity: catalogue,
  })
  const data = { "@context": "https://schema.org", "@graph": graph }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
