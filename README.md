# Sevar Digital website

Corporate site built with React, Vite, Tailwind CSS and framer-motion.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run lint` | ESLint |
| `npm run build` | Production build in `dist/`, with static HTML for every page |
| `npm run preview` | Serve the production build |

## Where to change things

| What | File |
|---|---|
| Email, WhatsApp, social networks | `src/config/site.js` |
| Services, industries, process, about | `src/data/` |
| Portfolio and planned demos | `src/data/projects.js` |
| Service pages (text, questions, page metadata) | `src/data/service-pages/` |
| Industry pages | `src/data/industry-pages/`, with their `path` in `src/data/industries.js` |
| Page for unknown addresses | `public/404.html` |
| Data protection policy | `src/data/privacy.js` |
| Home metadata and structured data | `src/seo.js` |
| Brand reference | `docs/brand/BRAND.md` |

Do not add prices, client names or metrics without confirmation from the business.

## Pages

Every page is rendered to static HTML at build time by `scripts/prerender.js`, which
also writes the sitemap. To add a service page, add its `path` to
`src/data/services.js` and its content to `src/data/service-pages/`.

Components must render the same on the server and in the browser: no `window` or
random values while rendering.

## Deployment

`Dockerfile` builds the site and serves `dist/` with nginx on port 8080 (settings in
`nginx.conf`). In Dokploy, choose the Dockerfile build type and point the domain to
port 8080. Files outside the list in `.dockerignore` do not reach the image.

`VITE_LEADS_ENDPOINT` is a build argument, not a runtime variable. The Dockerfile already
points it to the CRM.

## Contact form

With `VITE_LEADS_ENDPOINT` the form stores the request in the CRM and then offers
WhatsApp. If the CRM fails, the visitor still gets the WhatsApp link. Without the
variable, as in local development, it opens WhatsApp with the message prefilled. The
payload is in `src/services/leads.js`; the CRM side is migration 012 of `sevar-crm`.

When the policy text changes, change `version` in `src/data/privacy.js`: it is saved
with every request as proof of what was accepted.

The variable is public in the browser bundle. Keep credentials on the server.
