# Catalyst Coaching — Landing Page (Tailwind)

React + Vite + Tailwind CSS landing page for a nervous system–informed coaching practice.

## Quick start (local)

```bash
npm install
npm run dev
```

Open http://localhost:5173 to view.

## Importing into Bolt.new

1. Drag the entire zip onto bolt.new — it will detect Vite + React + Tailwind and run automatically.
2. The dev server will start in your browser within 30 seconds.

## Importing into Lovable.dev

1. Click "Import from ZIP" on the dashboard.
2. Lovable will detect the Tailwind config and set everything up.

## What to customize

- `src/components/LandingPage.jsx` — all copy and content
- `tailwind.config.js` — colors and fonts (custom theme already extended)
- `mailto:hello@catalystcoaching.com` — replace with your real email or Calendly link
- Footer location — currently "Vancouver, BC"

## Custom theme

The Tailwind config already extends with custom colors:

- `cream`, `warm-white`, `ink`, `ink-soft`, `ink-muted`
- `accent` (brown), `accent-light`, `accent-pale`
- `teal`, `teal-light`, `teal-pale`

And custom fonts:
- `font-serif` → Cormorant Garamond
- `font-sans` → DM Sans

You can use these as standard Tailwind classes anywhere, e.g. `bg-cream text-ink font-serif`.
