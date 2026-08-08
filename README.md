# NimbusCRM — Landing Page

A custom-designed marketing landing page for NimbusCRM, "the CRM built for small
business owners who live on WhatsApp." Built with React + Vite + Tailwind CSS v4,
fully static, no backend.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs to ./dist
npm run preview   # serve the production build locally
```

## Deploy (pick one — all free)

**Netlify (fastest, no git needed):** run `npm run build`, then drag the `dist`
folder onto app.netlify.com/drop. Live in about 20 seconds.

**Vercel:**
```bash
npm i -g vercel
vercel --prod
```
Or import the GitHub repo at vercel.com/new — it auto-detects Vite.

**GitHub Pages:**
```bash
npm run build
npm i -g gh-pages
gh-pages -d dist
```
Then enable Pages in the repo settings (source: `gh-pages` branch).

## Push to GitHub

```bash
git init
git add .
git commit -m "NimbusCRM landing page"
git branch -M main
git remote add origin https://github.com/<your-username>/nimbuscrm.git
git push -u origin main
```

## Design decisions

The palette pairs a deep forest-ink (#14261E) with warm parchment (#F1EEE3)
and a marigold accent (#FF8A3D) instead of the cream-and-terracotta look most
SaaS pages default to — it nods to ledger paper and shop signage, the visual
world small retail businesses actually work in. Headlines run in Bricolage
Grotesque for a confident, slightly unconventional display voice; body copy
uses Inter for readability; IBM Plex Mono marks every data point (prices, lead
scores, timestamps) to reinforce that ledger feel. The signature element is
the hero's WhatsApp thread that plays out on load and resolves into a scored
lead card — a literal dramatization of "chat becomes customer" rather than a
generic stat callout — and the pricing cards continue that same paper-ledger
metaphor with a perforated receipt edge. Motion is deliberately restrained: a
staggered hero sequence, scroll-triggered reveals, and card hover-lift, all
respecting prefers-reduced-motion. With more time I'd add a monthly/annual
pricing toggle, real customer logos, and a short looped screen-recording of
the product inbox in place of the static hero mock-up.

## Stack

React 19, Vite, Tailwind CSS v4, self-hosted variable fonts (Fontsource),
zero runtime dependencies beyond React.
