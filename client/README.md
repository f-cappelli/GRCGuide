# GRCGuide Client

React (Vite) frontend for GRCGuide. Lets you search the NIST SP 800-37r2 glossary and study terms in a flashcard mode.

## Development

The dev server proxies `/api` requests to the backend at `http://localhost:3001` (see `vite.config.js`). Start the server first:

```bash
cd ../server
npm install
npm run dev
```

Then in another terminal:

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`).

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint

## Configuration

Set `VITE_API_BASE_URL` to point the client at a different API base URL (defaults to `/api`, relying on the dev proxy or same-origin deployment).
