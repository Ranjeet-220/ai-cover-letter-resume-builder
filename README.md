<div align="center">

<img src="public/logo.svg" alt="CoverCraft AI Studio logo" width="96" height="96" />

# AI Cover Letter & Resume Builder

[![CI](https://github.com/Ranjeet-220/ai-cover-letter-resume-builder/actions/workflows/ci.yml/badge.svg)](https://github.com/Ranjeet-220/ai-cover-letter-resume-builder/actions/workflows/ci.yml)
[![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black?logo=vercel)](https://jobbeam.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js%2016-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS%204-06B6D4?logo=tailwindcss&logoColor=white)

**Live Demo:** [jobbeam.vercel.app](https://jobbeam.vercel.app)

An AI-powered job application toolkit that generates tailored cover letters, builds ATS-friendly resumes and CVs, and analyzes match scores against job descriptions — all in one place.

</div>

## Features

- **AI Cover Letter Generator** — Tailored cover letters generated from your resume profile and a job description
- **Resume Builder** — ATS-friendly resume builder with bullet-point enhancement
- **CV Builder** — Custom CV templates with export to PDF
- **ATS Match Analyzer** — Score your resume against a job description
- **Job URL Importer** — Import job details directly from a URL
- **Cold Email Generator** — Generate outreach emails
- **Resume Profiles** — Save and switch between multiple resume profiles
- **Auth & Billing** — Sign in with Supabase Auth, Pro plans with Stripe checkout

## Screenshots

Explore the interface:

![CoverCraft workspace](docs/screenshots/home-top.png)

![Resume builder](docs/screenshots/resume-builder.png)

```md
![Home page](docs/screenshots/home.png)
```

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4
- **AI:** Google Gemini API (primary), Anthropic Claude API (optional)
- **Database/Auth:** Supabase
- **Payments:** Stripe
- **Export:** jsPDF + html2canvas
- **Tests:** Node.js built-in test runner
- **CI:** GitHub Actions (lint, test, build)

## Getting Started

### Prerequisites

- Node.js 22+ (24 recommended) and npm — tests run `.ts` files directly via the built-in test runner, which requires Node 22.6+

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | No | Google Gemini API key ([get one here](https://aistudio.google.com/)); AI falls back to local templates when empty |
| `ANTHROPIC_API_KEY` | No | Anthropic Claude API key |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Supabase anonymous/publishable key |
| `STRIPE_SECRET_KEY` | No | Stripe secret key (Pro checkout) |
| `STRIPE_UNLIMITED_PRICE_ID` | No | Stripe price ID for the unlimited plan |
| `STRIPE_CREDITS_PRICE_ID` | No | Stripe price ID for the credit pack |
| `NEXT_PUBLIC_APP_URL` | No | Public app origin used for metadata and Stripe redirects |

> **Note:** The Stripe and Supabase integrations are optional. AI routes fall back to local templates when `GEMINI_API_KEY` is missing, so the app can run locally without any keys.

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |

## Project Structure

- `src/app` contains the Next.js pages, root layout, and API endpoints. Each endpoint is implemented in its own `route.ts`.
- `src/features` groups code by workflow. For example, `resume` contains the builder, preview, templates, and sample data, while `workspace` contains the shell and navigation.
- `src/components/ui` contains reusable UI such as toasts and error states.
- `src/lib` contains shared code such as persistence, usage tracking, and ATS scoring. Shared server request validation lives in `src/server/validation.ts`.

## API Routes

- `POST /api/generate` — Generate cover letter
- `POST /api/improve` — Improve/rewrite a letter
- `POST /api/match-score` — Analyze resume vs job description match
- `POST /api/cold-email` — Generate cold email
- `POST /api/job-import` — Import job details from URL
- `POST /api/resume/generate` — Generate resume
- `POST /api/resume/enhance-bullet` — Enhance resume bullet points
- `POST /api/stripe/checkout` — Create Stripe checkout session
- `GET /api/stripe/verify` — Verify Stripe payment

## Security

API keys are always handled server-side via environment variables and are never exposed to the client. If you self-host and expose the app publicly, add rate limiting or authentication before the API routes — clients can supply their own API keys via request bodies. See [SECURITY.md](SECURITY.md) for details on reporting vulnerabilities.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on commits, tests, and pull requests.

## License

[MIT](LICENSE) © 2026 Ranjeet Munjewar
