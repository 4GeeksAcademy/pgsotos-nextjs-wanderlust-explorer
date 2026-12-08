# Context: Wanderlust Explorer

Mini-brief for the MVP of an experiences explorer built with Next.js 16, React, TypeScript and Tailwind CSS (App Router). Wanderlust Labs is a travel-tech startup that lets people discover and save unique experiences around the world, from food tours in Bangkok to sailing routes on the Adriatic.

There is no backend: data is a local TypeScript array of 100 AI-generated experiences, and favorites live in React state only (no persistence).

## User

A traveller planning a trip who wants to browse many experiences, narrow them by name, category and destination, share a pre-filtered link with a friend, and keep a short list of favorites to compare later.

## Pages

| Route | Purpose |
|---|---|
| `/` | Home: hero section with a button that navigates to `/experiences` |
| `/experiences` | Explorer: grid of all cards, search bar, category and destination filters. Search and filters live in the URL and prefill the inputs on load |
| `/experiences/[id]` | Detail: full information of one experience, read from the local dataset by id |
| `/favorites` | Favorites: only the experiences the user marked with the heart |
| `/profile` | Profile: static mock user and the number of saved favorites |

A shared `Navbar` appears on every page and highlights the active link.

## Data model

`Experience`: `id`, `title`, `description`, `category` (`Adventure` | `Culture` | `Food` | `Wellness` | `Nature`), `destination` ("City, Country"), `price`, `rating`, `imageUrl`.

## Behaviour rules

- **Search:** matches the experience title with a case-insensitive regex. User input is escaped first so characters like `(` do not throw.
- **Filters:** category and destination work independently and combine with the search (logical AND).
- **URL as state:** `/experiences?search=sail&category=Adventure&destination=Croatia` loads already filtered with prefilled inputs.
- **Empty state:** the explorer shows "No se encontraron resultados" when nothing matches.
- **Favorites:** a top-level `useState` holds favorite ids. It lives in a client component in the root layout so it survives client-side navigation, and is shared through React's built-in Context. No external state library.

## Main components

- `Navbar`: links to the five routes, active style from `usePathname`.
- `ExperienceCard`: image placeholder, title, destination, price, rating and heart toggle.
- `SearchBar`: controlled text input bound to the `search` query param.
- `FilterBar`: category and destination selectors bound to their query params.
- `ExperienceGrid`: responsive grid of cards with the empty state.
- Hooks: `useFilters` (filtering logic and URL sync) and a favorites hook over the shared provider.

## Decisions

- **Placeholders:** `imageUrl` points to local SVG files per category in `public/`, so the app has no external image dependency.
- **`useSearchParams`:** components that read it are wrapped in `<Suspense>`, as Next.js 16 requires for the build to pass.
- **Language:** the UI and docs are in English, except the empty-state message, which the assignment gives in Spanish.
- **Out of scope:** persistence (`localStorage`), a real backend and deployment (Vercel is optional).

## Implemented as (notes on the decisions above)

- **Favorites hand-off:** the state is created once in `FavoritesProvider` and shared with Context. `ExplorerView` and `FavoritesView` read it and pass `isFavorite` and `onToggleFavorite` down as props through the list to `ExperienceCard` and `FavoriteButton`. The Navbar badge, the detail page toggle (`ExperienceActions`) and the profile summary read the context directly because they sit outside those views.
- **Destination filter:** accepts a country or a city (`destination=Croatia` matches every Croatian city), because the PM's example URL uses a country.
- **Invalid URL values:** an unknown category or destination is ignored by both the inputs and the results. The invalid parameter stays in the address bar until the next filter change.
- **Detail page:** the document title comes from `generateMetadata`. "Back to experiences" links to `/experiences` without the previous filters.
- **Unknown id:** `/experiences/999` renders a not-found view with HTTP status 200 (Cache Components streams the shell before `notFound()` runs).
- **Effects:** `useEffect` is used in `useFilters` (debounced URL write and following external URL changes).
- **Out of scope:** persistence of favorites (`localStorage`), a real 404 status for unknown ids and deployment.
