# Tarot App

A React + Vite client side tarot reading app with spread selection, card library browsing, and modal card details.

## Prerequisites

- Node.js 18+ (Node 22 is known to work)
- npm 9+

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the URL shown in your terminal (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` starts the app in development mode with hot reload.
- `npm run build` creates a production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.

## Project Structure

- `src/App.jsx`: app entry shell and high-level screen flow.
- `src/tarot.js`: tarot cards and spread data.
- `src/components/`: UI for spread selection, card library, layouts, and modal.
- `src/hooks/`: app behavior hooks (flow state and star canvas).
- `src/styles/components/`: component-specific Sass styles.

## Validate Before Commit

```bash
npm run lint
npm run build
```

## Tech Stack

- React 18
- Vite 5
- Sass
- ESLint
