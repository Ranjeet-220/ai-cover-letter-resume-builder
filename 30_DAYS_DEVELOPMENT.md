# 30-Day End-to-End Development Blueprint: CoverCraft AI Studio

A complete **30-day roadmap and engineering log** covering everything from **GitHub repository setup** to **full-stack Next.js development, AI integration, testing, security auditing, CI/CD, Vercel deployment, documentation, and presentation**.

- **Repository:** `Ranjeet-220/ai-cover-letter-resume-builder`
- **Live App:** [jobbeam.vercel.app](https://jobbeam.vercel.app)
- **License:** [MIT](LICENSE)
- **Tech Stack:** Next.js 16.4.6 (App Router), React 19.2.4, TypeScript 5, Tailwind CSS 4, Google Gemini API, Anthropic Claude API, Supabase, Stripe, jsPDF + html2canvas-pro, Node.js Built-in Test Runner (`node --test`), ESLint 9, GitHub Actions, Vercel.

---

## Quick Progress Tracker

| Phase | Days | Focus Area |
|---|---|---|
| **Phase 1: GitHub & Foundation** | Days 1–7 | Repo setup, Next.js + Tailwind 4, env/security, themes, types, storage, usage/auth |
| **Phase 2: Core Product & UI** | Days 8–14 | Workspace shell, error boundaries, Cover Letter, PDF export, Resume & CV builders, ATS & Profiles |
| **Phase 3: Backend, AI & Billing** | Days 15–21 | `server-only` handlers, validation, AI routes & fallbacks, job importer, Stripe, architecture refactor |
| **Phase 4: QA, CI/CD & Launch** | Days 22–30 | Node tests, security audit, post-audit fixes, GitHub templates, CI pipeline, Vercel deploy, docs & presentation |

---

## Phase 1: GitHub Setup & Core Foundation (Days 1–7)

### Day 1 — Git & GitHub Repository Setup
**Goal:** Initialize version control cleanly and set up GitHub collaboration standards.
- [x] Initialize local Git repo and connect remote `origin` (`https://github.com/Ranjeet-220/ai-cover-letter-resume-builder.git`).
- [x] Configure `.gitignore` to exclude `node_modules/`, `.next/`, `.env*.local`, build artifacts, and OS temp files.
- [x] Add open-source [LICENSE](LICENSE) (MIT © 2026 Ranjeet Munjewar).
- [x] Establish branching and commit conventions (see [CONTRIBUTING.md](CONTRIBUTING.md)):
  - `main` branch stays deployable and protected by CI.
  - Feature/fix branches: `feat/<name>`, `fix/<name>`, `docs/<name>`, `refactor/<name>`, `test/<name>`, `chore/<name>`.
  - Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.

**GitHub Commands Checklist:**
```bash
git init
git branch -M main
git remote add origin https://github.com/Ranjeet-220/ai-cover-letter-resume-builder.git
git checkout -b feat/initial-setup
git add .
git commit -m "chore: initial project setup"
git push -u origin main
```

---

### Day 2 — Next.js 16, React 19, TypeScript & Tailwind CSS 4 Setup
**Goal:** Bootstrap the application framework, compiler rules, and linting.
- [x] Configure [package.json](package.json) scripts (`dev`, `build`, `start`, `lint`, `test`) and dependencies.
- [x] Set up [tsconfig.json](tsconfig.json) with strict TypeScript checking and `@/*` path aliases.
- [x] Configure [next.config.ts](next.config.ts), [postcss.config.mjs](postcss.config.mjs), and [eslint.config.mjs](eslint.config.mjs).
- [x] Note Next.js 16 project rule in [AGENTS.md](AGENTS.md) and check `node_modules/next/dist/docs/` when adopting Next.js APIs.
- [x] Verify local dev server starts cleanly on `http://localhost:3000`.

---

### Day 3 — Environment Variables & Security Foundation
**Goal:** Keep secrets out of Git and document safe configuration.
- [x] Create [.env.example](.env.example) documenting optional and server-only keys:
  - AI: `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`
  - Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - Stripe: `STRIPE_SECRET_KEY`, `STRIPE_UNLIMITED_PRICE_ID`, `STRIPE_CREDITS_PRICE_ID`
  - App origin: `NEXT_PUBLIC_APP_URL`
- [x] Create local `.env.local` (never committed).
- [x] Add [SECURITY.md](SECURITY.md) defining private vulnerability disclosure and self-hosting notes (API keys read server-side, rate limiting guidance for public self-hosting).

---

### Day 4 — Theme System, CSS Variables & FOUC Prevention
**Goal:** Build a theme-aware dark/light styling system with multiple accent presets.
- [x] Define global design tokens and theme-aware accent styles in [src/app/globals.css](src/app/globals.css).
- [x] Implement [src/lib/theme.ts](src/lib/theme.ts) supporting:
  - Modes: `dark` and `light`
  - 5 Accent Presets (`ACCENT_PRESETS`): `monochrome` (Obsidian & White), `electric-blue` (Electric Cyan & Blue), `violet-aurora` (Violet Aurora), `emerald-matrix` (Emerald Matrix), `rose-gold` (Rose Gold & Amber).
- [x] Inject inline `THEME_INIT_SCRIPT` in [src/app/layout.tsx](src/app/layout.tsx) before hydration to prevent Flash of Unstyled Content (FOUC), wrapped in `try/catch` for restricted browser storage.

---

### Day 5 — Domain Contracts, Utilities & Error Helpers
**Goal:** Define shared TypeScript types and utility helpers used across features.
- [x] Define editor and generation contracts in [src/types/index.ts](src/types/index.ts).
- [x] Implement shared helper utilities in [src/lib/utils.ts](src/lib/utils.ts) (`cn`, formatting/text helpers).
- [x] Implement standardized error parsing/formatting helpers in [src/lib/errors.ts](src/lib/errors.ts).

---

### Day 6 — Persistence Layer: LocalStorage + Optional Supabase Sync
**Goal:** Build resilient client storage with optional cloud sync and schema validation.
- [x] Configure Supabase browser client in [src/lib/supabase.ts](src/lib/supabase.ts) (gracefully disabled if env vars are absent).
- [x] Build [src/lib/storage.ts](src/lib/storage.ts) as the single persistence boundary for cover letters and resume profiles:
  - Validate parsed JSON shapes so corrupt `localStorage` entries never crash consumers.
  - Propagate write/quota errors instead of failing silently.
  - Reconcile cloud reads with local records while preserving pending local edits.
  - Enforce default resume profile invariants when saving/updating/deleting profiles.

---

### Day 7 — Usage Metering, Auth & Billing UI Foundation
**Goal:** Track free/purchased generation allowances and build the Auth & Pricing modal.
- [x] Implement [src/lib/usage.ts](src/lib/usage.ts) to track free generations, purchased credit packs, and Pro status—counting purchased credits and unused free generations together accurately.
- [x] Build [src/features/billing/components/AuthBillingModal.tsx](src/features/billing/components/AuthBillingModal.tsx) with Sign In / Sign Up tabs (Supabase Auth) and Pro / Credit Pack checkout triggers, ensuring `loading` state resets properly on modal open/close and auth completion.

---

## Phase 2: Core Product & Frontend Development (Days 8–14)

### Day 8 — Workspace Orchestration & Responsive Navigation
**Goal:** Build the main application shell with desktop sidebar and mobile drawer.
- [x] Define navigation contract `AppStep` (`'resume' | 'cover-letter' | 'cv' | 'profiles'`) in [src/features/workspace/types.ts](src/features/workspace/types.ts).
- [x] Build [src/features/workspace/components/Workspace.tsx](src/features/workspace/components/Workspace.tsx) and wire it into [src/app/page.tsx](src/app/page.tsx):
  - Retain visited tool state (`visitedSteps`) when switching tools so unsaved Resume/CV/Cover Letter work is not lost.
  - Handle Stripe `?session_id=` redirect verification on load.
  - Hydrate theme settings and default resume profile.
- [x] Build [src/components/layout/Sidebar.tsx](src/components/layout/Sidebar.tsx) and [src/components/layout/TopHeader.tsx](src/components/layout/TopHeader.tsx) with collapsible desktop sidebar and responsive mobile drawer.

---

### Day 9 — Shared UI, Toasts & Error Recovery Boundaries
**Goal:** Make crashes recoverable without wiping durable user data.
- [x] Build reusable UI primitives in `src/components/ui/`:
  - [Toast.tsx](src/components/ui/Toast.tsx) (`ToastProvider` notifications)
  - [ErrorAlert.tsx](src/components/ui/ErrorAlert.tsx)
  - [ErrorBoundary.tsx](src/components/ui/ErrorBoundary.tsx)
- [x] Add Next.js App Router error boundaries:
  - [src/app/error.tsx](src/app/error.tsx) (using Next.js stable retry recovery without deleting saved documents/credits)
  - [src/app/global-error.tsx](src/app/global-error.tsx)
  - [src/app/not-found.tsx](src/app/not-found.tsx)

---

### Day 10 — AI Cover Letter Generator & Rich Studio Editor
**Goal:** Deliver the flagship cover letter creation and editing workflow.
- [x] Build [src/features/cover-letter/components/MVPGenerator.tsx](src/features/cover-letter/components/MVPGenerator.tsx) and [GeneratorForm.tsx](src/features/cover-letter/components/GeneratorForm.tsx) for job description + profile-based letter generation.
- [x] Build [src/features/cover-letter/components/CoverLetterEditor.tsx](src/features/cover-letter/components/CoverLetterEditor.tsx) and [Navbar.tsx](src/features/cover-letter/components/Navbar.tsx) for rewriting, tone adjustments, model selection (Gemini / Claude), copy/clipboard actions, and saving drafts.

---

### Day 11 — Cold Email Generator & Branded PDF Export
**Goal:** Add recruiter outreach email generation and client-side PDF exporting.
- [x] Build [src/features/cover-letter/components/ColdEmailModal.tsx](src/features/cover-letter/components/ColdEmailModal.tsx) to draft concise cold outreach messages tailored to a role.
- [x] Define cover letter PDF styles in [src/lib/pdfTemplates.ts](src/lib/pdfTemplates.ts) (`modern-indigo`, `executive-serif`, `minimalist-line`, `creative-gradient`).
- [x] Integrate `jspdf` + `html2canvas-pro` for clean PDF downloads across cover letters, resumes, and CVs.

---

### Day 12 — Resume Builder, Live Print Preview & 8 Templates
**Goal:** Create a full-featured ATS resume builder with live preview and sample presets.
- [x] Define 8 resume templates in [src/lib/resumeTemplates.ts](src/lib/resumeTemplates.ts) (`emerald-sidebar`, `mint-banner`, `executive-blue-classic`, `harvard-ivy`, `silicon-valley`, `europass-exec`, `ats-compact`, `creative-product`).
- [x] Create sample resume data presets in [src/features/resume/data/sample-resumes.ts](src/features/resume/data/sample-resumes.ts).
- [x] Separate editing and rendering responsibilities:
  - [src/features/resume/components/ResumeBuilder.tsx](src/features/resume/components/ResumeBuilder.tsx) (editing sections, AI bullet enhancement, photo upload, reorder/save)
  - [src/features/resume/components/ResumePreview.tsx](src/features/resume/components/ResumePreview.tsx) (print/PDF layout)
  - [src/features/resume/components/ResumeTemplateSelector.tsx](src/features/resume/components/ResumeTemplateSelector.tsx)

---

### Day 13 — Executive CV Builder & Multi-Profile Management
**Goal:** Support academic/executive CVs and switching between multiple saved candidate profiles.
- [x] Build [src/features/cv/components/CvBuilder.tsx](src/features/cv/components/CvBuilder.tsx) for longer-form executive and academic CVs with PDF export.
- [x] Build [src/features/profiles/components/ResumeProfiles.tsx](src/features/profiles/components/ResumeProfiles.tsx) to create, edit, delete, and set default candidate profiles synced via `storage.ts`.
- [x] Note: [src/features/applications/components/ApplicationTracker.tsx](src/features/applications/components/ApplicationTracker.tsx) exists as a legacy component module; the sidebar/workspace tracker tab was removed during interface simplification (commit `65072d1`) to keep the workspace focused on the 4 core tools.

---

### Day 14 — ATS Match Analyzer, Job URL Importer & Settings Modals
**Goal:** Help users tailor applications to job descriptions and manage preferences.
- [x] Implement keyword extraction and match scoring utilities in [src/lib/atsUtils.ts](src/lib/atsUtils.ts).
- [x] Build [src/features/job-match/components/AtsMatchAnalyzer.tsx](src/features/job-match/components/AtsMatchAnalyzer.tsx) with theme-aware match gauge and keyword chips; clear stale ATS results whenever inputs are cleared or replaced.
- [x] Build [src/features/job-match/components/JobUrlImporter.tsx](src/features/job-match/components/JobUrlImporter.tsx) to auto-extract job title, company, and description from a posting URL.
- [x] Build settings & feedback modals:
  - [src/features/settings/components/ApiSettingsModal.tsx](src/features/settings/components/ApiSettingsModal.tsx) (BYOK Gemini/Claude keys + storage error display)
  - [src/features/settings/components/ThemeSelectorModal.tsx](src/features/settings/components/ThemeSelectorModal.tsx)
  - [src/features/workspace/components/FeedbackModal.tsx](src/features/workspace/components/FeedbackModal.tsx)

---

## Phase 3: Backend API, Server Handlers, AI & Stripe (Days 15–21)

### Day 15 — Server-Only Boundary & Shared Request Validation
**Goal:** Protect API keys on the server and reject malformed payloads cleanly with HTTP 400.
- [x] Enforce `import 'server-only'` in every handler inside `src/server/handlers/` so client bundles can never import server credentials or Node networking code.
- [x] Implement [src/server/validation.ts](src/server/validation.ts) (`BadRequestError`, `readObjectBody`) to validate JSON syntax, object shape (rejecting `null`/arrays), string fields, and `string[]` fields across all POST endpoints.

---

### Day 16 — Cover Letter, Improve & Cold Email API Endpoints
**Goal:** Connect AI providers (Gemini primary, Anthropic optional) with deterministic local fallbacks.
- [x] Wire Next.js route entry points to server handlers:
  - `POST /api/generate` → [src/app/api/generate/route.ts](src/app/api/generate/route.ts) → [src/server/handlers/generate.ts](src/server/handlers/generate.ts)
  - `POST /api/improve` → [src/app/api/improve/route.ts](src/app/api/improve/route.ts) → [src/server/handlers/improve.ts](src/server/handlers/improve.ts)
  - `POST /api/cold-email` → [src/app/api/cold-email/route.ts](src/app/api/cold-email/route.ts) → [src/server/handlers/cold-email.ts](src/server/handlers/cold-email.ts)
- [x] Support updated Gemini models (e.g., Gemini 3.1), honor user-selected model/provider in `/api/improve`, avoid fabricating unverified claims during rewrites, and fall back to local templates when no API key is configured.

---

### Day 17 — Resume Generation, Bullet Enhancement & Match Score APIs
**Goal:** Power AI-assisted resume authoring and server-side ATS scoring.
- [x] Implement routes and handlers:
  - `POST /api/resume/generate` → [src/app/api/resume/generate/route.ts](src/app/api/resume/generate/route.ts) → [src/server/handlers/resume/generate.ts](src/server/handlers/resume/generate.ts)
  - `POST /api/resume/enhance-bullet` → [src/app/api/resume/enhance-bullet/route.ts](src/app/api/resume/enhance-bullet/route.ts) → [src/server/handlers/resume/enhance-bullet.ts](src/server/handlers/resume/enhance-bullet.ts)
  - `POST /api/match-score` → [src/app/api/match-score/route.ts](src/app/api/match-score/route.ts) → [src/server/handlers/match-score.ts](src/server/handlers/match-score.ts)

---

### Day 18 — Job URL Importer Backend
**Goal:** Fetch and parse external job postings into structured fields.
- [x] Implement `POST /api/job-import` → [src/app/api/job-import/route.ts](src/app/api/job-import/route.ts) → [src/server/handlers/job-import.ts](src/server/handlers/job-import.ts).
- [x] Validate URLs, block local/private IP ranges before fetching, extract structured job metadata/HTML text cleanly, and return `400` on invalid request bodies.

---

### Day 19 — Stripe Checkout & Session Verification APIs
**Goal:** Enable Pro subscriptions and credit pack purchases.
- [x] Implement routes and handlers:
  - `POST /api/stripe/checkout` → [src/app/api/stripe/checkout/route.ts](src/app/api/stripe/checkout/route.ts) → [src/server/handlers/stripe/checkout.ts](src/server/handlers/stripe/checkout.ts)
  - `GET /api/stripe/verify` → [src/app/api/stripe/verify/route.ts](src/app/api/stripe/verify/route.ts) → [src/server/handlers/stripe/verify.ts](src/server/handlers/stripe/verify.ts)
- [x] Configure `NEXT_PUBLIC_APP_URL` safely for metadata and Stripe success/cancel redirect URLs (with valid URL fallback in [src/app/layout.tsx](src/app/layout.tsx)).

---

### Day 20 — Architecture Refactoring & Dependency Boundaries
**Goal:** Cleanly separate `app/`, `components/`, `features/`, `lib/`, and `server/handlers/`.
- [x] Refactor flat `src/components/*` into feature-driven folders (`src/features/{billing,cover-letter,cv,job-match,profiles,resume,settings,workspace}`) + shared `src/components/{layout,ui}` + `src/server/handlers/`.
- [x] Document architecture, folder map, dependency rules, and data representation notes (`company` vs `targetCompany`) in [docs/architecture.md](docs/architecture.md).

---

### Day 21 — Mobile Responsiveness, Theme Polish & Brand Assets
**Goal:** Ensure every screen works smoothly on mobile and matches the selected accent theme.
- [x] Add custom SVG logo and app icon: [public/logo.svg](public/logo.svg) and [src/app/icon.svg](src/app/icon.svg).
- [x] Audit all forms, builders, modals, and headers for mobile stacking and drawer navigation.
- [x] Make gradient accents, CTAs, selection states, ATS match gauge, and keyword chips adapt dynamically to all 5 accent presets.

---

## Phase 4: Testing, Audit, CI/CD, Deployment & Launch (Days 22–30)

### Day 22 — Unit Testing Foundation (Node Built-in Test Runner)
**Goal:** Set up zero-dependency TypeScript testing with Node 22.6+ / Node 24.
- [x] Configure `"test": "node --test tests/*.test.ts"` in [package.json](package.json).
- [x] Write core unit tests:
  - [tests/atsUtils.test.ts](tests/atsUtils.test.ts) — ATS keyword extraction and scoring
  - [tests/utils.test.ts](tests/utils.test.ts) — shared utility helpers
  - [tests/errors.test.ts](tests/errors.test.ts) — error extraction helpers
  - [tests/errorUi.test.ts](tests/errorUi.test.ts) — error UI helpers

---

### Day 23 — Regression Tests for Storage, Usage & API Validation
**Goal:** Lock in fixes for data-loss, quota counting, and malformed API inputs.
- [x] [tests/storage.test.ts](tests/storage.test.ts) — covers corrupt records (`null`/invalid shapes), storage quota errors, cloud sync merge/recovery, and profile default enforcement.
- [x] [tests/usage.test.ts](tests/usage.test.ts) — verifies combined calculation of free generations and purchased credits.
- [x] [tests/validation.test.ts](tests/validation.test.ts) — verifies `readObjectBody` rejects malformed JSON, `null`, arrays, and invalid field types with `BadRequestError`.

---

### Day 24 — Comprehensive Project Audit & Risk Assessment
**Goal:** Perform a deep code, runtime, and security review before release.
- [x] Document findings in [PROJECT_AUDIT.md](PROJECT_AUDIT.md) across:
  - Payment fulfillment & server-side quota enforcement gaps
  - Error recovery data-loss risks & storage failures
  - Stale ATS state, auth modal loading, blocked `localStorage`, and invalid `NEXT_PUBLIC_APP_URL`
  - API validation gaps and AI hallucination/model-selection mismatches
  - Deployment checks (Supabase RLS, DNS rebinding in `job-import`).

---

### Day 25 — Post-Audit Bug Fixes & Hardening
**Goal:** Resolve identified bugs and verify regressions with tests.
- [x] Preserve durable data on error recovery and propagate local storage errors cleanly.
- [x] Return `400 Bad Request` on invalid JSON/bodies across all 8 POST API handlers.
- [x] Fix auth modal `loading` state after sign-in, combine free + purchased usage counts, clear stale ATS analysis, surface storage errors in AI settings, add safe `APP_URL` fallback in metadata, respect editor model selection, and prevent unsupported claims in `/api/improve`.
- [x] Remove deprecated tracker tab from workspace navigation to streamline UX.

---

### Day 26 — GitHub Community Health & Contribution Workflows
**Goal:** Make the repository welcoming and structured for contributors and users.
- [x] Add structured issue templates in `.github/ISSUE_TEMPLATE/`:
  - [bug_report.yml](.github/ISSUE_TEMPLATE/bug_report.yml)
  - [feature_request.yml](.github/ISSUE_TEMPLATE/feature_request.yml)
- [x] Finalize [CONTRIBUTING.md](CONTRIBUTING.md) with setup, lint/test/build gates, Conventional Commits, PR guidelines, and folder conventions.
- [x] Review `git status` and ensure no AI scratch artifacts or secrets are tracked.

---

### Day 27 — GitHub Actions CI/CD Automation
**Goal:** Automatically validate every push and pull request to `main`.
- [x] Configure [.github/workflows/ci.yml](.github/workflows/ci.yml):
  - Triggers on `push` and `pull_request` to `main`
  - Runs on `ubuntu-latest` with Node.js `24` and npm cache
  - Executes: `npm ci` → `npm run lint` → `npm test` → `npm run build`
- [x] Add CI status badge to [README.md](README.md).

---

### Day 28 — Vercel Production Deployment & Metadata Verification
**Goal:** Ship the application to production and verify environment configuration.
- [x] Add [vercel.json](vercel.json) (`framework: "nextjs"`, `buildCommand`, `devCommand`, `installCommand`, `outputDirectory: ".next"`).
- [x] Configure production environment variables in Vercel Dashboard (`GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SUPABASE_*`, `STRIPE_*`, `NEXT_PUBLIC_APP_URL=https://jobbeam.vercel.app`).
- [x] Deploy to [jobbeam.vercel.app](https://jobbeam.vercel.app) and verify OpenGraph, Twitter cards, robots metadata, and live API routes.

---

### Day 29 — Documentation, Screenshots & Project Presentation
**Goal:** Polish public documentation and prepare project showcase materials.
- [x] Overhaul [README.md](README.md) with logo, badges (CI, Vercel, MIT, Next.js 16, TypeScript, Tailwind 4), live demo link, feature list, tech stack, env variable table, scripts, API routes, and security notes.
- [x] Capture UI screenshots in `docs/screenshots/` (`home-top.png`, `resume-builder.png`, `cv-builder.png`, `cover-letter-generated.png`, `cover-letter-sample.png`, `home-bottom.png`, `home-electric-blue.png`, `theme-modal.png`, `tracker.png`).
- [x] Prepare project presentation deliverables in `presentation/`:
  - `CoverCraft_AI_Presentation.pdf`
  - `CoverCraft_AI_Project_Report.pdf`
  - `CoverCraft_AI_Speaker_Notes.pdf`

---

### Day 30 — Final Pre-Release Checks, Git Tagging & Post-Launch Roadmap
**Goal:** Run the full verification suite, tag a release, and plan v2 milestones.

**Final Verification Commands:**
```bash
npm run lint
npm test
node node_modules/typescript/bin/tsc --noEmit
npm run build
# If Turbopack hits a sandboxed port restriction locally, validate production bundling via:
npm run build -- --webpack
```

**Release Tagging on GitHub:**
```bash
git status
git tag -a v1.0.0 -m "Release v1.0.0: CoverCraft AI Studio"
git push origin v1.0.0
```

**Post-Day 30 / v2 Engineering Roadmap (from [PROJECT_AUDIT.md](PROJECT_AUDIT.md) & [docs/architecture.md](docs/architecture.md)):**
1. Move Stripe checkout fulfillment & credit redemption to authenticated, idempotent server-side storage (prevent replay of `?session_id=`).
2. Enforce generation quotas and Pro subscription status on the server (with webhook/subscription revalidation) instead of relying solely on browser `localStorage`.
3. Verify Supabase Row Level Security (RLS) policies and insert explicit `user_id` ownership checks.
4. Harden `src/server/handlers/job-import.ts` against DNS-rebinding between DNS validation and HTTP fetch, and add rate limiting before public self-hosted API routes.
5. Further decompose large editor components (`ResumeBuilder.tsx`, `CvBuilder.tsx`) into smaller section-level components.
6. Update [README.md](README.md) API list if needed (note: `POST /api/stripe/checkout`, `GET /api/stripe/verify`, and clarify `/api/resume/*` endpoints).

---

## Appendix A: Complete Git & GitHub Workflow Cheat Sheet

```bash
# 1. Clone & install
git clone https://github.com/Ranjeet-220/ai-cover-letter-resume-builder.git
cd ai-cover-letter-resume-builder
npm install
cp .env.example .env.local

# 2. Daily feature workflow
git checkout main
git pull origin main
git checkout -b feat/my-change

# 3. Stage, commit (Conventional Commits), and push
git status
git add <files>
git commit -m "feat: describe your change"
git push -u origin feat/my-change

# 4. Sync with main if needed
git fetch origin
git rebase origin/main
# After resolving any conflicts:
git add <resolved-files>
git rebase --continue

# 5. Undo or inspect
git log --oneline -n 15
git diff
```

---

## Appendix B: Complete Architecture & API Map

### Folder Structure
```text
src/
  app/                         Next.js App Router pages, layout, metadata, error boundaries, API routes
  components/
    layout/                    Sidebar, TopHeader
    ui/                        Toast, ErrorAlert, ErrorBoundary
  features/
    applications/components/   Legacy ApplicationTracker component
    billing/components/        AuthBillingModal
    cover-letter/components/   MVPGenerator, GeneratorForm, CoverLetterEditor, ColdEmailModal, Navbar
    cv/components/             CvBuilder
    job-match/components/      AtsMatchAnalyzer, JobUrlImporter
    profiles/components/       ResumeProfiles
    resume/                    ResumeBuilder, ResumePreview, ResumeTemplateSelector, sample-resumes
    settings/components/       ApiSettingsModal, ThemeSelectorModal
    workspace/                 Workspace orchestration, FeedbackModal, types
  lib/                         atsUtils, errors, pdfTemplates, resumeTemplates, storage, supabase, theme, usage, utils
  server/
    handlers/                  server-only route implementations (AI, job-import, resume, stripe)
    validation.ts              Shared request JSON/body validation
  types/                       Shared editor & generation contracts
tests/                         7 Node test suites (atsUtils, errors, errorUi, storage, usage, utils, validation)
docs/                          architecture.md & screenshots/
presentation/                  Project presentation PDF, report PDF, speaker notes PDF
.github/                       CI workflow & issue templates
```

### API Routes Summary
| Method | Endpoint | Handler | Purpose |
|---|---|---|---|
| `POST` | `/api/generate` | `src/server/handlers/generate.ts` | Generate tailored cover letter |
| `POST` | `/api/improve` | `src/server/handlers/improve.ts` | Rewrite/improve cover letter using selected model |
| `POST` | `/api/cold-email` | `src/server/handlers/cold-email.ts` | Generate outreach cold email |
| `POST` | `/api/match-score` | `src/server/handlers/match-score.ts` | Analyze resume vs job description |
| `POST` | `/api/job-import` | `src/server/handlers/job-import.ts` | Scrape/import job details from URL |
| `POST` | `/api/resume/generate` | `src/server/handlers/resume/generate.ts` | Generate resume content |
| `POST` | `/api/resume/enhance-bullet` | `src/server/handlers/resume/enhance-bullet.ts` | Enhance resume bullet point |
| `POST` | `/api/stripe/checkout` | `src/server/handlers/stripe/checkout.ts` | Create Stripe checkout session |
| `GET` | `/api/stripe/verify` | `src/server/handlers/stripe/verify.ts` | Verify Stripe payment session |
