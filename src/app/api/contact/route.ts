import { contactError, enquiryAddress, validateEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";
const fail = (status: number) =>
  Response.json(
    { success: false, error: contactError },
    { status, headers: { "Cache-Control": "no-store" } },
  );
const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );

export async function POST(request: Request) {
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  )
    return fail(415);
  // Bound the body before parsing, including requests without Content-Length.
  const reader = request.body?.getReader();
  if (!reader) return fail(400);
  const chunks: Uint8Array[] = [];
  let length = 0;
  let input: unknown;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 32768) {
        await reader.cancel();
        return fail(413);
      }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return fail(400);
  }
  if (!input || typeof input !== "object" || Array.isArray(input))
    return fail(400);
  const honeypot = (input as Record<string, unknown>).website;
  if (
    honeypot !== undefined &&
    (typeof honeypot !== "string" || honeypot.trim())
  )
    return fail(400);
  const result = validateEnquiry(input);
  if (!result.valid) return fail(400);

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || enquiryAddress;
  if (!apiKey || !from) return fail(503);
  const { name, company, email, projectType, message } = result.enquiry;
  const fields = [
    ["Name", name],
    ["Company", company || "Not provided"],
    ["Work email", email],
    ["Project type", projectType],
    ["Message", message],
  ];
  const subject = "New DaraSoft project enquiry";
  const text = [
    subject,
    "",
    ...fields.map(([label, value]) => `${label}:\n${value}\n`),
  ].join("\n");
  const html = `<h1>${subject}</h1>${fields.map(([label, value]) => `<p><strong>${label}:</strong><br>${escapeHtml(value).replace(/\r?\n/g, "<br>")}</p>`).join("")}`;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        html,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return fail(502);
    const receipt = await response.json();
    if (typeof receipt.id !== "string" || !receipt.id) return fail(502);
    return Response.json(
      { success: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return fail(502);
  }
}
