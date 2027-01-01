# Mounees Kumar R — Portfolio

A single-page portfolio for **Mounees Kumar R** (Full Stack Developer · Mendix Developer · UI/UX Designer), built with Vite, React 18 and TypeScript. It adapts the dark obsidian/red look and scroll behaviour of [aniketchoudhari.web.app](https://aniketchoudhari.web.app/) using Mounees's own content, photos and certificate scans.

## Run it

```bash
npm install
npm run dev      # local dev server (http://localhost:5173)
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
npm run resume   # rebuild public/Mounesh_Kumar_Resume.pdf from scripts/resume.html
```

## Editing content

Everything text-based lives in **`src/data/portfolio.ts`**: name, roles, tagline, contact details, stats, projects, reels, skills, journey milestones, timeline and social links. Update it there and the whole page follows.

Key facts currently in the data (taken from the resume PDF and certificate scans):

- **Contact** — `mounees072004@gmail.com`, +91 63811 64194, Dharapuram / Tiruppur, Tamil Nadu, India.
- **Socials** — LinkedIn (`linkedin.com/in/mouneeskumar0704`), GitHub (`Mounees07`), Instagram (`mounees__dj07`).
- **Education** — B.E. Computer Science & Engineering, Bannari Amman Institute of Technology, Erode (2022–2026), 8.47 CGPA up to the 7th semester; HSC 96.5% (2022) and SSLC 98.2% (2020) from Ponnu Matriculation Hr. Sec. School, Dharapuram.
- **Achievements** — Smart India Hackathon 2024 Grand Finale finalist; 2nd place, C-Cubed at Conscientia '23 (IIST Thiruvananthapuram — the certificate says 2nd, so the site uses that); Mendix Rapid Developer (No. 95745, Jul 2025); CodSoft Java virtual internship (Dec 2023).
- **Projects and live links** — Acadexa (`acadexa-admin-sable.vercel.app`), Academic Sync (`adadamic-sync-frontend-ufaq.vercel.app`), Expense Tracker (`expense-tracker-frontend-chi-nine.vercel.app`), LEOFEST 2K24 (`mounees07.github.io/Leofest2k24/`), plus both of my own portfolio sites: MK Portfolio (this Vite site, `mounees-kumar.vercel.app`, repo `Mounees07/MK-Portfolio`) and the first Create React App portfolio (`mounees-kumar-portfolio.vercel.app`, repo `Mounees07/MouneesKumar_Portfolio`). Each project also links to its GitHub repository from the dialog.

If you change a project, update its `liveUrl` (only for links that actually load), `repoUrl`, `mockupType`, `videoReels` entry, `TIPS` in `src/components/AppScene.tsx` and the matching scene styles in `src/index.css`.

## Photos, certificates and artwork

Real media lives in `public/`:

| File | Used for |
| --- | --- |
| `public/mk-hero.webm` | Looping hero portrait (`heroVideoUrl`), 648×793 VP9 WebM with a transparent background pre-keyed offline. |
| `public/mk-hero-cutout.png` | Still hero cut-out (`heroPortraitUrl`), 864×1057 transparent PNG — poster and reduced-motion / no-video fallback. |
| `public/mk-hero-blink-clean.png` | Occasional blink overlay (`heroBlinkUrl`) for the still cut-out fallback. |
| `public/mk-hero.jpg` | About section portrait (`aboutPhotoUrl`), 960×1280 studio photo from the resume. |
| `public/mk-profile.jpg` | Cropped headshot kept as a spare asset (the hero status card follows the template layout and no longer shows an avatar). |
| `public/certs/conscientia-2023.jpg` | Journey 2023 — Conscientia '23 C-Cubed certificate. |
| `public/certs/sih-2024.jpg` | Journey 2024 — Smart India Hackathon 2024 Grand Finale certificate. |
| `public/certs/mendix-rapid-developer.jpg` | Journey 2025 — Mendix Rapid Developer certificate. |
| `public/certs/codsoft-java.jpg` | Journey 2023 — CodSoft Java internship certificate. |

To swap a photo, replace the file in `public/` (or change the URL in `portfolio.ts`). The journey prints are drawn in `PhotoArt` inside `src/components/Art.tsx`; certificates are shown from the real scans through `CertArt`.

## Resume PDF

`public/Mounesh_Kumar_Resume.pdf` is a one-page A4 resume generated from `scripts/resume.html` with headless Chrome/Edge. After editing the HTML, run `npm run resume` (set `CHROME_BIN` if the browser is not in a standard location). The Contact section's **Resume PDF** button links to it.

## How the effects work

- `src/components/Art.tsx` / `HeroVideo.tsx` — hero portrait. The moving version is a pre-keyed VP9 WebM with an alpha channel, decoded and composited by the browser. It sits in the same `.photo` / `.live` geometry as the reference (`.live` is width-filled and cropped from the top, anchored so the head lands at the reference height) and gets the same slow waist sway, breathing and pointer lean via a throttled 30fps transform loop only while the video is on screen. It pauses when scrolled off-screen, yields to the opening loader, and falls back to the still cut-out + blink overlay when motion is reduced or the video cannot play.
- `src/lib/neon.ts` — ports the reference `js/neon.js`: real Anton glyph paths are lit on a canvas around the giant `PORTFOLIO` word (writing, flash, diagonal glint, shine sweep, red dim, repeat while visible) and around the footer `MOUNEES KUMAR R` outline (hollow lines only, faster loop). Outline points for the running flare are sampled once per line instead of querying SVG geometry every frame. With `prefers-reduced-motion` no canvases are attached and the static gradient word / stroked footer name stay in place.
- `src/lib/agents.tsx` — the full-screen canvas of coloured cursors ("agents") that frame and reveal `[data-build]` elements as they scroll in, count numbers up, and gather into a sphere at the circle beside the contact section. It respects `prefers-reduced-motion` (content is shown immediately, animations off) and drops ambient drift to 30fps once the page is idle.
- `src/components/Chrome.tsx` — loader, edge scroll rails, background glow and the pointer-tracking glass rim variables. Scroll progress updates the rails/glow transforms directly instead of writing a CSS variable on `:root` (which would restyle the entire page every scroll frame).
- `src/components/Reels.tsx` — blurred fly-in cards + project walkthrough dialogs.
- `src/components/Work.tsx` / `src/components/AppScene.tsx` — ten auto-playing simulated app/project screens (eight products plus both portfolio sites) with step-by-step dialogs (with live and GitHub links). Each dialog, reel player, photo lightbox and certificate lightbox is rendered into `document.body` with `createPortal` so its fixed overlay sits above the `.wrap` section stacking contexts on every viewport.
- `src/components/Journey.tsx` — measured SVG red thread between pins, hanging/swinging prints, photo lightbox and certificate lightbox.
- `src/index.css` — the complete custom stylesheet (design tokens, glass material, scenes, responsive breakpoints, print and reduced-motion rules). No Tailwind.

Deploy note: `npm run build` produces a static `dist/` folder that can be hosted anywhere. If you deploy under a sub-path, set `base` in `vite.config.ts`; asset and resume links already follow `import.meta.env.BASE_URL`.
