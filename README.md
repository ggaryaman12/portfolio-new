# Radhika Atolia — Portfolio

Static site (plain HTML/CSS/JS, **no bundler**). Content pulled from Radhika's Framer site + Behance profile — see `CONTENT-NOTES.md` for the full inventory and source links.

## Run
```bash
python3 -m http.server 5173   # then open http://localhost:5173
```

## Regenerate pages
All `.html` files are generated from `tools/build.py` (content + templates live there):
```bash
python3 tools/build.py        # needs: pip install pillow
```
Edit copy/links/projects in `tools/build.py`, rebuild, commit.

## Structure
| Path | What |
|---|---|
| `index.html` | Home: 3D hero, ticker, statement, stacked work cards, Behance strip, about teaser, contact |
| `work.html` | All 6 projects with filters |
| `about.html` | Bio, "things I'm into" horizontal scroller, experience timeline, toolkit |
| `case-*.html` | Jugnoo, PlantParents (full Framer write-ups) + Connect, Wellspring, Blue Pottery, Elementals (Behance boards) — each with HD full-screen lightbox |
| `styles.css` / `script.js` | Design tokens, scroll reveals, split/scrub text, parallax, 3D tilt, pinned horizontal scroll, lightbox |
| `assets/framer`, `assets/behance` | Optimised HD webp (originals kept outside repo) |

## Deploy
Vercel, auto-deploys on push to `main`. `vercel.json` redirects the old `/works`, `/side-quests`, and Framer-style `/jugnoo-project`, `/plant-parents-2` URLs.

## Framer site on the custom domain
`framer.html` embeds https://radhikaselement.framer.website full screen, and `vercel.json` serves it for every path that has no file in this repo (`/`, `/about-me`, `/projects`, `/projects/*`). Publish in Framer and the domain shows it straight away; no redeploy needed.

Visitors load Framer directly. Do not replace this with a server-side copy: Framer's acceptable use policy forbids automated copying of hosted content. Keep the "Made in Framer" badge visible.

Files in this repo win over Framer, so older links (`/work`, `/about`, `/case-*`) keep working. To go back to the old homepage, restore `index.html` and `sitemap.xml` from git history and remove `rewrites` from `vercel.json`.

The link preview (title, description, image) lives in `framer.html`, not Framer. To change the image, add a new 1200x630 file to `assets/` under a new name and update `og:image`; `assets/` is cached for a year.
