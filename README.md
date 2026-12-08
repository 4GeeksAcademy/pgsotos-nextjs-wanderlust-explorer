# Wanderlust Explorer

Experiences explorer for Wanderlust Labs, a travel-tech startup. Users browse 100 experiences, search and filter them, share a pre-filtered link, and keep a list of favorites.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS. There is no backend: the data is a local TypeScript array and favorites live in React state (no persistence).

## Pages

| Route | What it does |
|---|---|
| `/` | Home with a hero and a button to the explorer |
| `/experiences` | All experience cards with a title search and category and destination filters |
| `/experiences/[id]` | Full detail of one experience, read from the local dataset |
| `/favorites` | The experiences marked with the heart |
| `/profile` | Mock user and the number of saved favorites |

Search and filters live in the URL, so this link opens a pre-filtered view:

```
/experiences?search=sail&category=Adventure&destination=Croatia
```

`destination` accepts a country (`Croatia`) or a city (`Split, Croatia`).

## Run it

Developed and tested on Node 24. `npm run validate:data` relies on Node's native TypeScript type stripping, so use a recent Node (24 recommended).

```bash
npm install
npm run dev            # http://localhost:3000
npm run lint
npm run build
npm run validate:data  # checks the 100-experience dataset
```

## How it works

- **Search:** matches the title with a case-insensitive regex. The term is escaped first, so characters such as `(` or `[` never throw (`src/lib/filterExperiences.ts`).
- **Filters:** category and destination are independent and combine with the search (AND).
- **URL state:** `useFilters` reads `search`, `category` and `destination` with `useSearchParams` and writes them with `router.replace`. The input updates immediately and the URL receives the debounced value. Invalid values in the URL are ignored.
- **Favorites:** one `useState` in `FavoritesProvider`, mounted in the root layout so it survives client-side navigation. The views (`ExplorerView`, `FavoritesView`) read it and pass `isFavorite` and `onToggleFavorite` down as props to the cards. The Navbar, the detail page and the profile read it from context directly. No state library.
- **Data:** `src/data/experiences.ts` holds 100 AI-generated experiences. `scripts/validate-experiences.ts` checks ids, categories, destinations, prices, ratings and placeholders.

## Project structure

```
src/
  app/          routes (/, /experiences, /experiences/[id], /favorites, /profile)
  components/   one component per file
  context/      favorites context
  data/         experiences dataset
  hooks/        useFilters, useFavorites
  lib/          pure helpers (filtering, lookup)
  types/        Experience and Category
public/placeholders/   one SVG per category
scripts/               dataset validation
context.md             brief, data model and decisions
plans/                 stage board used while building
```

## Design References

The look follows real discovery interfaces that use clean cards, a prominent search and quick filters:

- **[Airbnb Experiences](https://www.airbnb.com/s/Barcelona--Spain/experiences)**: a hero with a floating search card (location, date, one clear button) over a large image, and generous type. It inspired the Home hero and the clear call to action.
- **[GetYourGuide](https://www.getyourguide.com/barcelona-l45/)**: on mobile, a search bar on top, a row of filter chips, a result count line ("500+ results") and compact cards with a small meta line (city, duration), a badge and a heart in the corner. It inspired the filter bar, the result count and the card content.
- **[Airbnb](https://www.airbnb.com/)**: rounded cards with the photo first, a heart over the image, and title, rating and price underneath. It inspired the card layout and the favorite toggle.

I looked at Airbnb Experiences on desktop and mobile, and GetYourGuide and Airbnb on mobile. I reused the ideas, not their assets.

## Known limitations

- Favorites are not persisted: a page reload clears them (out of scope by design).
- An unknown experience id (`/experiences/999`) shows a "not found" view but the HTTP status is 200, because with Cache Components `notFound()` runs after the page shell is streamed.
- Images are local SVG placeholders, one per category.
- `router.replace` keeps filter changes out of the browser history, so Back leaves the explorer instead of undoing a filter.

## Process

The work was planned in stages on a kanban board (`plans/wanderlust-explorer.md`), one commit per stage, with a code review before delivery.
