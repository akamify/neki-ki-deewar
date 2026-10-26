# Neki Ki Deewar — Landing Page

Hindi-first responsive landing page for the Neki Ki Deewar community clothing donation initiative.

## Source and built output

- **`src/`** — editable, unbuilt HTML/CSS/JavaScript and original NGO photographs (`src/assets/`). CSS and JS are currently inline in `src/index.html`.
- **`dist/`** — ready-to-host built output, including the same HTML and image assets.
- **`scripts/build.mjs`** — generates `dist/` by copying the static source.
- **`package.json`** — build command; no external dependencies are required.
- **`.openai/hosting.json`** — ChatGPT Sites hosting configuration that serves `dist/`.

## Build and run

Requires Node.js 18+.

```bash
npm run build
```

To preview, serve `dist/` with any static web server or open `dist/index.html` directly in a browser.

**Why src and dist look identical:** This project is plain HTML/CSS/JavaScript, not React or Next.js. There is no bundling or transpilation, so the build copies source files rather than minifying them. You can edit `src/index.html` and regenerate `dist/` with `npm run build`.

## Production integration still pending

- Donation amount selector is a UI demo. No payment is processed.
- Volunteer form is a UI demo. No data is submitted or stored.
- Verify NGO contact/legal details, policies, image permissions, and payment gateway before real fundraising.

Live preview: https://neki-ki-deewar-faizan-2026.faizansiddiqui.chatgpt.site
