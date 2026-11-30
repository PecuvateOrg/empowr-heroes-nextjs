# Empowr Heroes — Context (Layer 1)

Live in production since 2026-04-23.

## What This Project Does

Next.js 14 donation platform for the **Empowr Heroes Programme**. Supporters choose a monthly giving tier, pay via Stripe, and receive a welcome email via Resend. Donations are logged to a Notion database via a Netlify Function webhook.

Deployed on Netlify. GitHub repo: `PecuvateOrg/empowr-heroes-nextjs` (`main` branch, public).

---

## Routing

| Task | Read first |
|---|---|
| UI, pages, or components | `src/CONTEXT.md` |
| Donation flow or webhook logic | `src/CONTEXT.md` → `src/core/donation-handler.js` |
| Email copy or design | `src/CONTEXT.md` → `src/core/email-template.js` |
| Tier or pricing changes | `src/lib/tiers.ts` |
| Links or contact details | `src/lib/links.ts` |
| Planning a new feature | `planning/CONTEXT.md` |
| Understanding how the system works | `docs/CONTEXT.md` |
| Deploy, infrastructure, or key rotation | `ops/CONTEXT.md` → relevant runbook |

---

## Before Starting Work

1. Read `../workspace-docs/empowr-heroes-nextjs/DEVLOG.md` — the log lives in the private hub, not this repo
2. Route to the correct workspace using the table above
3. Run `npx tsc --noEmit` before committing to catch type errors early

## Cross-Workspace Flows

- **Stripe** — tier metadata (`tier` field) must be set manually on each Payment Link in the Stripe dashboard; webhook fires on successful payment
- **Resend** — sends from `hero@empowrcic.org` (the **apex** domain); email template in `src/core/email-template.js`. Do **not** change this to `hero.empowrcic.org` — that subdomain has no MX, SPF, DKIM or DMARC (verified 2026-08-10) and mail from it would fail outright. Authentication lives on the apex: DKIM at `resend._domainkey.empowrcic.org`, return-path `send.empowrcic.org`.
- **Notion** — donation records logged to `Empowr Heroes Donations DB`; integration name `Empowr Heroes Webhook`
- **LegalHub** — policy docs hosted at `legalhub.pecuvate.com`; links live in `src/lib/links.ts`

## File Placement Rules

- Pages → `src/app/[route]/page.tsx`
- Shared UI components → `src/components/`
- External URLs → `src/lib/links.ts`
- Tier data and Stripe URLs → `src/lib/tiers.ts`
- Project data (funding goal, impact areas) → `src/lib/projects.ts`
- Donation webhook business logic → `src/core/donation-handler.ts`
- Email template → `src/core/email-template.js`
- Netlify function (thin adapter only) → `src/netlify/functions/stripe-webhook.ts`
- Badge assets → `src/public/badges/` (SVG + PNG; emails use PNG only)

## Deployment

- Platform: Netlify
- Domain: `hero.empowrcic.org`
- Branch: main
- Base directory: src/
