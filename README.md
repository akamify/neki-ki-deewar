# Neki Ki Deewar — Next.js

Hindi-first ABGSS campaign website using Next.js App Router and React. Existing branding, sections, responsive styles, photographs and illustration labels are preserved.

## Run locally

Use Node.js 20.9+ and npm.

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

```powershell
npm run build
npm run check
npm start
```

The check command validates built HTML for required sections, duplicate IDs, broken anchors, missing images and Razorpay checkout. Run `npm test` for payment security and verification tests with mocked provider responses. The old scripts/build.mjs entry point now also runs the Next.js build.

## Structure

- src/app/layout.jsx — Hindi document, SEO metadata and fonts.
- src/app/page.jsx — landing page section order; replaces the conflicted src/index.html.
- src/app/globals.css — responsive styles and accessibility.
- src/components/sections/ — Hero, About, Mission, HowItWorks and the other page sections.
- src/components/Header.jsx — interactive mobile navigation.
- src/components/DonationForm.jsx — amount selection and validation.
- src/components/VolunteerForm.jsx — submitted volunteer enquiries, shared admin inbox and optional WhatsApp follow-up.
- src/components/Brand.jsx and Footer.jsx — shared branding and footer.
- public/assets/ — logo, photographs and campaign illustrations.
- docs/ — NGO profile and payment integration plan.

Presentation sections are Server Components. Interactive navigation and forms use client-side React. Old DOM mutation scripts have been replaced by components.

## Payments and volunteers

Donations use Razorpay Standard Checkout with server-side order creation, signature verification and captured-payment checks. Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` as server environment variables; never commit real keys. See [Razorpay setup and operations](docs/payment-integration.md). Live credentials enable real payments; automated tests use mocked responses. The volunteer enquiry form saves submitted details in the shared MongoDB admin inbox and attempts a Brevo notification to the NGO. A WhatsApp follow-up link is available after successful submission.

The landing page is prerendered at build time. Next.js serves dynamic payment API routes alongside it; static export is not configured. Orders, verified payments and donation acknowledgements are saved in the same MongoDB database as the main ABGSS admin, in campaign-specific collections. View payments and export reports at `https://abgss.org/admin/payments`. See [shared payment setup](docs/shared-payments.md).

## Hosting

Use a host with Next.js server support. Production commands are npm run build and npm start. The previous static dist copy build is retired. .openai/hosting.json records the previous ChatGPT Sites deployment: its dist setting is legacy and must be adapted before reusing that hosting workflow. This migration does not update the previously published website.

## Assets

The official ABGSS logo and organizer photos are retained. AI-assisted campaign illustrations remain labelled separately from actual event photographs. Sensitive NGO documents are not included.

Hosting/domain mapping, credentials and enquiry setup: [landing configuration](docs/landing-configuration.md).
