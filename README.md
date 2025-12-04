# Gestion Du Bibliotheque — Root Project

Main project repository. The actual web application is located in the `bibliotheque/` subfolder, which is an independent subproject with its own `package.json`, build, and deployment configuration.

## Project Structure

```
Biblotheque/
├── package.json (root) — for root-level tools only
├── tsconfig.json (root) — shared TypeScript config
├── .gitignore
├── README.md (this file)
└── bibliotheque/
    ├── package.json (independent)
    ├── vite.config.js
    ├── index.html
    ├── src/
    │   ├── App.tsx
    │   ├── index.tsx
    │   └── components/
    └── public/
```

## Development & Build

Navigate to the `bibliotheque/` folder and run commands there:

```powershell
cd bibliotheque

# Development server (hot reload)
npm run dev

# Production build
npm run build

# Preview build locally
npm run preview
```

## Setup (First Time)

```powershell
cd bibliotheque
npm install
npm run dev
```

Then open **http://localhost:5173** (or the port shown in terminal).

## Notes

- **Why separate?** The `bibliotheque/` folder is a self-contained Vite + React + TypeScript project. Having a local `package.json` keeps dependencies isolated and allows independent deployment.
- **Cleanup backup:** Old build artifacts are backed up in `cleanup-backup-TIMESTAMP/` folder for reference.
- **Tailwind CSS:** Uses CDN for quick setup (see `bibliotheque/index.html`). Switch to local PostCSS build when needed for production optimization.
