# ดีไหม | DeeMai

A bilingual (Thai / English) decision-maker web app built with TanStack Start, Intlayer, Tailwind CSS (Catppuccin), Takumi OG image generation, and Cloudflare Workers.

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) (React 19, Vite 8)
- **i18n:** [Intlayer](https://intlayer.org/) (`en` default, `th` via `/{-$locale}` routes)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + `@catppuccin/tailwindcss` (Macchiato)
- **OG Images:** `takumi-js` at `/og-image`
- **PWA:** `vite-plugin-pwa` manifest + custom Service Worker (`public/sw.js`)
- **Runtime / Deploy:** [Cloudflare Workers](https://workers.cloudflare.com/) (`wrangler`)

## Getting Started

```bash
bun install
bun run dev
```

Runs the dev server on `http://localhost:3000`.

## Scripts

```bash
bun run dev       # Start Vite dev server (port 3000)
bun run build     # Build client & SSR bundles
bun run preview   # Preview production build
bun run lint      # Run ESLint
bun run format    # Format with Prettier and fix ESLint issues
bun run check     # Check formatting with Prettier
bun run deploy    # Build and deploy to Cloudflare Workers
```

## Project Structure

```text
public/
  favicon.png                # App icon (640x640)
  sw.js                      # Network-first Service Worker
src/
  components/                # Navbar, LocaleSwitcher, LocalizedLink, Footer (PWA install)
  modules/
    dbs/choices/             # Positive & negative answer pools (en/th)
    hooks/                   # useLocalizedNavigate
    interfaces/              # Choice type definitions
  routes/
    __root.tsx               # Root layout, IntlayerProvider, head/meta/PWA tags
    og-image.tsx             # Dynamic OG image route handler
    {-$locale}/
      route.tsx              # Locale prefix validation
      index.tsx              # Landing page
      random.tsx             # Decelerating random answer picker
```
