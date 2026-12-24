# vajency.github.io

the little home for itu's bot and friends. plain html, css, and a tiny bit of javascript, made to sit at the root of the `Vajency/vajency.github.io` repo.

## put it online

1. create a new public repo named `vajency.github.io` under the `Vajency` account.
2. upload everything inside this `site/` folder to the root of that repo (not the `site/` folder itself).
3. in the repo, open settings > pages, choose deploy from branch, `main` / `/ (root)`, and save.
4. the site appears at https://vajency.github.io in a minute or two.

`.nojekyll` is included so github serves the files as they are.

## preview locally

from the `site/` folder run a small static server:

```
python -m http.server 8080
```

then open http://localhost:8080. open it through the server rather than double-clicking the html so the root-relative links resolve.

## pages

- `/` home, with the three app cards
- `/pc-macro/` pc secret shop macro, direct download for v7
- `/android-macro/` android secret shop macro, direct download for v5
- `/card-maker/` custom card maker, direct download for v1
- `404.html` the lost cat page

## when a new release comes out

download buttons point straight at the current release files. after uploading a new release, update the matching version in the links:

- pc: `SecretShop.exe` in `Epic-Seven-Magic-shop-Auto-refresh-bot-V1`, currently `v7`
- android: `app-release.1.apk` in `Epic-Seven-Magic-shop-Auto-Refresh-FOR-ANDROID-`, currently `v5`
- card maker: `ItuCards.apk` in `Epic-Seven-Custom-Card-Maker`, currently `v1`

the links live in `index.html`, the three app pages, and the quick look boxes on each app page. "all releases" buttons always go to the releases page, so those never need changing.

## little notes

- music is a soft cafe jazz loop generated in the browser with the web audio api. the 8 bar loop is rendered once into a single looping audio buffer, so no timer drives the notes and it cannot skip or stall. no audio files and no copyright worries. browsers need one tap or key press before sound can start, so the button says "tap for music" until then. turning it off is saved for next time.
- the paw cursor is two svg files in `assets/img/`. if a browser does not support svg cursors it falls back to the normal cursor.
- text is kept lowercase on purpose. separators use `/`.
- fonts are self hosted in `assets/fonts/`: DM Sans for headings and body copy (easier to read), JetBrains Mono for small labels, nav, chips, meta lines, and code. everything else is local except the github download links and the discord / youtube links.
