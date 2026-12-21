# Bible & Reference Study PWA (v0.1.0)

Standalone, zero-backend, 100% offline Progressive Web App bundling three public-domain Bible translations and four classic reference works. Designed for clean deployment on GitHub Pages (all paths strictly relative `./...`, so it works under `https://<username>.github.io/<repo>/` or a custom domain).

## Included Public-Domain Texts

All 7 source texts are Public Domain with zero copyright restrictions:

- **Berean Standard Bible (BSB)** — 66 books, 31,102 verses (`data/bsb_bible_data.js`)
- **World English Bible (WEB)** — 66 books, 31,103 verses (`data/web_bible_data.js`)
- **American Standard Version (ASV 1901)** — 66 books, 31,102 verses (`data/asv_bible_data.js`)
- **Strong's Exhaustive Concordance (Hebrew & Greek)** — 14,197 entries (`data/strongs_data.js`)
- **Nave's Topical Bible** — 5,322 topics (`data/naves_data.js`)
- **Torrey's New Topical Textbook** — 623 topics (`data/torreys_data.js`)
- **Works of Flavius Josephus** — 372 sections (`data/josephus_data.js`)

## Deploy to GitHub Pages

### Option A — CLI (`git push`)

```bash
unzip Bible_Study_PWA_v0.1.0.zip -d bible-study
cd bible-study
git init -b main
git add .
git commit -m "Initial v0.1.0 release"
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

Then in GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → Branch: `main` / `/ (root)` → Save**.

### Option B — Web Upload (No Git Required)

1. Create a new public GitHub repository.
2. Unzip `Bible_Study_PWA_v0.1.0.zip` locally.
3. Click **Add file → Upload files** and upload the **contents** of the folder (make sure `index.html`, `.nojekyll`, `sw.js`, `manifest.json`, `icons/`, and `data/` sit at the repo root).
4. Commit, then go to **Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save**.

Your live URL will be:
`https://<username>.github.io/<repo>/`

## Installing Offline

- **Android / Chrome / Edge / Desktop:** Open the URL, wait for the **Offline ready** pill, and tap **Install App** in the banner.
- **iPhone / iPad (Safari):** Open the URL, wait for **Offline ready**, tap **Share → Add to Home Screen**.

Once cached, the entire library works in airplane mode with zero network requests.

## Shipping Updates In Place

1. Replace the updated files in the repo root (leave the repo URL and `manifest.json` `start_url`/`scope` unchanged).
2. Bump `CACHE_VERSION` in `sw.js` (e.g., `'bible-study-v0.1.1'`).
3. Commit and push to `main`.
4. Existing users see an **"Update available — Tap to refresh"** toast and update in place without uninstalling.
