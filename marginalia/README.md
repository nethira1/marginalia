# Marginalia — mood & reading journal

A journal for what you read or listen to, and how it left you feeling. Every
number, chart, and card in the app is computed from entries you actually log —
nothing is hardcoded demo data.

## Features
- Log books/podcasts with a title, mood before, mood after, and notes
- Dashboard: heatmap, mood trend, streak, and an insight card that compares
  how books vs. podcasts affect your mood (once you've logged enough of each)
- Journal history with real search
- Analytics page with entry-count and mood correlation over time
- Reflections page — a searchable collection built from the notes you write
- Settings that actually persist (saved to `localStorage`)
- All data stored locally via IndexedDB — nothing leaves your machine, no
  account or backend required

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173). If that port
is blocked, run `npm run dev -- --port 3000` instead.

## Build for production

```bash
npm run build
npm run preview
```

## Stack
React 18 + Vite, React Router, Tailwind CSS v4, native IndexedDB for storage,
hand-rolled SVG charts driven by real data.

## Notes on this version
Earlier drafts of the dashboard used placeholder stats, a random heatmap, and
an external image URLs for covers/recommendations/avatars. All of that has
been replaced: every widget now reads from a single `JournalContext` backed
by IndexedDB, empty states show honest "not enough data yet" messaging
instead of fake numbers, and there's no non-functional UI (like the audio
player) that implies a feature that isn't actually built.

## Ideas to extend
- Export entries to CSV/Excel
- Real cover art via a books/podcasts API (with attribution)
- Sync across devices with Firebase instead of IndexedDB
- Tag-based filtering beyond book/podcast
