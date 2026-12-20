# Filipino Life Simulator — Stage 1

A mobile-first, offline-capable browser prototype for a challenging Filipino life simulation.

## Stage 1 features
- Randomized Filipino character generation
- Random Philippine birthplace and region
- Random household background and family circumstances
- Randomized parents, occupations, and sibling count
- Starting character attributes
- Local save on the current browser/device
- Responsive layout for phones and desktops

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run in GitHub Codespaces or Termux

```bash
npm install
npm run dev
```

Open the local/forwarded port shown by Vite (normally 5173).

## Production build

```bash
npm run build
npm run preview
```

## Important notes
- This is a Stage 1 prototype, not the complete simulation.
- The random data is fictional and illustrative. Household income bands and character details are not official Philippine statistics.
- The browser save uses localStorage for this first milestone. Later stages should migrate to IndexedDB and add multiple save slots, versioned saves, and export/import.
- Google Fonts are optional styling; the game logic itself does not require an internet connection.
- Do not deploy real personal information in test saves.

## Planned architecture
- `src/systems/` — age, event, family, education, career, finance, health, migration, and world systems
- `src/data/` — locations, occupations, education paths, prices, and event definitions
- `src/storage/` — IndexedDB, save slots, import/export
- `src/ui/` — screens and reusable interface components
