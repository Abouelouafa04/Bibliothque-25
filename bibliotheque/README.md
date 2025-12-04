# Gestion Du Bibliotheque — Web Application

React + Vite + TypeScript web application for a modern library management system.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Available Scripts

- `npm run dev` — Start Vite dev server with hot reload (http://localhost:5173)
- `npm run build` — Build for production (output in `dist/`)
- `npm run preview` — Preview production build locally

## Project Structure

```
src/
├── App.tsx (main component & state management)
├── index.tsx (entry point)
└── components/
    ├── Header.tsx
    ├── HomePage.tsx
    ├── BooksLibrarySection.tsx
    ├── MyLoansPage.tsx
    ├── FavoritesPage.tsx
    ├── QRScannerModal.tsx
    └── ... (other UI components)
```

## Tech Stack

- **React** ^19.2.0 — UI library
- **Vite** ^6.2.0 — Build tool & dev server
- **TypeScript** ~5.8.2 — Type safety
- **Tailwind CSS** (CDN) — Utility-first styling

## Features

- Browse library books catalog
- Manage book loans (borrow, return, extend)
- Personal favorites / wishlist
- QR scanner for quick book borrowing
- Dark mode toggle
- Responsive mobile-friendly design

## Notes

- Tailwind CSS is loaded via CDN (see `index.html`) for rapid development. For production, consider migrating to a local PostCSS setup.
- Environment variables (if needed) can be defined in `.env` or `.env.local`.
- This is a frontend-only demo. Backend/API integration can be added as needed.
