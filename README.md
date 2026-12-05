# Theatre sustainability

Static site of operating theatre sustainability resources.

- `index.html` – home, **Which bin?** waste finder (`#waste-finder`), York low flow project (`#low-flow`), Scarborough low flow project (`#low-flow-scarborough`), Bridlington low flow project (`#low-flow-bridlington`); posters in `img/`
- `why-bother.html` – Why should I bother? Climate and health for patients, staff, hospital and community; the triple win (update the headline figures when UKHSA/Lancet Countdown publish)
- `boundaries.html` – interactive planetary boundaries wheel (Planetary Health Check 2026 figures; update `boundaries-data.js` each September – it also feeds the table on the reading page)
- `sixrs.html` – the 6 Rs wheel, quiz and printable action list
- `quiz.html` – Which bin? quiz
- `propofol.html` – Plan Your Propofol poster
- `evidence.html` – Evidence library: one interactive card per article, guideline or report we have read (headline, key numbers, key learning, why it matters, link to the original), filterable by theme, type and regional/airway/pain. Three views: Bookshelf (default; one shelf per theme, tap a spine to open the summary), Cards and Timeline (by year). Linked from the home page "Pick one" cards. Data lives in `evidence-data.js`; add a new article by copying an item there. In the Learn menu
- `qrh.html` – standalone interactive version of the Association of Anaesthetists Quick Reference Handbook (June 2023), self-contained single file, not sustainability content; linked from the home page footer only. Adapted under CC BY-NC-SA 4.0: keep the attribution, licence and non-endorsement wording, keep it non-commercial, and check for a newer QRH edition. Not in the main menu
- `reading.html` – Additional reading: detail, evidence and sources kept off the main pages
- `projects.html` – Projects hub: one card per project, filterable by role (`?role=anaes` etc.)
- `gases.html` – Anaesthetic gases project: scoreboard, three habits, low flow progress, what's next with volunteer status, posters, change log
- `status.js` – shared data: roadmap action status (`ROADMAP_STATUS`), sign-up URL, the project list (`PROJECTS`), low flow headline figures (`LOW_FLOW`, shown on home and gases pages; update every three months) and "You said, we did" (`CHANGES`, shown on home, projects and gases pages). Edit here and every page that uses it updates
- `nav.css` / `nav.js` – shared main menu: Home, Projects, Tools, Learn, Tell us, with dropdowns on wide screens and a single Menu button on phones. The menu markup is repeated in each page; keep the groups the same when adding a page
- `roadmap.html` – Green Theatres Roadmap: 42 actions with case-example links and volunteer sign-up
- `drug-waste.html` – Drug waste audit: logs syringes drawn up but not used (site, theatre, drug, propofol / remifentanil mg band, reason) to the "Drug waste" tab of the Apps Script sheet. In the main nav ("Drug audit"). Theatre lists live in both the page and `Code.gs`
- `apps-script/Code.gs` – Google Apps Script backend for volunteer sign-ups (emails the project lead, returns public names)

Waste guidance follows HTM 07-01. Local waste policy and bin labels take precedence.
The site holds no patient or organisational data. Do not put real email addresses in this repository.
