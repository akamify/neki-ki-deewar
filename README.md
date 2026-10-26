# Neki Ki Deewar — ABGSS Landing Page

A responsive Hindi-first fundraising campaign landing page for **Neki Ki Deewar**, an initiative of **Akhil Bhartiya Gramodyog Seva Sansthan (ABGSS)**, Bahraich, Uttar Pradesh.

## Project structure

- `src/` — editable static HTML, CSS, JavaScript and campaign assets
- `dist/` — matching deployable build output
- `scripts/build.mjs` — copies `src/` into `dist/`
- `.openai/hosting.json` — ChatGPT Sites deployment configuration
- `docs/public-ngo-profile.md` — public-facing information drawn from supplied NGO documents

## Build

Node.js 18+:

```bash
npm run build
```

The project has no bundling or transpilation; `src/` and `dist/` are intentionally the same after build.

## Assets and publication notes

- Official ABGSS logo supplied by the organizer.
- Original organizer activity photos and AI-assisted illustrative composites are distinct; the site labels illustrative images accordingly.
- Sensitive documents such as Aadhaar, tax returns, registration scans and other personal records are **not included** in this repository.
- Donation CTA and volunteer form are UI demos; connect verified payment, support and privacy workflows before fundraising.

Live preview: https://neki-ki-deewar-faizan-2026.faizansiddiqui.chatgpt.site
