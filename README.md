# CapitalBuzz Stocks

Daily pre-open stock briefs, served by GitHub Pages at https://capitalbuzz.github.io/stocks/ (static, no build step). Repo: `capitalbuzz/stocks`; the landing page at the site root lives in `capitalbuzz/capitalbuzz.github.io`.

## Layout
```
index.html              shell: navbar + loads the selected brief
404.html                themed not-found page (uses /stocks/... absolute paths)
robots.txt  .nojekyll
assets/css/site.css     shell styles (briefs do not use it)
assets/js/theme.js      light/dark theme (localStorage "cb-theme")
assets/js/site.js       loads briefs/index.json, sorts newest first, injects a brief
assets/img/favicon.svg  bolt icon, SVG with light/dark media query (Phosphor "lightning", MIT)
assets/img/favicon-32.png, apple-touch-icon.png (180), icon-192/512.png  raster fallbacks rendered from the SVG
favicon.ico             16/32/48 fallback for browsers that request /favicon.ico
site.webmanifest        minimal manifest (icons 192/512)
assets/fonts/           Inter (body) and Space Grotesk (titles), self-hosted
briefs/index.json       list of kept briefs
briefs/YYYY-MM-DD.html  one self-contained HTML file per day
```

## Daily publish (7 days kept)
1. Add `briefs/YYYY-MM-DD.html`, a full standalone HTML desk.
2. Add `{"date":"YYYY-MM-DD","label":"Tue Dec 8","file":"briefs/YYYY-MM-DD.html"}` to `briefs/index.json`. Sort newest first and keep the first 7 entries (1-space indent).
3. Delete every `briefs/*.html` whose date is no longer in the index.
4. Work on a branch and open a PR; squash-merge. Never force-push or commit straight to `main`.

`#current` opens the newest brief and `#YYYY-MM-DD` opens that day. The navbar sorts newest first by itself.
Brand rule: on every non-landing page the header title and bolt link to the landing page, `href="/"` (https://capitalbuzz.github.io/).

Never delete `index.html`, `404.html`, `.nojekyll`, `assets/`, `briefs/index.json`, `robots.txt` or `README.md`.
