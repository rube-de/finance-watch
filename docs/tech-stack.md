

# Tech Stack — Finance Watch (Local‑first, Private)

> Goal: a local‑only web app with a small, encrypted database that’s easy to back up and restore. No cloud dependencies.

## Summary (one glance)
- **Frontend:** React + Vite + TypeScript + Tailwind CSS
- **Backend:** Fastify (TypeScript) + Zod (validation) + Drizzle ORM (SQLite)
- **Database:** SQLite (WAL mode) via `better-sqlite3-multiple-ciphers` (SQLCipher‑compatible encryption at rest)
- **Secrets:** OS Keychain via `keytar` (dev) and **Docker Compose Secrets** (containers)
- **Orchestration:** Docker Compose (frontend + API); bind to `127.0.0.1` only
- **Backups:** SQLite Online Backup API / `VACUUM INTO`; optional Litestream to an encrypted external disk/MinIO
- **Testing/QA:** Vitest (FE) + Jest/Vitest (API) + Playwright (E2E); ESLint + Prettier + TypeScript `strict`

---

- **Framework:** React 19
- **Build:** Vite
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + PostCSS; optional component primitives (Headless UI/Radix if needed)
- **Routing:** React Router
- **Data fetching/state:** TanStack Query for server state; minimal local state with React context/Zustand when needed
- **Forms & validation:** Zod + `@hookform/resolvers` + React Hook Form

**Why:** Fast DX, excellent docs, low runtime overhead, and a huge ecosystem. Vite dev server keeps build times trivial.

- **Framework:** Fastify 5 (TypeScript)
- **Schema validation:** Zod (shared types between FE/BE)
- **DB access:** Drizzle ORM (SQLite driver) with migrations committed to repo
- **SQLite driver:** `better-sqlite3-multiple-ciphers` (synchronous, robust; supports `PRAGMA key/rekey`)
- **Auth (optional):** WebAuthn/passkeys for local login; fallback to local password with Argon2id
- **Logging:** Pino (pretty transport in dev)

**Why:** Tiny footprint, great performance, fully typed end‑to‑end, and trivial to run locally without extra services.

## Database
- **Engine:** SQLite 3
- **Mode:** Enable **WAL** on first open: `PRAGMA journal_mode=WAL;`
- **Encryption at rest:** SQLCipher‑compatible via `PRAGMA key = '…'` (set immediately after opening); rotate with `PRAGMA rekey`.
- **Migrations:** Drizzle kit (SQL files committed; deterministic, reviewable)
- **Location:** Single DB file persisted under `./data/app.db` (Compose bind‑mounted)

**Copying files directly?** If the app is running in WAL, include `app.db`, `app.db-wal`, and `app.db-shm`. Prefer the backup APIs below.

## Secrets & Key Management
- **Dev (bare metal):** store DB key in OS keychain via `keytar` (macOS Keychain / Windows Credential Locker / libsecret)
- **Containers:** use **Docker Compose Secrets** → API reads key from `/run/secrets/db_key` and calls `PRAGMA key` on startup
- **Never** commit secrets or put the DB key in `.env` files

## Backups & Restore
- **Hot snapshot (safe while running):**
  - SQLite Online Backup API, or
  - `VACUUM INTO 'backups/YYYY-MM-DD.db'`
- **Continuous (optional):** Litestream to an encrypted external disk or local MinIO/S3; restores by snapshot + WAL replay
- **Verify backups:** automated check that a snapshot opens with the key and passes a quick integrity pragma

## Docker Compose (local‑only)
Two services, bound to loopback so nothing is reachable from the LAN:
- **api**: Fastify + SQLite; mount `./data` for DB persistence; mount secret for DB key; expose `127.0.0.1:8080`
- **web**: Vite dev server in dev; static files served by API in prod; expose `127.0.0.1:5173` (dev only)

**Notes**
- No separate DB container (SQLite is an embedded library). Keep backups outside the container via bind mount.
- Healthchecks on both services; `depends_on` for startup sequence.

## Security Hardening (local‑first)
- Bind to **`127.0.0.1`** only; if you later expose, use HTTPS + strong CSP
- Cookies (if used): `HttpOnly; SameSite=Strict` (add `Secure` only with HTTPS)
- Headers: `Referrer-Policy: no-referrer`; `X-Content-Type-Options: nosniff` ; minimal CSP in dev
- Input validation with Zod on every request boundary
- No third‑party analytics; no remote fonts; ship assets locally

## Tooling
- **Package manager:** pnpm
- **Lint/format:** ESLint + Prettier
- **Type checking:** TypeScript `strict` + incremental builds
- **Testing:** Vitest (FE), Jest/Vitest (API), Playwright (E2E)
- **Build:** `tsup` (API) + Vite (FE)
- **CI (optional):** run typecheck, lint, unit tests; produce a production image with multi‑stage Dockerfile

## Folder Layout (proposed)
```
finance-watch/
  apps/
    web/            # React/Vite/Tailwind (frontend)
    api/            # Fastify/Drizzle (backend)
  data/             # SQLite database (bind‑mounted)
  backups/          # Encrypted snapshots (git‑ignored)
  secrets/          # db_key.txt (git‑ignored); Compose mounts as secret
  docker-compose.yml
```

## Rationale
- **Single language** (TypeScript) across FE/BE → less cognitive overhead
- **SQLite** → one file, easy encrypted backups, zero ops
- **Drizzle + better‑sqlite3** → fast, typed queries without ORM bloat
- **Docker Compose** → reproducible local spin‑up; secrets handled properly

- Node.js ≥ 20.x
- pnpm ≥ 9.x
- React 19, Vite 6, Tailwind 5
- Fastify 5, Drizzle latest, better‑sqlite3‑multiple‑ciphers latest