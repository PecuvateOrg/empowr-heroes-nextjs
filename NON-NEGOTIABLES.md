# Empowr Heroes — Non-Negotiables

Read before any work in this repo. Also follow `../NON-NEGOTIABLES.md`.

## Rules

- **This repository is public** (`PecuvateOrg/empowr-heroes-nextjs`). Never create `DEVLOG.md` or `memory.md` here: both are gitignored, so a copy is silently never committed. Write session entries to `../workspace-docs/empowr-heroes-nextjs/` in the private Empowr CIC hub.
- Never put live identifiers, unremediated security findings or commercial state in a tracked file. Before adding anything sensitive, read `../CONTEXT.md` and `~/projects/_config/guides/public-repo-collaboration.md`.
- Never add Tailwind. Write all CSS in `src/app/globals.css` with CSS variables.
- **Never hardcode URLs** — all external links via `src/lib/links.ts`
- **Never hardcode tier data** — all tier info via `src/lib/tiers.ts`
- Never put Netlify-specific code in `src/core/`; it stays platform-agnostic.
- Never add a cookie banner unless optional cookies are added. Variant A (`cookieless_mode: 'always'`) sets no cookies and needs none.
- **Tier copy lives only in `src/lib/tiers.ts`** — `lead`/`body` (full sentence, used by `/become` + `/checkout`) and `short` (compact rows, used by `/tiers`). Both pages map over `TIER_ORDER`; never inline tier copy into a page. `src/core/` imports `tiers.ts` directly; there is no second copy to keep in sync.
- **Project copy lives only in `src/lib/projects.ts`** — same convention as tiers. `/projects` and `/projects/[project]` (the app's first dynamic route) map over `PROJECT_ORDER`. A project hands off to the existing tier/checkout flow via a `?project=` query param rather than having its own Stripe Payment Link. Before adding a project, read `ops/runbooks/add-a-project.md`.
- **`capture_pageview` must stay `'history_change'`** — `true` silently disables client-side route-change tracking and makes the entire funnel invisible. Before changing analytics config, read `_config/guides/posthog-consent.md`.
- **Security headers live in two places** — `netlify.toml` (static assets) and `src/next.config.ts` (runtime-rendered HTML). Both required; keep values identical.
- Run `npx tsc --noEmit` before committing to catch type errors early

## Naming Conventions

- Components: PascalCase (`HeroCard.tsx`)
- Pages: kebab-case route folders (`app/checkout/page.tsx`)
- CSS: custom properties only — `var(--blue)`, `var(--cream)` — never raw hex in components
- External URLs: `LINKS.x` from `src/lib/links.ts` — never hardcode
- Tier data: `TIERS.x` from `src/lib/tiers.ts` — never hardcode
