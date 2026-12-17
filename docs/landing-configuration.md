# Landing hosting, credentials and enquiries

## Confirmed domain mapping

The project names and chosen hosting subdomains differ. Use this mapping exactly:

| Project folder / content | Public origin | Admin source |
| --- | --- | --- |
| `neki-ki-deewar` | `https://bhukhon-ko-bhojan.abgss.org` | Neki Ki Deewar |
| `shiksha-na-ruke` | `https://neki-ki-deewar.abgss.org` | Shiksha Na Ruke |
| `ngofoundation` | `https://abgss.org` | Main Website |

Both `APP_ORIGIN` and `NEXT_PUBLIC_SITE_URL` must match the public origin of the respective deployment. Do not set them to the main domain for the landing deployments. URLs must include HTTPS with no path/trailing slash. Hostname choice does not rename campaign content or change its payment source/collections.

## Required settings

| Setting | Neki project | Shiksha project |
| --- | --- | --- |
| `MONGODB_URI`, `MONGODB_DB` | Required, same database as main | Required, same database as main |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Required, same merchant/key pair as main | Required, same merchant/key pair as main |
| `APP_ORIGIN`, `NEXT_PUBLIC_SITE_URL` | `https://bhukhon-ko-bhojan.abgss.org` | `https://neki-ki-deewar.abgss.org` |
| `BREVO_SMTP_LOGIN`, `BREVO_SMTP_KEY`, `BREVO_SENDER_EMAIL` | Required for NGO enquiry-notification emails | Not used; there is no submitted enquiry form |
| `BREVO_SENDER_NAME` | Optional sender name | Not used |
| `CONTACT_RECIPIENT_EMAIL` | Fallback NGO inbox; admin Contact Details recipient overrides it | Not used |
| `ADMIN_SETUP_*` | Not needed | Not needed |
| `BREVO_API_KEY` | Not used; SMTP is used | Not used |
| SMTP host/port | Fixed to smtp-relay.brevo.com:587, STARTTLS | Not used |
| Cloudinary / webhook / notification cron secrets | Configure on main app | Configure on main app |

The private local `.env` files hold credentials. Committed `.env.example` files contain only variable names, public origins and non-secret defaults. Missing local payment settings are filled from the already configured main merchant; missing Neki SMTP settings are filled from the main Brevo configuration. Existing nonempty values are preserved. Hosting secrets must still be configured separately.

MongoDB must allow the hosting servers' outbound IPs and use a replica set such as Atlas. The main admin must be initialized to provide receipt issuer settings. Presence of credentials alone does not prove Atlas connectivity, merchant activation or email deliverability.

## Neki enquiry form

The volunteer form is now a submitted enquiry, rather than only a WhatsApp draft:

1. Enter name, email, city/location, interest, optional phone and message.
2. Click **Send enquiry**.
3. The server validates input, origin, honeypot, request size and enquiry rate limit.
4. It saves to the shared MongoDB `enquiries` collection with trusted source `neki-ki-deewar`.
5. It attempts the existing Brevo notification to the NGO inbox. Submission stays received if notification fails because the saved record is available to the team.
6. The visitor sees a reference and optional **Continue on WhatsApp** follow-up. A WhatsApp link click is not required to record the enquiry.

Manage it at main `/admin/enquiries`, select **Neki Ki Deewar**, and use status, internal notes and filtered CSV export. City and interest appear in the submitted message and stored fields. Duplicate identical submissions within a ten-minute bucket reuse the same reference and do not send a second notification.

The Shiksha project still offers donation checkout and direct contact links, not a submitted enquiry form. Its Contact link opens the NGO email address. No separate enquiry form or staff admin is created there.

## Payments and donor receipt emails

Payment orders/attempts/receipts are saved to each source's collections in the shared database. Landings queue donor receipt emails; the main app supplies the template, founder message and Brevo sender. Keep the main worker or authenticated scheduler running.

The central Razorpay webhook remains:

```text
https://abgss.org/api/donations/webhook
```

Set its matching `RAZORPAY_WEBHOOK_SECRET` in the main hosting environment and subscribe to payment.authorized, payment.captured, payment.failed, order.paid and refund.processed. This secret cannot be inferred from a Razorpay API key. Configure the webhook in the merchant dashboard; merely adding credentials to `.env` does not register it.

## Run and deploy

In each project:

```powershell
npm install
npm test
npm run check:env
npm run build
npm run check
npm start
```

For local editing use `npm run dev`. Matching localhost development requests work even while production origins are present in `.env`. A production local preview with `npm start` needs an explicit localhost `APP_ORIGIN` passed to that process; production origin checks are strict.

Deploy the correct project to each configured subdomain, point DNS to the hosting provider, enable HTTPS, add provider-required domain permissions and restart/redeploy after changing environment values. The code changes do not publish a deployment or create DNS records.

Before launch, submit a staging volunteer enquiry and verify the admin source/inbox, test checkout with matching sandbox credentials, test central webhook recovery and test a receipt email with an authorised sender. Automated verification uses temporary data and mock providers; no real donor is charged or notified.

`npm run check:env` prints only required variable names and present/missing/format results. It never prints secret values and makes no provider requests. It validates configuration presence, not live service health.

Validation completed: 21 Neki unit tests, 14 Shiksha unit tests, both production builds/site-output checks, environment presence/format checks and 52 shared-admin integration checks passed. The enquiry browser test uses mock SMTP and a temporary database; real inbox delivery and deployed DNS/HTTPS still need the hosting configuration above.


## Donation minimum and donor data

All three applications accept custom one-time donations from INR 1 to INR 100,000. Select Other / custom amount and enter 1 for a one-rupee checkout. Server amounts are in paise: INR 1 = 100 paise; values below 100 paise are rejected. Main-site frontend input, API validation and original minimum placeholder follow this range. Donation preset buttons remain shortcuts; they do not change the minimum custom amount.

Donor email and phone come from the verified Razorpay payment's email/contact fields. Donor name is taken only from payment notes.donor_name when it exists; the current checkout integration does not guarantee that name is supplied and uses Donor as a fallback. A cardholder name is not assumed to identify the donor. Captured amount, payment ID and order ID are fetched from provider records and checked against the locally tracked order.

The receipt email is sent to the saved donor email. The template's donor_email placeholder displays that address. contact_email is the organisation's receipt issuer email from main Settings, not the donor. Missing/invalid donor email results in Email unavailable; no address is guessed. Receipt email sending still requires the reviewed template, main Brevo sender and active worker/webhook configuration.
