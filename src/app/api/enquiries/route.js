import {
  readPaymentRequest,
  paymentResponse,
} from "../../../lib/payment-request.mjs";
import { PaymentError } from "../../../lib/razorpay.mjs";
import { EnquiryError } from "../../../lib/contact-validation.mjs";
import { recordVolunteerEnquiry } from "../../../lib/enquiry.mjs";
export const runtime = "nodejs";
export async function POST(request) {
  try {
    const input = await readPaymentRequest(request, "enquiry");
    return paymentResponse(await recordVolunteerEnquiry(input));
  } catch (error) {
    const expected =
      error instanceof EnquiryError || error instanceof PaymentError;
    return paymentResponse(
      {
        error: expected
          ? error.message
          : "Unable to submit your enquiry. Please contact ABGSS directly.",
      },
      expected ? error.status : 503,
    );
  }
}
