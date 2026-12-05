# AGENTS.md

Working rules and engineering constraints for AI agents contributing to this repository (`https://muhammednasen.com`).

## 1. Git, Branching, and Production Deployment

- **Production auto-deploy**: This site is live on Hostinger, and **every push to `main` automatically deploys to production**.
- **Branch-only workflow**: Always work on a dedicated feature or phase branch created from `main`.
- **Commit only — never push or merge**: Agents must **never** push to any remote, **never** merge into `main`, and **never** alter remote refs. Commit clean, well-scoped changes locally on your working branch only.
- **Review gate**: The supervisor reviews all branch commits and the site owner explicitly approves before anything reaches `main`.
- **Clean commits**: Never commit `node_modules`, `.next`, build artifacts, or unrelated `package-lock.json` churn caused by a different local npm version.

## 2. Hostinger Build Constraints (Do Not Break)

Hostinger builds and serves this Next.js app on Linux images with older glibc (`<= 2.28`), where native `@next/swc-linux-*` binaries fail with `GLIBC_2.29` errors. Preserve every part of this setup:

- **Node 20**: Keep `engines.node` (`20.x`) in `package.json`, `.nvmrc`, and `.node-version` aligned to Node 20.
- **Plain-object `next.config.js`**: `next.config.js` must remain CommonJS exporting a plain object (not a function, not TypeScript `.ts`/`.mjs`) so Hostinger does not need SWC to compile the config. Note that any hashed `*.next.config.ts` seen in Hostinger logs is generated temporarily by the host and must not be added to the repo.
- **WASM SWC build**: Keep Next.js 15.5 paired with the matching `@next/swc-wasm-nodejs` version and keep `NEXT_TEST_WASM=1` in `package.json` scripts (`dev`, `build`). Do **not** modify `package.json` scripts for Windows shell compatibility; on Windows, set the env var in PowerShell (`$env:NEXT_TEST_WASM='1'; npx next build`) when verifying locally.
- **`postinstall` cleanup**: Keep `"postinstall": "node scripts/use-swc-wasm.cjs"` intact so native `@next/swc-linux-*` packages are removed after install and Next.js always falls back to `@next/swc-wasm-nodejs`.
- **Zero extra env vars**: Leave the Hostinger build command as `npm run build` with no required environment variables.

## 3. Internationalization (Arabic, English, Turkish)

- **Supported locales**:
  - **Arabic (`ar`)**: default locale, RTL (`dir="rtl"`), served at unprefixed paths (`/`, `/products`, etc., rewritten internally to `/ar/...` by `src/middleware.ts`) as well as `/ar/...`.
  - **English (`en`)**: LTR (`dir="ltr"`), served under `/en/...`.
  - **Turkish (`tr`)**: LTR (`dir="ltr"`), served under `/tr/...`.
- **No hard-coded UI text**: Every user-facing string — page copy, buttons, navigation items, validation messages, `aria-label`s, metadata, and error/not-found copy — must live in `src/lib/i18n.ts` across all three dictionaries (`ar`, `en`, `tr`).
- **Translation quality**: Write natural, restrained, professional copy in every language that matches the original meaning and tone. Keep the product name `wa-platform` verbatim across all languages.
- **Locale-aware routing & SEO**: Use `localePath`, `currentPath`, `switchLocale`, and `localeAlternates` from `src/lib/i18n.ts` (and `isActivePath` from `src/lib/nav.ts`) so links, active navigation states, `generateStaticParams`, `hreflang` alternates, `sitemap.ts`, `robots.ts`, and `DocumentAttrs` stay consistent across `ar`, `en`, and `tr`.
- **Typography coverage**: Ensure Latin fonts include the `latin-ext` subset so Turkish characters (`ç ğ ı İ ö ş ü` / `Ç Ğ I İ Ö Ş Ü`) render cleanly alongside Arabic fonts.

## 4. Light and Dark Themes

- **Both themes required**: Every new component, page, and UI state must look intentional and maintain WCAG AA contrast in **both** light and dark modes.
- **Theme strategy**: Use the semantic CSS variables in `src/app/globals.css` (`--background`, `--foreground`, `--card`, `--surface-2`, `--primary`, `--accent-text`, `--secondary-accent`, `--status-*`, `--destructive`, `--border`, `--popover`, etc.) together with Tailwind v4's class strategy (`@custom-variant dark (&:where(.dark, .dark *));`).
- **No hard-coded colors**: Do not introduce raw hex values or one-mode Tailwind palette classes (such as `text-red-300` or fixed light/dark backgrounds) that break readability in either theme.
- **Zero-flash initialization & metadata**: Preserve the pre-paint inline `<script>` (`THEME_INIT_SCRIPT` in `src/lib/theme.ts`) inside `<head>` in `src/app/layout.tsx`, `suppressHydrationWarning` on `<html>`, `color-scheme` support, and `<meta name="theme-color">` for both modes. Never re-add a hard-coded `.dark` class in layouts or `DocumentAttrs`.

## 5. Design System (Direction B — Tech / Product)

- **Typography** (self-hosted WOFF2 fonts under `src/app/fonts/` loaded via `next/font/local` in `src/app/layout.tsx`, mapped by `html[lang]` in `src/app/globals.css`):
  - **Arabic**: headings `Alexandria`, body `IBM Plex Sans Arabic` (`arabic`, `latin`, `latin-ext`).
  - **English / Turkish**: headings `Space Grotesk`, body `Inter` (`latin`, `latin-ext`).
  - **Monospace**: `IBM Plex Mono` (`latin`, `latin-ext`) for product names, indices, and technical metadata.
- **Light tokens (`:root`)**: background `#F6FAFC` · surface/card `#FFFFFF` · surface-2 `#EAF2F6` · border `#D2E1EB` (strong `#B1CADB`) · text `#0B192C` · muted `#3E5469` · primary `#0E7490` (hover `#0B5C73`, fg `#FFFFFF`, accent text `#0C627A`, soft `#E0F3F8`, border `#99D5E6`) · secondary accent `#4F46E5` (text `#4338CA` on `#EEF0FE`, border `#C7D2FE`).
- **Dark tokens (`.dark`)**: background `#07111F` · surface/card `#0C1A2E` · surface-2 `#12243D` · border `#1C3352` (strong `#2B4C75`) · text `#EDF5FC` · muted `#94ADC7` · primary `#22D3EE` (hover `#38E0F7`, fg `#041521`, accent text `#38DCF5`, soft `#0B293B`, border `#17546F`) · secondary accent `#818CF8` (text `#A5B4FC` on `#1B2145`, border `#3730A3`).
- **Radii & surfaces**: `12px` cards, `10px` buttons and inputs, `8px` badges and icon controls, `16px` CTA panels, pill (`9999px`) status badges. Hero uses subtle engineering dot grid + dual radial glow (`.hero-surface`).
- **Token-only rule**: All new components and styles must reference semantic Tailwind tokens (`bg-background`, `bg-card`, `bg-surface-2`, `text-foreground`, `text-muted-foreground`, `text-accent-text`, `bg-primary`, `border-border`, etc.) or CSS custom properties from `src/app/globals.css` — never hard-coded hex colors.

## 6. Content Integrity Rules

- **No invented testimonials** or fabricated social proof.
- **No fake pricing** tables, placeholder tiers, or unverified packages.
- **No public signup** flows or fake SaaS backends (`wa-platform` is built/deployed per walkthrough; contact offers direct email, an optional WhatsApp link when `site.whatsapp` is set, and a contact form that submits to `POST /api/contact` via SMTP with automatic `mailto:` fallback when runtime SMTP env vars are absent). Optional runtime env vars (configured in Hostinger's environment variables panel, never committed, never required at build time): `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, optional `CONTACT_TO` (defaults to `site.email`), `GROQ_API_KEY`, and optional `ASSISTANT_MODEL` (defaults to `openai/gpt-oss-20b`). See `.env.example`.
- **Site assistant**: `GET /api/assistant` and `POST /api/assistant` power the visitor assistant using a per-locale grounded knowledge block built solely from `src/lib/i18n.ts`, `src/lib/projects.ts`, and `src/lib/site.ts`. It stays disabled whenever `GROQ_API_KEY` is unset, always discloses being automated when asked, never invents pricing/timelines/clients/metrics/availability, filters project suggestions to real slugs from `src/lib/projects.ts`, enforces per-IP and global rate limits, and never logs API keys or visitor messages.

## 7. Portfolio ("Work")

- **Data & assets**: All portfolio entries live in `src/lib/projects.ts` (typed with localized `ar`/`en`/`tr` copy and static metadata); optimized screenshots live under `public/work/<slug>/`.
- **How to add a project**:
  1. Capture light-mode screenshots (desktop `1440×900` and mobile `390×844`), convert them to WebP under `public/work/<slug>/`, and verify each file stays under `250 KB`.
  2. Add one typed entry to `projects` in `src/lib/projects.ts` (with localized title, summary, tags, client/type, problem, solution, features, non-localized `techStack`, optional `liveUrl`/`demoNote`/`year`, `images`, `featured`, and `order`). Add a new tag to `TAGS` if needed.
  3. `/[locale]/work`, `/[locale]/work/[slug]`, Home's "Selected work" grid (`featured: true`), static params, and `src/app/sitemap.ts` update automatically from `src/lib/projects.ts`.
  4. Re-run typecheck, lint, and production build before committing.
- **Image size & honesty rules**: Keep every image under `public/work/<slug>/` in WebP format and strictly `< 250 KB`. If a project has no public UI screenshot (like `wa-platform`), use a token-based CSS/SVG branded cover component (`brandedCover`) plus a clean static OG graphic — never fabricate fake screenshots.
- **Content honesty**: Describe only verifiable behavior observed on the live product or repository. Never invent clients, testimonials, metrics, prices, or launch dates (omit `year` if unknown), and clearly label public demos that use sample/fake data.

## 8. Local Verification Before Finishing

Before committing final work, verify:

1. `npx tsc --noEmit` (after `next typegen` or `next build` if `.next/types` has not been generated yet)
2. `npx eslint .`
3. Production build with WASM SWC enabled (Linux/macOS: `npm run build`; Windows PowerShell: `$env:NEXT_TEST_WASM='1'; npx next build`)
4. Do not leave any dev server running.
