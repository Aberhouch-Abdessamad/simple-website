# SAFECORE — Engineering Protection. Powering Innovation.

Premium bilingual (EN/FR) industrial technology website with real-time 3D product experiences,
for three solutions: **Fire Hydrant Protection**, **Microwave Components** and **Leak Detection**.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Three.js / React Three Fiber / drei ·
GSAP ScrollTrigger · Framer Motion · Lucide · Laravel REST API (drop-in in `backend/laravel`).

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: API + site URL
npm run dev
```

`npm run build` produces `dist/`. As a single-page app, the host must rewrite unknown paths to
`index.html` (e.g. Nginx `try_files $uri /index.html;`, Apache `FallbackResource /index.html`).

| Variable            | Purpose                                                                    |
| ------------------- | -------------------------------------------------------------------------- |
| `VITE_API_BASE_URL` | Laravel API base (e.g. `https://api.example.com/api`). Empty → forms show a clear "not connected" error; no fake success. |
| `VITE_SITE_URL`     | Public site URL → canonical/OG URLs and `sitemap.xml` generation at build. |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — cinematic 3D hero, solutions, 3D product lab, industries, philosophy, FAQ |
| `/solutions` | Solutions overview |
| `/solutions/fire-hydrant-protection` | Fire hydrant protection (exploded 3D architecture) |
| `/solutions/microwave-components` | Microwave components (waveguide line 3D lab, TE10 diagram) |
| `/solutions/leak-detection` | Leak detection (3D network with leak + remote shut-off simulation) |
| `/industries` | Five industries, each with its own composition |
| `/about` | Company presentation with editable placeholders |
| `/contact` | Contact information placeholders + validated inquiry form |

## Project structure

```
src/
  config/        routes (single source, also used for the sitemap) and env access
  content/       ALL website copy — en/ and fr/ with identical typed structure (types.ts)
    company.ts   real contact data goes here (null = shown as a marked placeholder)
  i18n/          language provider (EN/FR, persisted, sets <html lang>)
  lib/           API client, hooks, GSAP & motion helpers, WebGL detection
  components/
    layout/      header (dropdown, mobile menu, language switcher), footer
    ui/          buttons, reveal/text-mask animations, FAQ, spec table, status badges
    sections/    reusable page sections (hero, process, applications, diagrams…)
    three/       DOM side of 3D: lazy scene mounting, product lab UI, fallbacks
    forms/       inquiry form (validation, loading, success, error states)
  three/         WebGL only: materials, procedural models, scenes (code-split)
  pages/         one lazy-loaded module per route
backend/laravel/ Laravel files for POST /api/inquiries (see its README)
```

## Content & accuracy rules

* Copy is separated from components. To edit text, change `src/content/{en,fr}/*.ts` —
  TypeScript enforces that both languages keep the same structure.
* Product statements derived from the solution concept carry `status: 'confirm'` and are rendered
  with a visible **“To be validated”** badge. Remove the flag once SAFECORE has confirmed them.
* Specification rows without a `value` display **“Requires technical confirmation”**. Never fill
  them without official documentation.
* Company facts (history, certifications, team, references) are deliberately placeholders.

## 3D

All models are procedural Three.js geometry built to be technically coherent (hydrant with
below-ground valve chamber, WR-90-proportioned waveguide line with shim/joint/load, monitored
supply with pulse meter, module and motorised valve). Scenes:

* are code-split and mounted only near the viewport (three.js is not in the initial bundle);
* unmount off-screen to limit WebGL contexts; the product lab stays mounted to keep its state;
* use a procedural environment map (no external HDR download);
* fall back to a labelled technical drawing when WebGL is unavailable;
* respect `prefers-reduced-motion` (no intro dolly, auto-rotation or floating).

To replace a procedural model with a production GLB later, load it with drei's `useGLTF` inside
the matching component in `src/three/models/` and keep the hotspot ids used in the content files.

## Backend

See `backend/laravel/README.md`. The frontend sends `POST {VITE_API_BASE_URL}/inquiries` and maps
Laravel 422 validation errors back onto form fields. `src/lib/api.ts` lists the endpoints prepared
for a future CMS (products, industries, FAQs, documents).
