const MAILTRAP_SEND_URL = "https://send.api.mailtrap.io/api/send"
const DEFAULT_INBOX = "contactus@radiancetrucking.com"
const fail = (error: string, status: number) =>
  Response.json({ error }, { status })
const singleLine = (s: string) => !/[\r\n]/.test(s) && !s.includes("\0")

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length")) > 32768)
    return fail("Enquiry too long.", 413)
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return fail("Invalid enquiry.", 400)
  }

  if (body.website) return fail("Invalid enquiry.", 400)
  const read = (key: string): string =>
    typeof body[key] === "string" ? body[key].trim() : ""
  const name = read("fullName")
  const company = read("companyName")
  const email = read("emailAddress")
  const phone = read("phoneNumber")
  const message = read("message")
  // The existing homepage sends its equipment and lane information under truckCount.
  const details = read("details") || read("truckCount")

  if (details === "Website enquiry" && !message)
    return fail("Enter a message.", 400)
  if (
    !name ||
    name.length > 120 ||
    company.length > 200 ||
    details.length > 700 ||
    message.length > 5000 ||
    ![name, company, email, phone, details].every(singleLine)
  ) {
    return fail("Check your name and enquiry details.", 400)
  }
  if (!email && !phone)
    return fail("Provide a phone number or email address.", 400)
  if (
    email &&
    (email.length > 254 ||
      !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email))
  ) {
    return fail("Enter a valid email address.", 400)
  }
  const digits = phone.replace(/\D/g, "")
  if (
    phone &&
    (phone.length > 35 ||
      !/^\+?[\d(). -]+$/.test(phone) ||
      digits.length < 7 ||
      digits.length > 15)
  ) {
    return fail("Enter a valid phone number, including the area code.", 400)
  }

  const apiToken = process.env.MAILTRAP_API_TOKEN
  const unavailable =
    "We could not confirm sending. Please call or email the RTS operations desk."
  if (!apiToken) return fail(unavailable, 503)

  const text = [
    email
      ? "New enquiry from the RTS website"
      : "Callback requested. Please phone this carrier.",
    "Name: " + name,
    "Company: " + (company || "Not provided"),
    "Phone: " + (phone || "Not provided"),
    "Email: " + (email || "Not provided"),
    "Enquiry details: " + (details || "Not provided"),
    "",
    message || "No additional message.",
  ].join("\n")

  try {
    const response = await fetch(MAILTRAP_SEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Api-Token": apiToken },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: {
          email: process.env.EMAIL_FROM || DEFAULT_INBOX,
          name: "RTS Dispatch Inquiry",
        },
        to: [{ email: process.env.EMAIL_TO || DEFAULT_INBOX }],
        subject: (email ? "RTS enquiry - " : "RTS callback - ") + name,
        text,
        ...(email ? { reply_to: { email, name } } : {}),
      }),
    })
    if (!response.ok || (await response.json())?.success !== true) {
      return fail(unavailable, 502)
    }
    return Response.json({ success: true })
  } catch {
    return fail(unavailable, 502)
  }
}
