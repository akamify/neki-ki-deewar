import { createHmac, randomUUID } from "node:crypto";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const nodemailer = require("nodemailer");
import {
  EnquiryError,
  isEmail,
  validateEnquiry,
} from "./contact-validation.mjs";

const submissions = new Map();
export function mailConfig(recipientOverride) {
  const sender = process.env.BREVO_SENDER_EMAIL?.trim();
  const recipient =
    recipientOverride || process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const login = process.env.BREVO_SMTP_LOGIN?.trim();
  const secret = process.env.BREVO_SMTP_KEY;
  if (!isEmail(sender) || !isEmail(recipient) || !login || !secret)
    throw new EnquiryError(
      "Email enquiries are temporarily unavailable. Please contact us directly.",
      503,
    );
  return {
    sender,
    recipient,
    login,
    secret,
    name: process.env.BREVO_SENDER_NAME || "ABGSS Website",
  };
}
export function createBrevoTransport(recipientOverride) {
  const config = mailConfig(recipientOverride);
  return nodemailer.createTransport({
    host: "smtp-relay.brevo.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: { user: config.login, pass: config.secret },
    tls: { minVersion: "TLSv1.2" },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    disableFileAccess: true,
    disableUrlAccess: true,
    logger: false,
    debug: false,
  });
}
function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
}
export function buildEnquiryMail(input, reference, recipientOverride) {
  const fields = validateEnquiry(input);
  const config = mailConfig(recipientOverride);
  return {
    from: { name: config.name, address: config.sender },
    to: [{ name: "ABGSS enquiries", address: config.recipient }],
    replyTo: { name: fields.name, address: fields.email },
    subject: `ABGSS website enquiry: ${fields.topic}`,
    text: `New website enquiry\n\nName: ${fields.name}\nEmail: ${fields.email}\nTopic: ${fields.topic}\nPhone: ${fields.phone || "Not provided"}\nReference: ${reference}\n\n${fields.message}\n\nReply to this email to contact the enquirer.`,
    html: `<h2>New ABGSS website enquiry</h2><p><strong>Name:</strong> ${escapeHtml(fields.name)}<br><strong>Email:</strong> ${escapeHtml(fields.email)}<br><strong>Topic:</strong> ${escapeHtml(fields.topic)}<br><strong>Reference:</strong> ${escapeHtml(reference)}</p><div style="white-space:pre-wrap">${escapeHtml(fields.message)}</div><p>Reply to this email to contact the enquirer.</p>`,
    disableFileAccess: true,
    disableUrlAccess: true,
  };
}
async function deliver(message) {
  const transport = createBrevoTransport(message.to?.[0]?.address);
  try {
    return await transport.sendMail(message);
  } finally {
    transport.close();
  }
}

export async function sendEnquiry(
  input,
  sendMail = deliver,
  recipientOverride,
) {
  const fields = validateEnquiry(input);
  const config = mailConfig(recipientOverride);
  const now = Date.now();
  for (const [key, entry] of submissions)
    if (entry.expires <= now) submissions.delete(key);
  const key = createHmac("sha256", config.secret)
    .update(JSON.stringify([config.recipient, fields]))
    .digest("hex");
  const previous = submissions.get(key);
  if (previous) return previous.result;
  if (submissions.size >= 1000)
    throw new EnquiryError(
      "Enquiries are temporarily busy. Please try again later.",
      503,
    );
  const reference = `ABGSS-${randomUUID()}`;
  const result = (async () => {
    try {
      const info = await sendMail(
        buildEnquiryMail(fields, reference, recipientOverride),
      );
      if (
        !info.accepted?.some(
          (address) =>
            String(address).toLowerCase() === config.recipient.toLowerCase(),
        ) ||
        info.rejected?.length
      ) {
        throw new EnquiryError(
          "The email service did not accept your enquiry. Please contact us directly.",
          502,
        );
      }
      return { status: "sent", reference };
    } catch (error) {
      if (error instanceof EnquiryError) throw error;
      // Do not return SMTP responses, credentials or enquiry contents to clients/logs.
      if (error?.code === "ETIMEDOUT" || error?.code === "ESOCKET") {
        throw new EnquiryError(
          "We could not confirm delivery. Please contact us directly before submitting again.",
          504,
        );
      }
      throw new EnquiryError(
        "Your enquiry could not be sent. Please try later or contact us directly.",
        502,
      );
    }
  })();
  // Coalesce double submissions. Keep uncertain failures too, to avoid an
  // automatic duplicate send after the SMTP connection drops.
  submissions.set(key, { expires: now + 10 * 60_000, result });
  return result;
}
