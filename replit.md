# Overview

This is the **Saudi Cultural Awareness Index** (مؤشر الوعي الثقافي) — a bilingual (Arabic-primary, RTL) web application that collects survey responses measuring awareness of Saudi Arabian culture, traditions, and heritage. The survey covers topics like cultural identity, traditional customs (coffee ceremonies, hospitality, dress), generational transmission of culture, and how best to present Saudi heritage visually to both locals and tourists.

The app has three main user-facing features:
1. **Survey Form** — A multi-section questionnaire visitors fill out
2. **Success Page** — Confirmation after submission
3. **Dashboard** — Admin view showing all responses with Excel export capability

There's also a script for importing existing survey data from Excel files into the database.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend
- **Framework**: React 18 with TypeScript (no RSC/SSR — client-side rendered)
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: React Context (`SurveyProvider`) + TanStack React Query for server state
- **UI Library**: Shadcn/ui (new-york style) with Radix UI primitives
- **Styling**: Tailwind CSS v4 (via `@tailwindcss/vite` plugin), custom earthy/Saudi-themed color palette using CSS variables
- **Animations**: Framer Motion for page transitions and entry animations
- **Forms**: React Hook Form + Zod validation (via `@hookform/resolvers`)
- **Fonts**: Cairo and IBM Plex Sans Arabic (loaded from Google Fonts)
- **Layout**: RTL (right-to-left) direction throughout, Arabic as primary language

The frontend lives in `client/src/` with path aliases:
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

## Backend
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, compiled with tsx (dev) and esbuild (production)
- **API Pattern**: RESTful JSON API under `/api/` prefix
- **Key Endpoints**:
  - `POST /api/survey` — Submit a survey response
  - `GET /api/survey` — Get all responses
  - `GET /api/survey/count` — Get response count
  - `GET /api/survey/export` — Export responses as Excel file (xlsx)

## Database
- **Database**: PostgreSQL (required — `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Tables**:
  - `survey_responses` — Stores all survey answers (30+ fields covering demographics, cultural awareness scores, opinions on heritage preservation)
  - `excel_files` — Stores uploaded/exported Excel file data
- **Migrations**: Managed via `drizzle-kit push` (schema push approach, not migration files)

## Build & Dev
- **Dev Server**: Vite dev server proxied through Express; Vite middleware handles HMR
- **Production Build**: Vite builds client to `dist/public/`, esbuild bundles server to `dist/index.cjs`
- **Scripts**:
  - `npm run dev` — Development mode with HMR
  - `npm run build` — Production build
  - `npm start` — Run production build
  - `npm run db:push` — Push schema to database

## Shared Code
The `shared/` directory contains the Drizzle schema and Zod validation schemas, used by both frontend (for form validation types) and backend (for API validation and DB operations). This ensures type safety across the full stack.

# External Dependencies

- **PostgreSQL** — Primary data store, connected via `DATABASE_URL` environment variable. Uses `pg` (node-postgres) driver with connection pooling.
- **Google Fonts** — Cairo and IBM Plex Sans Arabic fonts loaded via CDN
- **xlsx** — Server-side Excel file generation for data export and import
- **Replit-specific plugins** (dev only):
  - `@replit/vite-plugin-runtime-error-modal` — Error overlay
  - `@replit/vite-plugin-cartographer` — Dev tooling
  - `@replit/vite-plugin-dev-banner` — Dev banner
  - Custom `vite-plugin-meta-images` — Updates OpenGraph meta tags with Replit deployment URL

No external authentication service is used — the app is currently open access with no auth. No third-party analytics or payment integrations.