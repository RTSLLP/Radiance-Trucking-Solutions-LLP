import Link from "next/link"
import { Label } from "@/components/common"
export default function NotFound() {
  return (
    <div className="wrap section document">
      <Label>Error 404</Label>
      <h1>Page not found.</h1>
      <p>
        Try the <Link href="/services">service directory</Link> or{" "}
        <Link href="/">return home</Link>.
      </p>
    </div>
  )
}
