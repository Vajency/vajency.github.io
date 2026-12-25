# vajency.github.io

the little home for itu's bot and friends. plain html, css, and a tiny bit of javascript, made to sit at the root of the `Vajency/vajency.github.io` repo.
## little notes

- music is a soft cafe jazz loop generated in the browser with the web audio api. the 8 bar loop is rendered once into a single looping audio buffer, so no timer drives the notes and it cannot skip or stall. no audio files and no copyright worries. browsers need one tap or key press before sound can start, so the button says "tap for music" until then. turning it off is saved for next time.
- the paw cursor is two svg files in `assets/img/`. if a browser does not support svg cursors it falls back to the normal cursor.
- text is kept lowercase on purpose. separators use `/`.
- fonts are self hosted in `assets/fonts/`: DM Sans for headings and body copy (easier to read), JetBrains Mono for small labels, nav, chips, meta lines, and code. everything else is local except the github download links and the discord / youtube links.
