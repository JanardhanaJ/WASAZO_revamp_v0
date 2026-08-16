# WASAZO Website

Professional septic, sewage, sump, STP, and swimming pool cleaning services website for WASAZO Cleaning Services LLP (Bengaluru).

## Stack

- **Frontend**: Next.js 14 (App Router), TypeScript (strict), Tailwind CSS, React Hook Form + Zod, static export (deployed to Hostinger)
- **Backend**: Spring Boot 3 (Java 21) + PostgreSQL, deployed separately (Railway/Render) — see `backend/README.md`

## Frontend development

```bash
npm install
npm run dev      # local dev server
npm run build    # static export to out/
```

Copy `.env.example` to `.env.local` and fill in values as needed. With `NEXT_PUBLIC_API_BASE_URL` unset, the inquiry form runs in mock mode (logs submissions to the console instead of calling a real API) — useful for frontend-only development before the backend is deployed.

## Project structure

- `app/` — routes (App Router)
- `components/` — UI, layout, home, services, service-areas, projects, inquiry, and SEO components
- `content/` — typed content data (company info, services, industries, location clusters, FAQ, etc.) — the single source of truth consumed by pages, the sitemap, and JSON-LD
- `lib/` — validation schemas, the inquiry API client, SEO helpers, shared constants
- `backend/` — the Spring Boot API (separate Maven project, separate deployment)

## Deployment

Frontend: `npm run build` produces a static `out/` directory — upload its contents to Hostinger via FTP/File Manager. `trailingSlash: true` is set in `next.config.js` so clean URLs resolve to `index.html` files without extra Apache rewrite rules.

Backend: see `backend/README.md`.
