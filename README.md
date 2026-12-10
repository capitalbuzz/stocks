# CapitalBuzz Stocks

Daily pre-open stock briefs, served by GitHub Pages at https://capitalbuzz.github.io/stocks/ (static, no build step). Repo: `capitalbuzz/stocks`; the landing page at the site root lives in `capitalbuzz/capitalbuzz.github.io`.

## Layout
```
index.html              shell: navbar + loads the selected brief
404.html                themed not-found page (uses /stocks/... absolute paths)
robots.txt  .nojekyll
assets/css/site.css     shell styles (briefs do not use it). Red theme: one red scale (OKLCH hue 24.1, --red-50..--red-900); accent red-600 #d00025 (light) / red-500 #ff2b3c (dark); light theme is soft grey (#eceef1 page, #f4f5f7 surfaces); only the top bar edge glows (lightsaber), see the saber-* tokens: hairline core (0.5px on 2x screens) and a short one-sided directional emission reaching 20px (--saber-reach): a brighter band hugging the core that falls off steadily to transparent
assets/js/theme.js      light/dark theme (localStorage "cb-theme")
assets/js/site.js       loads briefs/index.json, sorts newest first, injects a brief
assets/img/favicon-{dark,light}-bolt.svg  tab favicons: the C/B monogram bolt (hinted small-size path), transparent background.
                        Red in both themes, each matching that theme's accent: favicon-dark-bolt (shown in light theme) = red-600 #d00025, favicon-light-bolt (shown in dark theme) = red-500 #ff2b3c.
                        OS media-query link pair before JS; theme.js pins them to the chosen cb-theme
assets/img/favicon-{dark,light}-bolt-32.png/.ico  matching transparent 32px PNG and ICO (16/32/48) fallbacks; the 16px ICO frame is the solid bolt silhouette (letters are illegible at 16px)
apple-touch-icon.png (180), icon-192/512.png  home-screen icons: red-600 monogram on an opaque soft-grey tile (#f3f4f6)
In-page bolt (navbar): same Phosphor lightning silhouette with inner negative cutouts,
                        the C and B are inset copies of the bolt's own outline (even stroke with optical correction on the flatter edges, small corner radii, tighter at the tips). The navbar bolt uses a hinted small-size path (same silhouette, heavier inset) and the hero uses the full-detail path. Every letter edge is parallel to a bolt edge. Tab favicons use the same monogram bolt, in red.
site.webmanifest        minimal manifest (icons 192/512)
assets/fonts/           Inter (body) and Oxanium (titles), self-hosted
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

## Shared nav buttons (standing rule)
Nav buttons share one style across sites; change both together. Navbar links are text links with a red underline, not pills. The stocks report/date links and the landing sidebar section links (in the drawer on phones) use the `.nav-btn` class; the theme toggle on both sites and the landing menu button use `.nav-icon-btn`. Both classes and the `--nav-*` tokens live in the `SHARED NAV BUTTONS` block of `assets/css/site.css`, which is identical in `capitalbuzz/capitalbuzz.github.io` and `capitalbuzz/stocks`. Rest: muted text, no underline. Hover: ink text and a softer, shorter red underline. Focus (keyboard): 2px `--focus` outline. Current (`aria-current="page"`): ink text and a full red underline in the accent (`--nav-line`, #d00025 light / #ff2b3c dark) with a tiny red radiant (`--nav-line-glow`). Size: 32px on desktop, 44px on phones and touch screens.
