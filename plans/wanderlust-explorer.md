# Wanderlust Explorer (Next.js)

Source: ai-engineering-syllabus/content/projects/nextjs-wanderlust-explorer/README.es.md
Last updated: 2026-12-07

## Stage 0 — Repo and context
Output: public repo, gitflow branches, `context.md`, `plans/wanderlust-explorer.md`
Commit: 325454d docs: add context.md and kanban plan for stage 0

### To do

### Doing

### Done
- [x] T0.1 Create the public GitHub repo and gitflow branches — `gh repo view` reports PUBLIC; `git branch` lists `develop`, `feature/wanderlust-explorer`, `main`; nothing pushed yet
- [x] T0.2 Write `context.md` — sections User, Pages (5 routes), Data model, Behaviour rules, Main components, Decisions
- [x] T0.3 Create the board and start the dashboard — `GET /api/plans` lists `wanderlust-explorer`, `"warnings":[]`, http://127.0.0.1:3500/

## Stage 1 — Setup and types
Output: Next.js project with `src/` layout, `Experience` interface, base folders
Commit: pending

### To do

### Doing

### Done
- [x] T1.1 Scaffold with `create-next-app` — `create-next-app@16 --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm` run in a scratch dir (the tool rejects folders with `context.md`/`plans/`) and copied in; no starter template. next 16.5.1, react 19.3.1, tailwindcss 4.3.3; alias `@/*` maps to `./src/*`
- [x] T1.2 Verify the dev server — `npm run dev -p 3100` returned HTTP 200 on `http://localhost:3100/`; process stopped by PID, port 3100 free
- [x] T1.3 Create base folders — `ls -d src/app src/components src/hooks src/data src/types` lists all five (empty ones are not tracked by git until they get files)
- [x] T1.4 Define `interface Experience` — `src/types/experience.ts` has the interface with 8 fields, `Category` union derived from the `CATEGORIES` tuple; `npx tsc --noEmit` exit 0
- [x] T1.5 Pass lint and build — `npm run lint` exit 0, `npm run build` exit 0

## Stage 2 — Dataset
Output: `src/data/experiences.ts` with 100 experiences
Commit: pending

### To do
- [ ] T2.1 Generate 100 typed experiences — `experiences` is `Experience[]` with length 100
- [ ] T2.2 Cover the five categories — Adventure, Culture, Food, Wellness and Nature each appear at least 10 times
- [ ] T2.3 Vary destinations — at least 15 distinct "City, Country" values, each used at least once
- [ ] T2.4 Validate data integrity — script checks unique ids, non-empty fields, price greater than 0, rating between 0 and 5
- [ ] T2.5 Add local placeholders — one SVG per category in `public/` referenced by `imageUrl`
- [ ] T2.6 Pass lint, tsc and build — all exit 0

### Doing

### Done

## Stage 3 — Shell, Home, Profile and favorites state
Output: layout with Navbar, `/`, `/profile`, favorites provider
Commit: pending

### To do
- [ ] T3.1 Favorites state at the shared level — `useState` of ids in a client provider in the layout, survives client-side route changes
- [ ] T3.2 Navbar on every page with active link style — `usePathname`, visible in all 5 routes
- [ ] T3.3 Home with hero and button to `/experiences` — `<Link>` navigation
- [ ] T3.4 Profile page with mock user and favorites count — count updates with favorites state
- [ ] T3.5 Lint, build and viewport check at 375/768/1280 — all exit 0, no horizontal overflow

### Doing

### Done

## Stage 4 — Explorer: search and filters
Output: `/experiences` with search, category and destination filters synced to the URL
Commit: pending

### To do
- [ ] T4.1 `ExperienceCard` with heart toggle — heart reflects favorite state and toggles it
- [ ] T4.2 `SearchBar` with case-insensitive regex on title — special characters escaped, `(` does not throw
- [ ] T4.3 `FilterBar` with category and destination filters — independent and combinable with search
- [ ] T4.4 Search and filters stored in the URL — `useSearchParams` + `usePathname`, query params update on change
- [ ] T4.5 Inputs prefilled from the URL on load — `/experiences?search=...&category=...&destination=...` loads filtered
- [ ] T4.6 Custom hook `useFilters` and `useEffect` — filtering logic in the hook, effect with correct dependencies
- [ ] T4.7 Empty state "No se encontraron resultados" — shown when filters match nothing
- [ ] T4.8 Lint, build and viewport check — all exit 0, `useSearchParams` wrapped in Suspense

### Doing

### Done

## Stage 5 — Detail and Favorites pages
Output: `/experiences/[id]`, `/favorites`
Commit: pending

### To do
- [ ] T5.1 Detail page reads the id from the URL — full content of the experience from the local dataset
- [ ] T5.2 Unknown id handled — clear not-found view
- [ ] T5.3 Update the document title on the detail page — `useEffect` with correct dependencies
- [ ] T5.4 Favorites page — lists only favorited experiences, empty state when none
- [ ] T5.5 Heart on detail and cards stays in sync — toggling in one place updates the other and the profile count
- [ ] T5.6 Lint, build and viewport check — all exit 0

### Doing

### Done

## Stage 6 — Quality, README and review
Output: README with Design References, reviewed code
Commit: pending

### To do
- [ ] T6.1 README with `## Design References` — 2 to 3 real UIs with links and what inspired each
- [ ] T6.2 Responsive and consistent across the 5 pages — 375/768/1280 screenshots reviewed
- [ ] T6.3 Client-side navigation only — no `<a>` for internal routes, no full reload between the 5 routes
- [ ] T6.4 No external state library — `package.json` has no Redux, Zustand or similar
- [ ] T6.5 Run `code-reviewer` on the diff — no critical or high findings left

### Doing

### Done

## Stage 7 — Delivery
Output: public repo with everything merged to `main`
Commit: pending

### To do
- [ ] T7.1 Push branches and open PR to `develop` — developer confirms the push
- [ ] T7.2 Merge to `develop` and then to `main` by PR — `main` and `develop` have identical trees
- [ ] T7.3 Verify delivery — repo is PUBLIC, README and `context.md` visible on `main`
- [ ] T7.4 Update the workspace `AGENTS.md` — project, commits and caveats recorded

### Doing

### Done
