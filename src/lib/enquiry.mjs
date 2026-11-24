import { createHash, randomUUID } from "node:crypto";
import { connection } from "./payment-store.mjs";
import { interests, volunteerDraft } from "./contact.mjs";
import { validateEnquiry, EnquiryError } from "./contact-validation.mjs";
import {
  buildEnquiryMail,
  createBrevoTransport,
  mailConfig,
} from "./brevo.mjs";

export function validateVolunteer(input) {
  if (!input || typeof input !== "object" || Array.isArray(input))
    throw new EnquiryError("Please complete the enquiry form.");
  if (input.website) throw new EnquiryError("Unable to submit this enquiry.");
  for (const key of ["name", "city", "interest", "email"])
    if (typeof input[key] !== "string")
      throw new EnquiryError("Please complete all required fields.");
  try {
    volunteerDraft(input);
  } catch {
    throw new EnquiryError(
      "Please enter a valid name, city and volunteer interest.",
    );
  }
  if (
    input.message !== undefined &&
    (typeof input.message !== "string" || input.message.trim().length > 1500)
  )
    throw new EnquiryError("Use a message with up to 1,500 characters.");
  const city = input.city.trim(),
    interest = input.interest;
  if (!interests.includes(interest))
    throw new EnquiryError("Choose a valid interest.");
  const fields = validateEnquiry({
    name: input.name,
    email: input.email,
    phone: input.phone,
    topic: "Volunteering",
    message: `Neki Ki Deewar volunteer enquiry\nCity / Location: ${city}\nInterest: ${interest}${input.message?.trim() ? `\n\n${input.message.trim()}` : ""}`,
  });
  return { ...fields, city, interest };
}

// Each deployment writes a trusted source; never accept a source supplied by the visitor.
export async function recordVolunteerEnquiry(input) {
  const fields = validateVolunteer(input),
    source = "neki-ki-deewar";
  let db, records, id, reference;
  try {
    ({ db } = await connection());
    records = db.collection("enquiries");
    await records.createIndex({ dedupeKey: 1 }, { unique: true });
    await records.createIndex({ source: 1, status: 1, createdAt: -1 });
    const dedupeKey = createHash("sha256")
      .update(JSON.stringify([source, fields, Math.floor(Date.now() / 600000)]))
      .digest("hex");
    reference = `ABGSS-${randomUUID()}`;
    try {
      id = (
        await records.insertOne({
          ...fields,
          phone: fields.phone || "",
          source,
          reference,
          dedupeKey,
          status: "new",
          notes: "",
          version: 1,
          notificationStatus: "pending",
          createdAt: new Date(),
          updatedAt: new Date(),
        })
      ).insertedId;
    } catch (error) {
      if (error?.code === 11000) {
        const previous = await records.findOne({ dedupeKey });
        if (previous)
          return { status: "received", reference: previous.reference };
      }
      throw error;
    }
  } catch {
    throw new EnquiryError(
      "Unable to record your enquiry. Please try later or contact ABGSS directly.",
      503,
    );
  }
  // An accepted submission stays successful even if the optional inbox notification is unavailable.
  let accepted = false;
  try {
    const settings = (
      await db.collection("siteSettings").findOne({ key: "main" })
    )?.value;
    const recipient = settings?.recipientEmail || undefined,
      config = mailConfig(recipient),
      transport = createBrevoTransport(recipient);
    try {
      const message = buildEnquiryMail(fields, reference, recipient);
      message.subject = "Neki Ki Deewar: volunteer enquiry";
      const result = await transport.sendMail(message);
      if (
        !result.accepted?.some(
          (email) =>
            String(email).toLowerCase() === config.recipient.toLowerCase(),
        ) ||
        result.rejected?.length
      )
        throw new Error("Not accepted");
      accepted = true;
      await records.updateOne(
        { _id: id },
        { $set: { notificationStatus: "sent", notifiedAt: new Date() } },
      );
    } finally {
      transport.close();
    }
  } catch (error) {
    const uncertain =
      accepted || ["ETIMEDOUT", "ESOCKET", "ECONNRESET"].includes(error?.code);
    await records
      .updateOne(
        { _id: id },
        { $set: { notificationStatus: uncertain ? "uncertain" : "failed" } },
      )
      .catch(() => {});
  }
  return { status: "received", reference };
}
