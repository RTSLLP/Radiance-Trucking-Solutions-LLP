// Run from the project root using Node 22.18 or later. All provider calls are intercepted in this process.
import assert from "node:assert/strict"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"

const { process, Request, Response, console } = globalThis
const sent = []
process.env.MAILTRAP_API_TOKEN = "offline-test-only"
process.env.EMAIL_TO = "office@example.invalid"
process.env.EMAIL_FROM = "website@example.invalid"
let mode = "ok"
globalThis.fetch = async (url, init) => {
  assert.equal(url, "https://send.api.mailtrap.io/api/send")
  assert.equal(init.headers["Api-Token"], "offline-test-only")
  const mail = JSON.parse(init.body)
  sent.push(mail)
  assert.equal(mail.to[0].email, "office@example.invalid")
  assert.equal(mail.from.email, "website@example.invalid")
  if (mode === "rejected")
    return Response.json({ success: false }, { status: 401 })
  if (mode === "offline") throw new Error("Simulated network error")
  return Response.json({ success: mode === "ok" })
}

const { POST } = await import(
  pathToFileURL(resolve("app/api/contact/route.ts"))
)
const submit = (data) =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({ fullName: "Test Carrier", ...data }),
    }),
  )
const phone = { phoneNumber: "+1 212 555 0111" }
const email = { emailAddress: "carrier@example.invalid" }
assert.equal((await submit(phone)).status, 200)
assert.equal(sent[0].reply_to, undefined)
assert.ok(sent[0].text.includes(phone.phoneNumber))
assert.equal((await submit(email)).status, 200)
assert.equal(sent[1].reply_to.email, email.emailAddress)
assert.equal((await submit({ ...email, ...phone })).status, 200)
assert.ok(sent[2].text.includes(phone.phoneNumber))
assert.equal(sent[2].reply_to.email, email.emailAddress)
for (const bad of [
  {},
  { ...phone, website: "spam" },
  { ...phone, fullName: "Name\nBcc: injected" },
  { ...phone, details: "Website enquiry", message: "   " },
  { ...phone, details: "A".repeat(701) },
  { phoneNumber: "wrong" },
  { emailAddress: "wrong@" },
]) {
  assert.equal((await submit(bad)).status, 400)
}
assert.equal(
  (
    await POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        body: "bad json",
      }),
    )
  ).status,
  400,
)
assert.equal(sent.length, 3)
for (mode of ["rejected", "offline", "false"]) {
  assert.equal((await submit(phone)).status, 502)
}
delete process.env.MAILTRAP_API_TOKEN
assert.equal((await submit(email)).status, 503)
assert.equal(sent.length, 6)
console.log("Contact tests passed. No emails sent.")
