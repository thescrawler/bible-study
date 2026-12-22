# Bible & Reference Study PWA (v0.3.0)

Standalone, zero-backend, 100% offline Progressive Web App bundling **four** public-domain Bible translations and **eight** classic reference, commentary, and early-church history works, plus **four optional downloadable public-domain commentary packs**.

## What's New in v0.3.0

1. **Clean, centered, full-bleed app icons** (`192x192`, `512x512`, `180x180` Apple touch icon) — fixed the stray clipped gold bump at the top edge and switched to full-bleed `#141414` background for crisp maskable/iOS rendering.
2. **Scripture-first banner/note** (per Dan Goodyear feedback): *"Study aids and historical writings are helpful references, not inspired text. Always test everything against Scripture itself."*
3. **"100% Public Domain · Sources" badge & modal** listing every included core work and optional commentary pack with publication year/source, and noting that NASB and NKJV remain online-only outbound links (zero copyrighted text stored).
4. **4 Optional Downloadable Public-Domain Commentary Packs** (separate persistent `bible-study-commentaries-v1` SW cache so the core PWA stays lean and app updates don't force re-downloads):
   - **Barnes' Notes on the New Testament (1832–1851)** — `data/commentaries/barnes_data.js` (27 NT books, 260 ch, 7,457 entries; 14.51 MB JS / 4.93 MB zip)
   - **Matthew Henry's Complete Commentary (1708–1710)** — three part files: `matthew_henry_ot1_data.js`, `matthew_henry_ot2_data.js`, `matthew_henry_nt_data.js` (66 books, 1,250 ch/intros, 5,484 entries; 33.38 MB JS / 11.59 MB zip)
   - **Adam Clarke's Commentary & Critical Notes (1810–1826)** — `data/commentaries/adam_clarke_data.js` (66 books, 1,189 ch, 22,077 entries; 19.53 MB JS / 7.11 MB zip)
   - **Matthew Poole's English Annotations (1683–1685)** — `data/commentaries/matthew_poole_data.js` (66 books, 1,252 ch/intros, 27,136 entries; 18.95 MB JS / 6.44 MB zip)
5. **Service worker bumped** to `CACHE_VERSION = 'bible-study-v0.3.0'`.

## Core Public-Domain Library (12 Works · Intact from v0.2.0)

1. Berean Standard Bible (BSB) — `data/bsb_bible_data.js`
2. World English Bible (WEB) — `data/web_bible_data.js`
3. American Standard Version (ASV 1901) — `data/asv_bible_data.js`
4. Young's Literal Translation (YLT 1898) — `data/ylt_bible_data.js`
5. Strong's Exhaustive Concordance — `data/strongs_data.js`
6. Nave's Topical Bible — `data/naves_data.js`
7. Torrey's New Topical Textbook — `data/torreys_data.js`
8. Works of Flavius Josephus — `data/josephus_data.js`
9. McGarvey's Commentary on Acts (1872) — `data/mcgarvey_acts_data.js`
10. McGarvey & Pendleton's Fourfold Gospel (1914) — `data/mcgarvey_fourfold_data.js`
11. The People's New Testament (1891) — `data/peoples_nt_data.js`
12. Eusebius' Ecclesiastical History (1890) — `data/eusebius_data.js`

## Deploy / Update on GitHub Pages

1. Unzip `Bible_Study_PWA_v0.3.0_shell_r2.zip` into the repo root (keeping the existing `data/` folder with all 12 core `*_data.js` files and `.nojekyll`).
2. Optionally unzip any or all of the 4 commentary pack zips (`Bible_Study_PWA_pack_*.zip`) into the repo root so they land at `data/commentaries/<id>_data.js`. (Users can also side-load any pack JS file locally inside the **Commentaries** tab.)
3. Commit and push to `main`. GitHub Pages serves `https://thescrawler.github.io/bible-study/`.
