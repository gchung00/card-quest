# Card Quest

A small installable web app for tracking a child's points. Reach the daily goal to unlock game time and reveal that day's card.

- One page, no build step: `index.html`, plus `manifest.webmanifest` and `sw.js` for installing and offline use.
- Points and settings are stored only in the browser of the phone that uses it. Nothing is uploaded.
- `cards.js` lists the rare and promo cards the app draws from, one a day with no repeats. The list comes from the public pokemon-tcg-data project.
- Card pictures are not part of this repository. The phone loads them from the public Pokémon TCG image service (images.pokemontcg.io). Pokémon and the cards belong to their owners; this is an unofficial app for family use.
- The font is NanumSquareRound by NAVER, used unchanged (`fonts/OFL.txt`).

To install on Android: open the site in Chrome, then menu > Add to Home screen > Install.
