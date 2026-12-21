# Bible & Reference Study PWA (v0.2.0)

Standalone, zero-backend, 100% offline Progressive Web App bundling **four** public-domain Bible translations and **eight** classic reference, commentary, and early-church history works. Designed for clean deployment on GitHub Pages (all paths strictly relative `./...`, so it works under `https://<username>.github.io/<repo>/` or a custom domain).

## Included Public-Domain Texts (12 Works · 145,665 Entries)

All 12 source texts are Public Domain with zero copyright restrictions:

1. **Berean Standard Bible (BSB)** — 66 books, 1,189 chapters, 31,102 verses (`data/bsb_bible_data.js`)
2. **World English Bible (WEB)** — 66 books, 1,189 chapters, 31,103 verses (`data/web_bible_data.js`)
3. **American Standard Version (ASV 1901)** — 66 books, 1,189 chapters, 31,102 verses (`data/asv_bible_data.js`)
4. **Young's Literal Translation (YLT 1898)** — 66 books, 1,189 chapters, 31,102 verses (`data/ylt_bible_data.js`)
5. **Strong's Exhaustive Concordance (Hebrew & Greek)** — 14,197 entries (`data/strongs_data.js`)
6. **Nave's Topical Bible** — 5,322 topics (`data/naves_data.js`)
7. **Torrey's New Topical Textbook** — 623 topics (`data/torreys_data.js`)
8. **Works of Flavius Josephus** — 372 sections (`data/josephus_data.js`)
9. **McGarvey's Commentary on Acts (1872)** — 30 sections (`data/mcgarvey_acts_data.js`)
10. **McGarvey's The Fourfold Gospel (1914)** — 133 sections (`data/mcgarvey_fourfold_data.js`)
11. **The People's New Testament (1891)** — 324 sections (`data/peoples_nt_data.js`)
12. **Eusebius' Ecclesiastical History (1890)** — 255 sections (`data/eusebius_data.js`)

## What's New in v0.2.0

- **All 12 public-domain works** wired into the service worker precache, lazy loader, cross-library search, and dedicated browse tabs.
- **Toggleable parallel columns**: `BSB | WEB | ASV | YLT` chips persisted in `localStorage` (defaults to `BSB | WEB | ASV` below `740px` and all 4 columns on desktop).
- **Sticky Back-Navigation UX**: `history.pushState`/`popstate`, `history.scrollRestoration = 'manual'`, sticky `← Back to "<query>"` bar, cached search results + exact `scrollY` in memory and `sessionStorage`, and clean modal dismissal without resetting search.
- **Online-only outbound links** on passage headers: `NASB ↗` (Bible Gateway), `NKJV ↗` (Bible Gateway), and `Bible Hub ↗` (`biblehub.com/<slug>/<chapter>[-<verse>].htm`), opening in a new tab (`target="_blank" rel="noopener noreferrer"`) with zero copyrighted text stored locally.

## Deploy to GitHub Pages

### Option A — CLI (`git push`)

```bash
unzip Bible_Study_PWA_v0.2.0.zip -d bible-study
cd bible-study
git init -b main
git add .
git commit -m "Release v0.2.0 (12-work build)"
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

Then in GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → Branch: `main` / `/ (root)` → Save**.

### Option B — Shell + Data Folder Assembly

1. Unzip `Bible_Study_PWA_v0.2.0_shell.zip`.
2. Create a `data/` subfolder inside it and copy all 12 raw `*_data.js` files listed above into `data/`.
3. Push the folder contents (including `.nojekyll`) to the `main` branch root of your GitHub repository.
4. Enable **Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save**.

Your live URL will be:
`https://<username>.github.io/<repo>/`

## Installing Offline

- **Android / Chrome / Edge / Desktop:** Open the URL, wait for the **Offline ready** pill, and tap **Install App** in the banner.
- **iPhone / iPad (Safari):** Open the URL, wait for **Offline ready**, tap **Share → Add to Home Screen**.

Once cached, all 12 works run in airplane mode with zero network requests.

## Shipping Updates In Place

1. Replace the updated files in the repo root (leave the repo URL and `manifest.json` `start_url`/`scope` unchanged).
2. **Bump `CACHE_VERSION` in `sw.js`** (e.g., from `'bible-study-v0.2.0'` to `'bible-study-v0.2.1'`).
3. Commit and push to `main`.
4. Existing users see an **"Update available — Tap to refresh"** toast and patch in place without uninstalling.
