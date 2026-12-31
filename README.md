<p align="center">
  <img src="screenshots/hero-banner.svg" alt="Portfolio v3 Snapshot" width="100%" />
</p>

# Suchandra Etti — Portfolio (`Dummy.website`)

The fullest, most recent version among the three Lovable portfolio snapshots in this account (`Dummy.SuchandraEtti` → `Dummy.Portfolio` → **`Dummy.website`**), featuring project case studies, real certificate PDF previews, resume viewing, optional ambient section audio, and optional Supabase Edge Function integrations.

**Type:** App (React / TypeScript / Vite / shadcn/ui)

![Dummy.website desktop home screen at 1440px](screenshots/after-home-1440.png)

<details>
<summary>More screenshots (Projects, Contact fallback toast, and mobile)</summary>

| Projects (1440px) | Contact no-backend fallback (1440px) | Mobile (375px) |
| --- | --- | --- |
| ![Projects](screenshots/after-projects-1440.png) | ![Contact](screenshots/after-contact-1440.png) | ![Mobile](screenshots/after-mobile-375.png) |

</details>

## Why this repository was chosen over the other two

| Repo | Snapshot Date | `src/` Files | `public/` Files | Tests | Selected |
| --- | --- | ---: | ---: | --- | --- |
| `Dummy.SuchandraEtti` | Mar 2025 | 91 | 4 | None | Earlier version |
| `Dummy.Portfolio` | Jul–Sep 2025 | 99 | 8 (placeholders) | None | Earlier version |
| **`Dummy.website`** | **Jun 2026** | **161** | **43 (real assets)** | **Vitest (6 tests)** | **Upgraded** |

## Features

- **Multi-page portfolio**: Home, About, Projects (with category filters and detail pages), Skills, Experience, Certificates (14 real PDFs rendered via `pdf.js` `<canvas>` previews + full viewer route), and Contact.
- **Graceful offline / no-`.env` preview**: Renders every page cleanly even with no `.env` file configured — the chat widget and contact form explain that backend functions/EmailJS require `.env` configuration instead of crashing with a blank screen.
- **Ambient section audio**: Optional per-section MP3 audio controlled from the navbar speaker toggle.
- **Light & dark themes**: Responsive across `375px` and `1440px` with zero horizontal overflow.
- **Optional backend integrations**: Supabase Edge Functions (`chat`, `jd-match`, `tts-cartesia`, `project-summary`, `send-contact-gmail`, `log-contact-to-sheets`) and EmailJS contact delivery via `.env`.

## Tech used

- React 18, TypeScript 5.5, Vite 5, Tailwind CSS, shadcn/ui, Framer Motion
- `pdfjs-dist` for inline certificate PDF previews
- `@splinetool/react-spline` (3D contact scene), `emailjs-com`, `@supabase/supabase-js` (optional)
- Vitest + Testing Library, ESLint 9

## Project structure

```text
index.html                  HTML shell, SEO/OG metadata, JSON-LD Person schema
.env.example                Required environment variable names for optional Supabase/EmailJS features
.gitignore                  Excludes node_modules, dist, .env, .env.* (tracks .env.example)
src/
  App.tsx                   Client-side routes across Home, About, Projects, Skills, Experience, Certificates, Contact
  integrations/supabase/    Supabase client with safe no-.env fallback (`isSupabaseConfigured`)
  services/                 Chat, JD-match, and metadata services with offline guards
  components/               Layout (Navbar, Footer), UI primitives, chatbot, SEO, Spline scene
  pages/                    Route pages including CertificateFullViewer and Contact
  data/                     Portfolio data and Vitest unit tests
public/assets/              Profile photos, certificate PDFs, resume PDF, ambient audio
supabase/                   Edge Function sources and SQL migrations
scripts/generate-sitemap.ts Sitemap generator executed before dev/build
screenshots/                Verified screenshots at 1440px and 375px
```

## How to run it

Prerequisites: Node.js 18+ and npm.

```bash
git clone https://github.com/SnvvSuchandraEtti/Dummy.website.git
cd Dummy.website
npm install
npm run dev
```

*(Optional)* To enable Supabase Edge Functions or EmailJS contact delivery:

```bash
cp .env.example .env
# Fill in your own Supabase / EmailJS values in .env (never commit .env)
```

Verify tests, lint, and production build:

```bash
npm test
npm run lint
npm run build
npm run preview
```

## What was improved

| Area | Original (`original-before-upgrade`) | Upgraded |
| --- | --- | --- |
| Secret hygiene | `.env` was committed to Git and `.gitignore` had a typo (`. e n v`) | Untracked `.env`, fixed `.gitignore`, added `.env.example` (no history rewritten) |
| Fresh-clone stability | Missing `.env` caused `createClient(undefined, undefined)` to crash at startup | Added `isSupabaseConfigured` guard plus clean fallback messages in chat, JD Match, and Contact |
| Privacy | Personal phone number appeared in `Footer.tsx` and `Contact.tsx` | Removed phone number from active files (email retained) |
| Lint | `npm run lint` failed with 2 `@typescript-eslint/no-explicit-any` errors in `Navbar.tsx` | Replaced `as any` with `as React.CSSProperties`; **0 lint errors, 6/6 tests pass** |
| Documentation | `README.md` was literally `"Hello!"` | Full README with comparison table, `.env.example` guide, and screenshots |

The pre-upgrade state remains preserved at Git tag `original-before-upgrade`.

## Known limitations

- **Git history notice:** `.env` was previously committed in earlier commits (`4b00492`, `c2b2c03`). History was intentionally not rewritten; untrack removes it from `HEAD` going forward, and you can rotate keys if desired.
- Profile photos (`public/assets/images/profile/*.png`) are large (`1.7`–`2.4 MB` each) and can be compressed to WebP later for faster first paint.
- Live AI chat, JD Match, TTS voice playback, and form submission require configuring the optional Supabase Edge Functions / EmailJS credentials from `.env.example`.
- The production build emits Vite's standard chunk-size warning due to `react-spline` and `pdf.worker.min`.
