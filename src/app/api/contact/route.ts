import nodemailer from "nodemailer";
import { contactError, enquiryAddress, validateEnquiry } from "@/lib/enquiry";
import { readSource, sourceName } from "@/lib/source";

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

  // Sent through our own mailbox, so replies and copies stay in one place.
  const user = process.env.SMTP_USER?.trim() || enquiryAddress;
  const password = process.env.SMTP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL?.trim() || enquiryAddress;
  if (!password) return fail(503);
  const { name, company, email, projectType, message } = result.enquiry;
  const { sursa, clip } = input as Record<string, unknown>;
  const fields = [
    ["Name", name],
    ["Company", company || "Not provided"],
    ["Email", email],
    ["Project type", projectType],
    ["Message", message],
    ["Source", sourceName(readSource(sursa, clip))],
  ];
  const subject = "New Darasoft project enquiry";
  const text = [
    subject,
    "",
    ...fields.map(([label, value]) => `${label}:\n${value}\n`),
  ].join("\n");
  const html = `<h1>${subject}</h1>${fields.map(([label, value]) => `<p><strong>${label}:</strong><br>${escapeHtml(value).replace(/\r?\n/g, "<br>")}</p>`).join("")}`;
  try {
    const receipt = await nodemailer
      .createTransport({
        host: process.env.SMTP_HOST?.trim() || "smtp.hostinger.com",
        port: Number(process.env.SMTP_PORT) || 465,
        secure: true,
        auth: { user, pass: password },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
      })
      .sendMail({
        from: { name: "Darasoft Website", address: user },
        to,
        replyTo: { name, address: email },
        subject,
        html,
        text,
      });
    if (!receipt.accepted.length) return fail(502);
    return Response.json(
      { success: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    // The code alone (EAUTH, ETIMEDOUT…) says what broke, without the message.
    console.error(
      "Contact form email failed:",
      (error as { code?: string }).code ?? "unknown",
    );
    return fail(502);
  }
}
