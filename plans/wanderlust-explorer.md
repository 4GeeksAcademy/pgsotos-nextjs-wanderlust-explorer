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
Commit: 502980a chore: scaffold Next.js 16 project with src layout and Experience type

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
Commit: 3344492 feat: add 100-experience dataset with validation script and placeholders

### To do

### Doing

### Done
- [x] T2.1 Generate 100 typed experiences — `experiences` is `Experience[]`; `node -e` import prints `length 100`; 7 sampled items read as real, distinct experiences (Bangkok palace walk, Adriatic sailing from Split, Dubrovnik sea kayak)
- [x] T2.2 Cover the five categories — `npm run validate:data` prints Adventure 20, Culture 20, Food 20, Wellness 20, Nature 20
- [x] T2.3 Vary destinations — validator prints 25 distinct "City, Country" values, 4 items each; Croatia has Split, Dubrovnik and Hvar (12 items); 2 titles contain "sail", 8 contain regex-special characters
- [x] T2.4 Validate data integrity — `scripts/validate-experiences.ts` exits 0 on the real data; the agent's negative test on a broken copy (duplicate id, price 3800) exited 1 with 3 problems printed
- [x] T2.5 Add local placeholders — `public/placeholders/{adventure,culture,food,wellness,nature}.svg` exist; every `imageUrl` is `/placeholders/<category>.svg` and the validator checks the file exists
- [x] T2.6 Pass lint, tsc and build — `npm run lint` exit 0, `npx tsc --noEmit` exit 0, `npm run build` exit 0

## Stage 3 — Shell, Home, Profile and favorites state
Output: layout with Navbar, `/`, `/profile`, favorites provider
Commit: fb1bef3 feat: add app shell with navbar, home, profile and favorites state

### To do

### Doing

### Done
- [x] T3.1 Favorites state at the shared level — `FavoritesProvider.tsx` holds `useState<string[]>` and is mounted in the server `layout.tsx`; `useFavorites` throws outside the provider; no localStorage or state library; the toggle itself is proven in T4.1 when the heart exists
- [x] T3.2 Navbar on every page with active link style — `Navbar.tsx` uses `usePathname`, `aria-current="page"` only on the active link (checked on `/` and `/profile` at 375/768/1280), wrapped in `<Suspense>` for `cacheComponents`; Home to Profile to Home kept a `window` marker (no reload)
- [x] T3.3 Home with hero and button to `/experiences` — `Hero.tsx` renders a `next/link` to `/experiences`; 375px screenshot reviewed; client-side behaviour of this click is not proven yet because the route does not exist (404 forces a full load), re-test in stage 4
- [x] T3.4 Profile page with mock user and favorites count — `ProfileCard.tsx` (Alex Rivera, initials avatar) and `FavoritesSummary.tsx`; 375px screenshot shows "Saved favorites 0" and the Navbar badge 0
- [x] T3.5 Lint, build and viewport check at 375/768/1280 — `npm run lint` exit 0, `npx tsc --noEmit` exit 0, `npm run build` exit 0 (`/` and `/profile` static); `scrollWidth` equals the viewport at 375/768/1280; one h1 per page; no casts, no `any`, no `style={{`, no `<a`; largest file 65 lines

## Stage 4 — Explorer: search and filters
Output: `/experiences` with search, category and destination filters synced to the URL
Commit: b6ae58e feat: add experiences explorer with URL-synced search and filters

### To do

### Doing

### Done
- [x] T4.1 `ExperienceCard` with heart toggle — `ExperienceCard.tsx` + `FavoriteButton.tsx` (sibling of the link, `aria-pressed`, dynamic `aria-label`); lead re-run of `explorer.mjs`: heart flips only its card, Navbar badge 0 to 1 to 0, Profile shows 1 after client-side navigation, stays pressed on return, Space key toggles; favorites passed down as props from `ExplorerView`
- [x] T4.2 `SearchBar` with case-insensitive regex on title — `escapeRegExp` + `filterExperiences` in `src/lib/filterExperiences.ts`; `?search=SAIL` and `?search=sail` both 2 results (expected 2), `?search=(` 5 (expected 5, no throw), `?search=%5B` 0 with empty state
- [x] T4.3 `FilterBar` with category and destination filters — `?category=Adventure` 20, `?destination=Croatia` 12, `?destination=Split, Croatia` 4, `?category=Food&destination=Croatia` 2, all equal to counts computed from the dataset
- [x] T4.4 Search and filters stored in the URL — `useFilters` reads with `useSearchParams` and writes with `router.replace` built from `usePathname`; typing is debounced to `?search=sail`, selects update the URL, empty params are omitted
- [x] T4.5 Inputs prefilled from the URL on load — `?search=sail&category=Adventure&destination=Croatia` loads with all three inputs prefilled and "1 experience"; invalid `?category=Nope` and `?destination=Atlantis` ignored (100 cards, selects on All)
- [x] T4.6 Custom hook `useFilters` and `useEffect` — `src/hooks/useFilters.ts` (113 lines, hook not component) with 2 effects, both with complete dependency arrays, timeout cleanup, no eslint-disable; Back restores inputs and results and the URL stays stable (no rewrite loop)
- [x] T4.7 Empty state "No se encontraron resultados" — shown for `?search=%5B` and a no-match query; "Clear filters" resets inputs, results (100) and URL, also with typed text still pending
- [x] T4.8 Lint, build and viewport check — `npm run lint`, `npx tsc --noEmit`, `npm run build` exit 0 (`/experiences` static, page wrapped in `<Suspense>`); 100 cards at 375/768/1280 in 1/2/4 columns, `scrollWidth` equals viewport, one h1; 36 PASS and 0 console errors in the lead re-run; 375 and 1280 screenshots reviewed; stage 3 carry-over T3.3 now proven: Home hero button reaches `/experiences` with the `window` marker intact

## Stage 5 — Detail and Favorites pages
Output: `/experiences/[id]`, `/favorites`
Commit: a48291f feat: add experience detail and favorites pages

### To do

### Doing

### Done
- [x] T5.1 Detail page reads the id from the URL — async `ExperienceDetailContent` awaits `params` inside `<Suspense>`; lead re-run of `detail.mjs`: 52 PASS, 0 FAIL; `/experiences/1` shows the dataset title, destination, `$38`, rating 4.6 and description; `generateStaticParams` prerenders 100 ids (build lists `/experiences/1`, `/experiences/2` and "+98 more paths")
- [x] T5.2 Unknown id handled — `not-found.tsx` and `notFound()` render "Experience not found" with a link back (`/experiences/999` and `/abc` at 375/768/1280). Known limitation: `curl` returns HTTP 200, not 404, for unknown ids (`next start`, measured by the lead); with Cache Components `notFound()` runs after the shell is streamed, and `dynamicParams = false` is not available; a real 404 would need a `proxy.ts` rewrite, left out of scope
- [x] T5.3 Set the document title on the detail page — `generateMetadata`; `document.title` is `Grand Palace and Wat Pho Early-Morning Walk | Wanderlust Explorer` and the meta description equals the dataset description
- [x] T5.4 Favorites page — `FavoritesView.tsx` lists only favorited cards in the order added (cards 8, 3, 12 appear as 8, 3, 12, status "3 favorites"); `FavoritesEmpty.tsx` shows "You have no favorites yet" with a link to `/experiences`; 1280 screenshot reviewed
- [x] T5.5 Heart on detail and cards stays in sync — `ExperienceActions.tsx` calls `useFavorites` and passes props down to `FavoriteButton`; detail heart gives badge 0 to 1, the card is pressed after client-side navigation, `/favorites` lists it, Profile shows 1; unfavorite on `/favorites` removes the card and the badge returns to 0
- [x] T5.6 Lint, build and viewport check — `npm run lint`, `npx tsc --noEmit`, `npm run build` exit 0 (108 static pages); `scrollWidth` equals viewport at 375/768/1280; one visible h1 per page; Navbar `aria-current` correct on `/`, `/experiences`, `/experiences/5`, `/favorites`, `/profile` (direct and via client navigation); explorer regression 42 PASS and 0 console errors; no casts, `any`, `style={{`, `<a`, eslint-disable; largest new file 55 lines

## Stage 6 — Quality, README and review
Output: README with Design References, reviewed code
Commit: pending

### To do

### Doing

### Done
- [x] T6.1 README with `## Design References` — `README.md` section lists 3 real UIs with links and what inspired each (Airbnb Experiences, GetYourGuide, Airbnb); only pages actually viewed are cited, with the viewports stated (Viator, Klook and Tripadvisor returned HTTP 403 and were not used); the template README was replaced and the 5 unused starter SVGs removed
- [x] T6.2 Responsive and consistent across the 5 pages — `w6.mjs` at 375/768/1280 on `/`, `/experiences`, `/experiences/7`, `/favorites`, `/profile`: `scrollWidth` equals the viewport and exactly one visible h1 in all 15 combinations; screenshots reviewed for home 375, explorer 768, profile 1280
- [x] T6.3 Client-side navigation only — `grep '<a[ >]' src` finds none; a `window` marker survived hero to explorer, card to detail, Navbar to favorites, Navbar to profile and brand to home
- [x] T6.4 No external state library — `package.json` dependencies are `next`, `react`, `react-dom` only; grep for redux, zustand, jotai, recoil, mobx and valtio finds nothing; no `localStorage` in `src`
- [x] T6.5 Run `code-reviewer` on the diff — 0 critical, 0 high, 3 medium, 13 low; 12 of 12 checklist items PASS. Fixed: M1 (stale-write race, new `usePendingSearch.ts`), M2 (`useCallback`/`useMemo` in the provider, `memo` on the card; typing "sai" went from 588 to 10 card renders), L1, L2, L5, L6, L7, L9, L10 and L13 (`context.md`). Accepted and documented: M3 (back link drops filters), L3, L4, L11, L12. Lead re-check: `npm run lint`, `npx tsc --noEmit`, `npm run build` exit 0; regression scripts `explorer.mjs` 42 PASS, `detail.mjs` 52 PASS, `race.mjs` 17 PASS, 0 console errors; no `as`, `any`, `console.`, `eslint-disable`. Caveat: the M1 race could not be reproduced on the old code, so `race.mjs` guards against regressions but does not prove the original bug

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
