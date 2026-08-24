# Clinical Portal

A modern React + Vite frontend for a clinical / healthcare portal.

## Architecture

```
src/
├── api/                  # Axios client + interceptors
│   └── client.ts
├── features/             # Feature-based modules
│   ├── doctors/
│   │   ├── components/   # DoctorList, DoctorForm
│   │   ├── api/          # TanStack Query hooks
│   │   └── types/        # Zod schemas + TS types
│   ├── patients/
│   └── appointments/
├── components/           # Shared UI primitives
│   └── ui/               # Button, Input, Select, Modal, …
├── layouts/              # AppShell (sidebar + top nav)
├── pages/                # Route-level pages
├── lib/                  # Utils (cn, …)
└── types/                # Shared domain types
```

### Key principles applied

1. **Server state vs UI state** – All data fetching, caching, loading & error states are handled by **TanStack Query**. No manual `useEffect` data loading.
2. **Type safety first** – Zod schemas define the shape of entities and drive both runtime validation and TypeScript types. Forms use **React Hook Form + Zod resolver**.
3. **Role / task-oriented UX** – Standard App Shell:
   - Persistent sidebar navigation
   - Main content area with searchable data tables
   - Modal / slide-over for create & edit flows (no floating windows)

## Getting started

```bash
npm install
npm run dev
```

The app expects a backend at `http://localhost:3000/api` (override with `VITE_API_BASE_URL`).

## Scripts

| Command        | Description                |
|----------------|----------------------------|
| `npm run dev`  | Start Vite dev server      |
| `npm run build`| Type-check + production build |
| `npm run preview` | Preview production build |

## Stack

- React 19 + TypeScript
- Vite 8
- TanStack Query (React Query)
- React Router 7
- Axios
- Zod + React Hook Form
- Lucide React (icons)
