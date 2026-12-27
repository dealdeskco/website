# dealdesk.studio

The marketing site for **Deal Desk Studio**, built with Docusaurus and deployed to GitHub Pages at
[dealdesk.studio](https://dealdesk.studio).

The product itself lives in [`dealdeskco/dealdesk`](https://github.com/dealdeskco/dealdesk) and is
served from `app.dealdesk.studio`. This repository holds only the public site: landing page,
pricing, Help, the developer docs, blog and legal pages, in English, Latin American Spanish (`es`,
under `/es`) and Spain's Spanish (`es-ES`, under `/es-ES`).

![Claude Code connected to Deal Desk drafts a proposal for Lakeside Dental, and the proposal comes out with a year-1 total of $6,300](static/img/agents/agent-session.gif)

## Running it

```bash
npm ci
npm start          # dev server on :3000
npm run build      # production build into ./build
npm run serve      # serve the built output
```

`onBrokenLinks` is set to `throw`, so a dead internal link fails the build rather than shipping.

## Conventions worth knowing

- **Two sides, one desk.** Berry is client work (`/quotes`), navy is contracts and grants (`/rfp`).
  A page picks its side with `.berry` or `.navy` from `src/css/site.module.css`, and everything on it
  takes `--accent`. The palette and type are in `src/css/custom.css`; the application has not taken
  this look yet.
- **Write for someone who does not think of themselves as a software user.** Short sentences, no
  jargon, and let the demos in `src/components/` explain. Developer detail belongs in `/developers`.
- **`/our-story` photos** go in `static/img/our-story/` and are listed in `src/data/founder.ts`.
- **Questions and answers** are all in `src/data/faq.tsx`; pricing shows three of them.
- **The bid sources and reminder days on `/rfp`** copy `bids/sources.mjs` and `reminders.mjs` in the
  application. Change them here when they change there.
- **The desk** around the page on wide screens is `static/img/desk-*.svg`, placed in `src/css/custom.css`.
- **The logo** is `static/img/logo.svg` (mark) and `dealdesk-lockup*.svg` (mark and name, outlined).
- **Pricing is duplicated** from `plans.mjs` in the application repo, which is the billing source
  of truth. Nothing enforces agreement between them — if a price changes there, change it here.
- **The developer docs (`developers/`, served at `/docs/developers`) are checked against the API.**
  `data/developer-contract.json` is a copy of the app's generated contract, and
  `scripts/check-developer-contract.mjs` runs before every build: an endpoint or MCP tool missing
  from the docs in any locale fails the build. See `data/README.md`.
- **Which AI clients work today is one field each**, in `src/data/agentClients.tsx`. The clients
  that connect by signing in with Deal Desk (OAuth) all follow `OAUTH` there: change it to
  `'available'` when OAuth ships and the home page, `/agents`, `/developers` and the docs follow.
- **Three locales.** Every page, doc and theme string has an `es` and an `es-ES` translation under
  `i18n/`. Add a string in both, or the Spanish pages show it in English.
- **Recordings and screenshots** of the product are in `static/img/agents/`, one per locale where
  they carry text (`-es`, `-es-ES`).
- **The contact form has no backend here.** It posts to `app.dealdesk.studio/api/contact`, which
  already owns the mail provider chain (SES, falling back to Resend), the branded templates and
  the rate limiting.

## Deployment

Pushing to `main` builds and publishes via `.github/workflows/deploy.yml`. `static/CNAME` pins the
custom domain; GitHub Pages needs the matching DNS records on the apex.
