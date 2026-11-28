# Samyak’s portfolio room

A React 18 portfolio built with Vite, React Router, Framer Motion, and Tailwind CSS. The room artwork is inline SVG and CSS; each section remains real HTML at its own route.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` for the production bundle and `npm run preview` to serve it locally.

## Edit portfolio content

Update the plain JavaScript data in `src/data/`:

- `site.js`: bio, quick facts, contact links, resume path, and section descriptions.
- `projects.js`: case studies and earlier projects. Entries marked `priority: 'secondary'` appear after the current projects.
- `experience.js`, `skills.js`, and `openSource.js`: the timeline, grouped skills, and contribution cards.
- `room.js`: short room hints.

Put project screenshots in `public/images/` and reference them with a root path such as `/images/project.webp`. Prefer WebP images resized to the rendered card size. Existing screenshots are WebP and are loaded lazily and decoded asynchronously. Original screenshots are retained in `src/assets/originals/`.

## Swap the artwork

- Replace `src/assets/me.webp` and `public/images/port-pfp.webp` with the optimized owner portrait; the original JPEG is retained as `src/assets/me.jpg`.
- Edit or replace the small SVG object components in `src/scenes/objects/`.
- Edit `src/scenes/Door.jsx` and `src/scenes/doodles/` for the landing illustration.
- Keep section coordinates in `src/scenes/hotspots.js` aligned with the 1600 × 900 room viewBox.
- Palette and semantic day/night colors live in `src/styles/tokens.css`.

## Contact form

The contact page submits to Formspree when `VITE_FORMSPREE_ENDPOINT` is set. Create `.env.local`:

```sh
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

Add the same variable in the hosting provider’s environment settings. Without it, the page shows the direct email option.

Add the final résumé PDF at `public/resume.pdf` to activate the existing résumé download links.

## Deploy to Vercel

Import the repository in Vercel and use the Vite defaults: build command `npm run build`, output directory `dist`. Add `VITE_FORMSPREE_ENDPOINT` if the message form should send. After selecting the deployment domain, replace `example.com` in `index.html`, `public/sitemap.xml`, and `public/robots.txt`; set a matching canonical and social preview URL. The Vite SPA fallback serves deep links directly without an extra rewrite configuration.
