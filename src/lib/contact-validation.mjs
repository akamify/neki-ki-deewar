export const contactTopics = [
  "General enquiry",
  "Volunteering",
  "Programme partnership",
  "Supporting a cause",
  "Programme records and information",
];
export class EnquiryError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
export function isEmail(value) {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(
      value,
    )
  );
}
export function validateEnquiry(input) {
  if (!input || typeof input !== "object" || Array.isArray(input))
    throw new EnquiryError("Please complete the enquiry form.");
  if (input.website) throw new EnquiryError("Unable to submit this enquiry.");
  const fields = {};
  for (const key of ["name", "email", "topic", "message"]) {
    if (typeof input[key] !== "string")
      throw new EnquiryError("Please complete all required fields.");
    fields[key] = input[key].trim();
  }
  if (
    fields.name.length < 2 ||
    fields.name.length > 80 ||
    /[\r\n\x00-\x1f\x7f]/.test(fields.name)
  )
    throw new EnquiryError("Please enter a name between 2 and 80 characters.");
  if (!isEmail(fields.email))
    throw new EnquiryError("Please enter a valid email address.");
  if (!contactTopics.includes(fields.topic))
    throw new EnquiryError("Please choose a valid enquiry topic.");
  if (
    fields.message.length < 10 ||
    fields.message.length > 2000 ||
    /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(fields.message)
  )
    throw new EnquiryError(
      "Please enter a message between 10 and 2,000 characters.",
    );
  if (input.phone !== undefined && input.phone !== "") {
    if (
      typeof input.phone !== "string" ||
      !/^[+0-9 ()-]{7,25}$/.test(input.phone.trim())
    )
      throw new EnquiryError("Please enter a valid phone number.");
    fields.phone = input.phone.trim();
  }
  return fields;
}
