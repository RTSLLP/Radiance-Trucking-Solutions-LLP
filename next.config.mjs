/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    // Old links in saved previews should resolve to the current artwork.
    return ["/full-logo.jpeg", "/app_logo.jpeg", "/global-mark.jpeg"].map(source => ({
      source,
      destination: "/share/home.png",
      permanent: true,
    }))
  },
  poweredByHeader: false,
}
export default nextConfig
