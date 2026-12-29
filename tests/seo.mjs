// Run against a local production build with "next start" on PORT (default 3000).
// Set VERCEL_ENV=preview for both build and test to verify indexing is disabled.
import assert from "node:assert/strict"
const { process, fetch, URL, Buffer, console } = globalThis

const base = "http://127.0.0.1:" + Number(process.env.PORT || 3000)
const domain = "https://www.radiancetrucking.com"
const preview = process.env.VERCEL_ENV === "preview"
async function read(path) {
  const response = await fetch(base + path, { redirect: "error" })
  assert.equal(response.status, 200, path)
  return response
}
const robots = await (await read("/robots.txt")).text()
assert.ok(robots.includes("Sitemap: " + domain + "/sitemap.xml"))
const sitemap = await (await read("/sitemap.xml")).text()
const urls = Array.from(
  sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
  (m) => new URL(m[1]),
)
const paths = [
  "/",
  "/about",
  "/contact",
  "/how-we-work",
  "/pricing",
  "/privacy",
  "/services",
  "/terms",
]
assert.deepEqual(urls.map((u) => u.pathname).sort(), paths)
const titles = new Set(),
  descriptions = new Set(),
  cards = new Set()
for (const url of urls) {
  const path = url.pathname
  assert.equal(url.origin, domain)
  const html = await (await read(path)).text()
  const meta = (key) =>
    html.match(
      new RegExp('<meta (?:name|property)="' + key + '" content="([^"]+)"'),
    )?.[1]
  assert.equal(
    meta("robots"),
    preview ? "noindex, nofollow" : "index, follow",
    path,
  )
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  assert.ok(title && meta("description") && meta("keywords"), path)
  assert.equal(title, meta("og:title"))
  assert.equal(meta("description"), meta("og:description"))
  assert.equal(meta("twitter:card"), "summary_large_image")
  assert.equal(meta("twitter:image"), meta("og:image"))
  titles.add(title)
  descriptions.add(meta("description"))
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  assert.equal(new URL(canonical).href, url.href)
  assert.equal(new URL(meta("og:url")).href, url.href)
  const image = new URL(meta("og:image"))
  assert.equal(image.origin, domain)
  cards.add(image.href)
  const response = await read(image.pathname)
  assert.match(response.headers.get("content-type"), /^image\/png/)
  const png = Buffer.from(await response.arrayBuffer())
  assert.equal(png.readUInt32BE(16), 1200)
  assert.equal(png.readUInt32BE(20), 630)
  const data = JSON.parse(
    html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
  )
  const graph = data["@graph"]
  assert.ok(
    graph.find((x) => x["@type"] === "Organization").areaServed.length === 2,
  )
  const page = graph.find((x) => x["@id"] === url.href + "#page")
  assert.equal(page.url, url.href)
  assert.equal(page.primaryImageOfPage, image.href)
  assert.match(image.pathname, /^\/share\/[a-z-]+\.png$/)
  if (path !== "/")
    assert.equal(
      graph
        .find((x) => x["@id"] === page.breadcrumb["@id"])
        .itemListElement.at(-1).item,
      url.href,
    )
  if (path === "/services" || path === "/pricing") {
    const entries = page.mainEntity.itemListElement
    assert.equal(entries.length, path === "/services" ? 7 : 2)
    for (const { item } of entries) {
      const anchor = new URL(item.url).hash.slice(1)
      assert.ok(anchor && html.includes('id="' + anchor + '"'), item.url)
    }
  }
}
for (const old of ["/full-logo.jpeg", "/app_logo.jpeg", "/global-mark.jpeg"]) {
  const redirect = await fetch(base + old, { redirect: "manual" })
  assert.equal(redirect.status, 308)
  assert.equal(new URL(redirect.headers.get("location"), base).pathname, "/share/home.png")
}
for (const set of [titles, descriptions, cards])
  assert.equal(set.size, paths.length)
const contact = await (await read("/contact?plan=dispatch&currency=CAD")).text()
assert.ok(contact.includes('rel="canonical" href="' + domain + '/contact"'))
console.log(
  "Verified all 8 public pages, sitemap, robots, canonical URLs, structured data and sharing cards.",
  preview ? "Preview build" : "Production build",
)
