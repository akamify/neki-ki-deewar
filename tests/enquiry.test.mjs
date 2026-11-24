import test from "node:test";
import assert from "node:assert/strict";
import { validateVolunteer } from "../src/lib/enquiry.mjs";
import { readPaymentRequest } from "../src/lib/payment-request.mjs";
const input = {
  name: "Volunteer User",
  city: "Bahraich",
  interest: "Sorting & Packing",
  email: "volunteer@example.test",
  phone: "+91 99999 99999",
  message: "I would like to help this weekend.",
};
test("volunteer enquiries preserve city, interest and contact details for the shared inbox", () => {
  const result = validateVolunteer(input);
  assert.equal(result.topic, "Volunteering");
  assert.equal(result.city, input.city);
  assert.equal(result.phone, input.phone);
  assert.ok(result.message.includes(input.interest));
  assert.ok(result.message.includes(input.city));
});
test("invalid volunteer submissions are rejected before any database connection", () => {
  for (const invalid of [
    null,
    [],
    { ...input, email: "bad" },
    { ...input, city: "x\ny" },
    { ...input, phone: "invalid" },
    { ...input, interest: "unknown" },
    { ...input, website: "spam" },
    { ...input, message: "x".repeat(1501) },
  ])
    assert.throws(() => validateVolunteer(invalid));
});
test("enquiry request guard limits submissions separately from payment requests", async () => {
  const request = () =>
    new Request("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: {
        Origin: "http://localhost:3000",
        "content-type": "application/json",
        "x-forwarded-for": "isolated-enquiry-rate",
      },
      body: "{}",
    });
  const originalOrigin = process.env.APP_ORIGIN;
  try {
    delete process.env.APP_ORIGIN;
    for (let i = 0; i < 5; i++) await readPaymentRequest(request(), "enquiry");
    await assert.rejects(
      readPaymentRequest(request(), "enquiry"),
      (error) => error.status === 429,
    );
  } finally {
    if (originalOrigin === undefined) delete process.env.APP_ORIGIN;
    else process.env.APP_ORIGIN = originalOrigin;
  }
});
