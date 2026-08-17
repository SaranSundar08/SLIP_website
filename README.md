# SLIP — Scalable Locomotion for Imperfect Places

Project website for **SLIP**, a skid-steer autonomous ground robot developed as an
MSc Robotics research platform at TU Delft, in collaboration with RoboHouse.

This is a plain static site — no build step, no framework, no dependencies.
`index.html` + `css/style.css` + `js/main.js` + `assets/`.

## Run it locally

Any static file server works. For example:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly in a browser also works, though some browsers
restrict `video`/`fetch` on `file://` — a local server is more reliable.

## Publish it — GitHub Pages

1. Create a new **public** GitHub repository (e.g. `slip-robot` or `<username>.github.io`
   if you want it at the root of your GitHub Pages domain).
2. Push this folder:

   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```

3. In the repo on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
4. The site will be live at `https://<your-username>.github.io/<repo-name>/`
   (or `https://<your-username>.github.io/` if you used the special repo name above)
   within a minute or two.
5. Optional: add a custom domain under **Settings → Pages → Custom domain**.

Netlify or Vercel work too — just point either at this repo/folder with no build
command and publish directory `/`.

## Content structure

- `index.html` — all page sections (hero, overview, platform, pipeline,
  challenges, field trials, research direction, timeline, about).
- `css/style.css` — single stylesheet, dark theme, responsive.
- `js/main.js` — mobile nav toggle, scroll-reveal animations, and
  play-when-visible handling for the embedded video clips.
- `assets/img/` — optimized photos, CAD renders, and video poster frames.
- `assets/video/` — compressed MP4 clips (site demo, CAD exploded views,
  autonomous-navigation run, early prototype).
- `assets/docs/SLIP-thesis-pitch.pdf` — the thesis/literature-review pitch deck,
  linked as a downloadable resource.

## Updating content

- **Text**: edit directly in `index.html`; each section is commented with a
  `<!-- ============ NAME ============ -->` marker.
- **Images**: drop a new file in `assets/img/`, reference it with a relative
  `src`. Keep the long edge ≤ ~1600px and JPEG quality ~80–85 to stay light —
  e.g. `convert input.jpg -auto-orient -resize '1600x1600>' -strip -quality 82 assets/img/name.jpg`.
- **Video**: keep clips short and compressed. A good starting point:
  `ffmpeg -i input.mp4 -an -vf "scale=960:-2" -c:v libx264 -crf 26 -preset veryfast -pix_fmt yuv420p -movflags +faststart assets/video/name.mp4`,
  then grab a poster frame with `ffmpeg -ss 1 -i input.mp4 -frames:v 1 assets/img/poster-name.jpg`.
- The original, full-resolution source media lives in `SLIP_images/` on this
  machine only — it's excluded from git (see `.gitignore`) to keep the
  repository small and fast to clone.

## Notes on framing

The site describes SLIP as an ongoing platform: it began as an MSc Robotics
thesis at TU Delft and has continued through robotics engineering work at
RoboHouse, with field trials on a real construction site as the most recent
milestone. If the thesis status (in progress / submitted / defended) has
changed, update the wording in the **About** and **Timeline** sections of
`index.html` accordingly.
