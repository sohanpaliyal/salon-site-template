# Salon Website Template

A fast, SEO-ready landing page for salons, beauty parlours and nail studios.
Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**, fully static, so it deploys free on GitHub Pages (or Vercel).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (static)
```

## Make a demo for a new client (about 10 minutes)

1. Open **`src/config/business.ts`** and change: name, city, phone, WhatsApp number,
   rating, review count, address, hours, services and prices, and the Google listing link.
2. Drop their photos (from their Google listing or Instagram, with permission) into
   `public/images/` and set the paths in the config.
3. Paste 1–3 real Google reviews into `reviews` (or leave it empty to show the rating only).
4. Set `seo.siteUrl` to the real domain before going live.
5. Push to `main`. GitHub Actions type-checks, builds and deploys it to GitHub Pages
   automatically. Share the link in your pitch.

Anything in `[brackets]` is a placeholder. Replace it before showing the client.

## CI/CD

`.github/workflows/deploy.yml` runs on every push and pull request to `main`:

- **Pull requests:** install, type-check and build. A broken change fails the check before it merges.
- **Push to `main`:** the same checks, then the static export in `out/` is deployed to GitHub Pages.

The workflow sets `NEXT_PUBLIC_BASE_PATH` (the `/repo-name` part of the Pages URL) and
`NEXT_PUBLIC_SITE_URL` (used for the sitemap and canonical tags) automatically.
To build the Pages version locally:

```bash
NEXT_PUBLIC_BASE_PATH=/salon-site-template npm run build   # output in ./out
```

## What's built in

- Every "Book" button opens WhatsApp with a pre-filled message, plus a floating WhatsApp button.
- Google `BeautySalon` structured data (rating, address, hours, phone) for richer search results.
- Title, description, Open Graph tags, `sitemap.xml` and `robots.txt` generated from the config.
- Embedded Google Map of the address (no API key needed).
- Responsive down to 360px, keyboard-accessible menu, reduced-motion support.
- Fonts: Gloock (headings) + Lexend (body) via `next/font`, self-hosted at build time.

## Structure

```
src/config/business.ts   <- the only file you edit per client
src/app/                 layout (SEO, fonts, schema), page, sitemap, robots, icon
src/components/          Navbar, Hero, Services, Trust, Experience, Reviews, Visit, Footer
public/images/           client photos
```

## Reusing for other niches

Barbers, gyms, dental clinics and auto shops use the same structure: copy this folder,
change the copy in `business.ts`, the trust icons in `Trust.tsx`, and the schema `@type`
in `layout.tsx` (`BarberShop`, `ExerciseGym`, `Dentist`, `AutoRepair`).
