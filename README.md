# Pharmacy Website

A reusable Next.js application for one independently deployed medical store.

## Technology

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Mongoose and MongoDB Atlas
- Zod
- Lucide React

Public pharmacy, pharmacist and licence details must come from MongoDB in later implementation stages. The current homepage and medicine screen use explicitly labelled demonstration data only.

## Architecture

- `src/app`: App Router public and future admin routes
- `src/components/public`: shared public UI
- `src/content`: temporary demonstration content only
- `src/lib/mongodb.ts`: development-safe cached Mongoose connection
- `src/models`: future Mongoose schemas
- `src/services`: future database and business logic
- `src/lib/validations`: future Zod schemas

## Environment

Copy `.env.example` to `.env.local` and set `MONGODB_URI` and `NEXT_PUBLIC_SITE_URL`. Never commit `.env.local`.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## MongoDB and seed data

Copy `.env.example` to `.env` and configure `MONGODB_URI`, `DATABASE_NAME`, `NEXT_PUBLIC_SITE_URL`, `AUTH_SECRET`, and stock thresholds.

```powershell
npm run db:verify
npm run db:seed
```

The seed is idempotent and creates 40 clearly marked demonstration medicine records, a demonstration pharmacy, pharmacist profile, stock records, and stock history. It never deletes existing records.

## Initial admin provisioning

Set `ADMIN_BOOTSTRAP_EMAIL` and `ADMIN_BOOTSTRAP_PASSWORD` temporarily, run `npm run db:seed`, then remove or leave the bootstrap variables unset. The initial administrator is created with a bcrypt password hash.

```text
ADMIN_BOOTSTRAP_EMAIL=owner@example.com
ADMIN_BOOTSTRAP_PASSWORD=<strong-password-of-at-least-8-characters>
```

Open `/admin/login` and sign in. All admin mutations verify the server-side session.

## Validate

```powershell
npm run lint
npm run build
```
