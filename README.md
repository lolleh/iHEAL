# iHEAL

iHEAL is a women's health, safety, rights and empowerment platform for Sierra Leone. It provides trusted, reviewable health information, a searchable support-service directory, private cycle and symptom tracking, referrals, provider messaging, and a secure admin portal for maintaining content and providers.

Repository description: **iHEAL — a responsive Sierra Leone women's health, safety, rights and empowerment platform with public mobile/web experiences and an admin portal.**

## Features

- Mobile-first public app with Care & Wellness, Rights & Legal, Feel Better, Choices & Planning, Safe Support and Find Support modules.
- Reviewed care topics including Menstrual Health, Reproductive Health, Family Planning, Uterine Health and Maternal Health.
- Cycle Tracker with period logs, fertility insights, pregnancy and perimenopause modes, and private symptom/mood tracking stored on device.
- Find Support directory with district/community search, live geolocation fallback, distance sorting, online presence, chat and referral requests.
- Optional account signup and security-question login for public and admin portals.
- Admin portal with dashboard, content management, provider management, referrals management, analytics and settings.
- Responsive web experience at `/web` and admin portal at `/admin`.

## Tech stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- lucide-react
- Playwright for browser regression checks

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3200`.

Production build:

```bash
npm run build
npm start
```

Type checking:

```bash
npm run typecheck
```

## Cloudflare deployment

This branch adds an OpenNext Cloudflare deployment without changing the `main` version.

```bash
npm install
npm run build:cloudflare
npm run preview:cloudflare
npm run deploy:cloudflare
```

`wrangler.jsonc` contains the Workers configuration. The adapter output is generated in `.open-next/` and is ignored by Git. The original Next.js scripts (`dev`, `build`, `start`, `typecheck`) are unchanged.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Entry screen |
| `/home` | Mobile app home |
| `/web` | Desktop web experience |
| `/login` | Public login and optional signup |
| `/care` | Care & Wellness topics |
| `/care/[topic]` | Care topic detail |
| `/article/[slug]` | Reviewed article |
| `/cycle` | Cycle and symptom tracker |
| `/find-support` | Service directory and map |
| `/referral/new` | Referral request form |
| `/admin/login` | Admin login |
| `/admin` | Admin dashboard |
| `/admin/content` | Content management |
| `/admin/providers` | Provider management |
| `/admin/referrals` | Referral management |
| `/admin/analytics` | Content, symptom/mood and usage analysis |
| `/admin/settings` | App settings |

## Demo accounts

| Portal | Username | Password | Security answer |
| --- | --- | --- | --- |
| Public | `fatmata` | `Fatmata@2026` | `mercy` |
| Admin | `admin` | `Admin@2026` | `kabala` |

The public and admin portals both require a security answer at every login. Accounts are optional; people can browse without signing in.

## Data and privacy notes

- Articles, providers and referrals are seeded from `src/lib/data.ts` so the app runs without external services.
- Accounts, messages, referrals and admin-created content/providers are stored in browser `localStorage`.
- Sensitive cycle, symptom and temperature data is stored only on the device that entered it and is not sent to administrators.
- Admin-created content and providers are available in the admin preview/directory on the same browser.
- Authentication in this build is a local demo implementation, not a production identity provider.

## Security setup

- Supabase migrations in `supabase/migrations/` create the tables, enable RLS on every public table, add owner/admin/provider policies, and deny public Storage access.
- Apply them with `supabase db push` or the Supabase SQL editor. `20261127000200_assert_security.sql` fails if any public table has RLS disabled or if a public bucket or anon/authenticated storage policy exists.
- Supabase Storage is disabled in `supabase/config.toml`. Disable it in the hosted project too, and do not create public buckets. Static assets under `public/` are read-only and are not user uploads.
- `.env`, `.env.*`, `.dev.vars` and `.dev.vars.*` are ignored. Copy `.env.example` or `.dev.vars.example` locally and never commit real keys.
- Admin routes are not linked from the public app, are excluded from search indexing, and require the admin role at `/admin/login`.
- The current UI still uses browser storage; the Supabase policy layer is ready for the backend migration.

## Admin content and providers

Administrators can add, view and edit content and providers from the admin portal:

- Content: `/admin/content`, `/admin/content/new`, `/admin/content/view?id=...`, `/admin/content/edit?id=...`
- Providers: `/admin/providers`, `/admin/providers/new`, `/admin/providers/view?id=...`, `/admin/providers/edit?id=...`

These screens persist changes in browser storage and are designed for the seeded/demo backend.

## Verification

The app has been verified with:

- `npm run typecheck`
- `npm run build`
- `npm run build:cloudflare`
- Playwright browser checks covering login, signup, admin portal, responsive layouts, content actions, provider actions, support directory, chat, referrals and the web experience.
