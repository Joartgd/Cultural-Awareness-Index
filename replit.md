# Overview

This is the **Saudi Cultural Awareness Index** (مؤشر الوعي الثقافي) — a bilingual (Arabic-primary, RTL) web application with **two separate surveys**:

1. **Survey 1** (الاستبيان الأول) — Measures awareness of Saudi culture, traditions, and heritage (30+ questions)
2. **Survey 2** (الاستبيان الثاني) — Collects preferences for a cultural game/app experience (21 questions about game style, cultural passport, platform preferences)

Each survey has:
- **Survey Form** — Multi-section questionnaire
- **Success Page** — Confirmation after submission
- **Dashboard** — Password-protected admin view with comprehensive charts (Recharts) and Excel export

Navigation between surveys via hamburger menu in the header.

# User Preferences

Preferred communication style: Simple, everyday language (Arabic).

# System Architecture

## Frontend
- **Framework**: React 18 with TypeScript (client-side rendered)
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: React Context (`SurveyProvider` for Survey 1) + TanStack React Query for server state. Survey 2 uses direct fetch calls.
- **UI Library**: Shadcn/ui (new-york style) with Radix UI primitives
- **Styling**: Tailwind CSS v4, custom earthy/Saudi-themed color palette using CSS variables
- **Animations**: Framer Motion for page transitions and entry animations
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts (Pie, Bar, Radar charts) via Shadcn chart components
- **Fonts**: Cairo and IBM Plex Sans Arabic (Google Fonts CDN)
- **Layout**: RTL direction, Arabic as primary language

### Routes
- `/` — Survey 1 form (Home)
- `/success` — Survey 1 success page
- `/login` — Survey 1 admin login
- `/dashboard` — Survey 1 admin dashboard (protected)
- `/survey2` — Survey 2 form
- `/survey2/success` — Survey 2 success page
- `/survey2/login` — Survey 2 admin login
- `/survey2/dashboard` — Survey 2 admin dashboard (protected)

## Backend
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, compiled with tsx (dev) and esbuild (production)
- **API Pattern**: RESTful JSON API under `/api/` prefix
- **Key Endpoints**:
  - `POST /api/admin/login` — Admin authentication (shared password)
  - Survey 1: `POST /api/survey`, `GET /api/survey`, `GET /api/survey/count`, `GET /api/survey/export`
  - Survey 2: `POST /api/survey2`, `GET /api/survey2`, `GET /api/survey2/count`, `GET /api/survey2/export`

## Database
- **Database**: PostgreSQL (required — `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Tables**:
  - `survey_responses` — Survey 1 answers (30+ fields: demographics, cultural awareness scores, heritage preservation opinions)
  - `survey2_responses` — Survey 2 answers (25 fields: demographics, game preferences, cultural passport, platform type)
  - `excel_files` — Stores uploaded/exported Excel file data
- **Migrations**: Managed via `drizzle-kit push`
- **Sync**: `server/sync.ts` runs on startup to deduplicate survey 1 data and import from seed-data.json

## Build & Dev
- **Dev Server**: Vite dev server proxied through Express; Vite middleware handles HMR
- **Production Build**: Vite builds client to `dist/public/`, esbuild bundles server to `dist/index.cjs`
- **Scripts**: `npm run dev`, `npm run build`, `npm start`, `npm run db:push`

## Shared Code
The `shared/` directory contains Drizzle schemas and Zod validation schemas for both surveys, used by frontend and backend.

# External Dependencies

- **PostgreSQL** — Primary data store via `DATABASE_URL`
- **Google Fonts** — Cairo and IBM Plex Sans Arabic
- **xlsx** — Server-side Excel file generation
- **Recharts** — Chart library for dashboard visualizations

# Recent Changes

- **Feb 2026**: Added Survey 2 system with separate database table, form, dashboard with charts, and Excel export
- **Feb 2026**: Added hamburger menu navigation between both surveys
- **Feb 2026**: Deduplication system runs on server startup for Survey 1 data
- **Feb 2026**: Admin password stored in ADMIN_PASSWORD secret (shared between both surveys)
