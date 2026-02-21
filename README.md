# NEET 2027 Live Countdown (Next.js 14)

Production-ready Next.js 14 App Router project that shows a live countdown to NEET 2027 with automatic server-side exam-date fetching from trusted education portals and fallback safety.

## Features
- Live countdown: years, months, days, and total seconds (updates every second).
- Server-side date extraction from multiple public sources.
- Automatic cache revalidation (ISR-style via `fetch(..., { next: { revalidate } })`).
- Fallback date via environment variable if scraping fails.
- TailwindCSS modern responsive UI.
- SEO metadata, loading state, and global error boundary.
- Vercel-ready without extra setup.

## 3-Step Vercel Deployment
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel and set optional env vars from `.env.example`.
3. Click **Deploy** (build command: `npm run build`, output: default Next.js).

## Local Run
```bash
npm install
npm run build
npm run dev
```

## Environment Variables
Copy `.env.example` to `.env.local` if needed.
- `NEET_FALLBACK_EXAM_DATE`: ISO date used when online extraction fails.
- `NEXT_PUBLIC_SITE_URL`: Canonical URL for metadata.
