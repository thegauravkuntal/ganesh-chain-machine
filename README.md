# Ganesh Chain Machine — Frontend Demo

A modern, industry-specific website demo for **Ganesh Chain Machine**, a Rajkot-based
manufacturer of automatic chain making machines, industrial chains, conveyor systems,
sprockets and lifting equipment.

Built as a fast, animated, mobile-first single-page application with an enquiry-focused
user journey and a printable project proposal.

## Tech stack

- React 19 + Vite 8
- Tailwind CSS 4 (`@tailwindcss/vite`)
- React Router 7
- Framer Motion (section and page animations)
- Lucide React icons

## Quick start

```bash
npm install
npm run dev
```

Open **http://localhost:5173**.

The backend is optional for browsing the demo. To enable real enquiry storage, start the
backend on port 5000 (see `../backend/README.md`) — Vite proxies `/api` automatically.

### Build & preview

```bash
npm run build
npm run preview
```

### Other scripts

```bash
npm run lint
```

## Pages & routes

| Route | Page |
| --- | --- |
| `/` | Homepage — hero slider, categories, featured products, banners, about, why choose us, gallery, testimonials, enquiry |
| `/products` | Product catalogue with category filter, search and sorting |
| `/products/:slug` | Product detail with specs, applications, related products and quote form |
| `/gallery` | Filterable factory gallery with full-screen lightbox |
| `/about` | Company profile, mission, timeline, infrastructure and leadership |
| `/contact` | Contact details, Google Map, WhatsApp and enquiry form |
| `/login` | Dealer/client portal demo (front-end only) |
| `/proposal` | Printable project proposal and cost estimate (**Print / Save as PDF**) |
| any other | Custom 404 page |

## Key features

- Sticky top bar + navbar with mobile menu
- Auto-playing hero slider with progress indicator
- Live product search overlay
- Enquiry cart (multi-product selection) persisted in `localStorage`
- WhatsApp click-to-chat on every product, the cart and contact pages
- Enquiry form posting to `/api/enquiries` with a demo-safe fallback
- Scroll animations, hover interactions and page transitions
- Per-page SEO titles and organization JSON-LD
- Print-optimised proposal page
- Fully responsive from 390 px mobile to desktop

## Project structure

```
src/
  components/
    cart/         Cart drawer
    forms/        Enquiry form
    home/         Hero slider + homepage sections
    layout/       Top bar, navbar, footer, layout, WhatsApp button, toasts
    products/     Product card + search overlay
    ui/           Logo, reveal helpers, social icons, section headings
  context/        Cart and toast providers
  data/           Products, categories, gallery, testimonials, site details
  hooks/          usePageTitle
  pages/          Route pages
  App.jsx         Routes
  main.jsx        Providers + router
  index.css       Tailwind theme and shared utilities
```

## API configuration

In development, `/api/*` is proxied to `http://localhost:5000` (see `vite.config.js`).

For production, create `.env`:

```
VITE_API_URL=https://your-backend-url.com
```

## Demo notes

- **Contact details, GSTIN, social links and leadership names are placeholders.** Replace
  them in `src/data/site.js` and `src/pages/About.jsx` with the client's real information.
- **Photographs are royalty-free Unsplash images** used for demonstration only. Replace
  them with the client's own machine and factory photography. Credits are listed in
  `public/images/README.txt`.
- **Prices are indicative** and shown for catalogue demonstration. Final pricing must come
  from the client's sales team.
- **Login is a UI demo** — any email and a password of 6+ characters works. No credentials
  are stored or transmitted.
- **The cart is an enquiry cart**, not a payment checkout. It generates a WhatsApp or form
  enquiry for a combined quotation.
- Build the proposal PDF from `/proposal` using the **Print / Save as PDF** button.

## Deployment

The production build is a static SPA in `dist/`. Host it on any static host (Netlify,
Vercel, Hostinger, cPanel) and configure a rewrite to `index.html` for client-side routes.
Set `VITE_API_URL` to the deployed backend URL before building.
