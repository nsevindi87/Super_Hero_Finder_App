## Super Hero App

A simple React + Vite app that lets you search superheroes, view details, and manage favorites. It uses the SuperHero API, includes search UX states, and persists favorites in localStorage.

## Features

- Search heroes by name and display a results grid
- Hero detail view with power stats and biography info
- Favorites list with live count and persistence
- Fast page navigation with React Router
- Clean UI with SCSS styling

## Tech Stack

- React + TypeScript
- Vite
- React Router
- SCSS
- Axios

## Getting Started

1) Install dependencies:

```bash
npm install
```

2) Create an `.env` file in the project root and add your API config:

```bash
VITE_HERO_API_BASE=https://superheroapi.com/api
VITE_HERO_API_KEY=YOUR_API_KEY
```

3) Run the app:

```bash
npm run dev
```

## How It Works

1) The search input on the Heroes page calls the context `fetchHeroes` function.
2) The API returns a list of heroes, which is stored in context and shown in the grid.
3) Clicking a hero navigates to the detail view and stores the selected hero in context.
4) Clicking the star toggles favorite status. Favorite IDs are saved in localStorage.
5) The Favorites page loads hero data by ID and shows a live counter.

## Project Structure

```text
.
├── public
│   └── assets
├── src
│   ├── components
│   │   ├── FavouritesPage
│   │   ├── HeroDetail
│   │   ├── HeroesPage
│   │   ├── Layout
│   │   │   ├── Header
│   │   │   └── Footer
│   │   └── StartPage
│   ├── context
│   │   └── InfoContext.tsx
│   ├── styles
│   │   └── _variables.scss
│   ├── App.tsx
│   ├── main.tsx
│   └── index.scss
├── index.html
├── package.json
└── vite.config.ts
```

## Scripts

- `npm run dev` - Start the dev server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build

## Notes

- The app requires a valid API key for the SuperHero API.
- Favorites are persisted locally; clearing browser storage resets them.

## Project Story (Client-Friendly)

### What Was Done, Why, and Rough Timing

- Discovery (0.5h): Clarified the core UX—search, details, and favorites—with a lightweight layout that keeps focus on the heroes.
- Architecture (0.5h): Chose React + context for shared hero state and search; simple routing for clear page boundaries.
- Core Features (2h): Implemented search flow, hero cards, detail view, and favorites toggle with persistence.
- UX Polish (1h): Added empty states, loading cues, and a fixed footer to avoid layout shifts.
- QA Pass (0.5h): Verified navigation, search behavior, and favorites updates across pages.

### Constraints, Decisions, and Planning

- Constraint: API access needs a key; configuration moved to `.env`.
- Decision: Keep search state in context so returning to the list preserves the last query.
- Plan: Build the minimal flow first (search → details), then add favorites and polish.

### Why This Tech Stack?

- React + TypeScript: Fast UI iteration with type safety and predictable component structure.
- Vite: Instant dev server and quick builds.
- SCSS: Flexible styling with variables and nesting.
- React Router: Simple, readable routing for multi-page UX.
- Axios: Clean API calls with consistent error handling.

### Project Enhancements Added

- Persistent favorites in localStorage
- Favorites counter on the list page
- Footer component with fixed positioning
- Search state preserved when revisiting the heroes list

### Assumptions and Clarifications

- “Favorites” are defined as heroes a user explicitly stars; stored by hero ID.
- Search results are scoped to the current query and replace previous results.
- If the user clears search via the logo, results and query are reset.

### Status at the End

- Core features complete: search, details, favorites, routing, and UI polish.
- Ready for demo and light production use after API key setup.

### Sketches

- No formal sketches created; layout decisions were made directly in CSS during implementation.

### Areas for Improvement

- Add pagination or infinite scroll for large result sets.
- Improve offline states and error messaging.
- Add tests for context and UI interactions.
- Add accessibility audit for keyboard navigation and focus states.
