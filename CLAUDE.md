# Portfolio de Riad Azzaz

Static portfolio site (HTML/CSS/JS, no build step) served by GitHub Pages at
https://azzazriad54-cloud.github.io from the `main` branch root.

## Audience and tone
- Readers: recruiters in international trade / B2B sales in France (export managers, sales directors, HR).
- Riad is an LEA student looking for a 12-month alternance from September 2027
  (Assistant commercial export, Assistant import-export, Assistant ADV).
- Never inflate: no "expert", "consultant", "specialist". Honest, concrete, show-don't-tell.
- French first; every visible text also has an English version (FR/EN switch).
- Simulated case studies must be clearly labelled as simulations.
- Phone number is never shown openly in the HTML: it is assembled in `js/main.js` behind a "show number" button.
- Languages listed: Arabic (native), English C1 (IELTS 7.0), French B2. Do not list other languages.

## Structure
- `index.html`: single scrolling page (hero, profil, études de cas, parcours, compétences, contact). French text lives here.
- `js/i18n.js`: English translations, keyed by the `data-i18n` attribute of each element.
- `js/case-studies.js`: all case studies as data (bilingual). Cards and the detail dialog are generated from it.
- `js/main.js`: language switch, case cards and dialog (tabs, counters, pipeline animation), lightbox, nav.
- `css/style.css`: all styles. Design tokens at the top (dark slate + gold, Cormorant Garamond + Inter).
- `assets/`: photo, CV PDF (`assets/docs/CV_Riad_Azzaz.pdf`), case study images in `assets/case-studies/<id>/`.

## Adding a case study
1. Put its images/files in `assets/case-studies/<id>/`.
2. Copy the `world-dates` object in `js/case-studies.js`, change `id`, `status` ("simulation" | "real"), texts (fr + en) and sections.
3. Every case study ends with an "Autocritique" tab (what was hard, what I'd do differently, limits, feedback received). Riad asked for this on each case.
4. Only one case should have `featured: true` (full-width card). Keep or remove the `upcoming` placeholder card.
5. Deep link to a case: `/#cas-<id>`.

## Adding a translated text
Add `data-i18n="some.key"` to the element in `index.html` (French content), then add `"some.key": "English"` in `js/i18n.js`.

## Checking changes
Run `python3 -m http.server` in the repo root and open http://localhost:8000. Check desktop and a ~390px mobile width, both languages.
