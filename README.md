# Theatre sustainability

Static site of operating theatre sustainability resources.

- `index.html` – home, **Which bin?** waste finder (`#waste-finder`), York low flow project (`#low-flow`), Scarborough low flow project (`#low-flow-scarborough`), Bridlington low flow project (`#low-flow-bridlington`); posters in `img/`. Add `?embed` to the address (e.g. `index.html?embed#waste-finder`) to hide the menu, intro and footer when embedding the finder in Google Sites
- `why-bother.html` – Why should I bother? Climate and health for patients, staff, hospital and community; the triple win (update the headline figures when UKHSA/Lancet Countdown publish)
- `boundaries.html` – interactive planetary boundaries wheel (Planetary Health Check 2026 figures; update `boundaries-data.js` each September – it also feeds the table on the reading page)
- `sixrs.html` – the 6 Rs wheel, quiz and printable action list
- `quiz.html` – Which bin? quiz
- `propofol.html` – Plan Your Propofol poster
- `evidence.html` – Evidence library: one interactive card per article, guideline or report we have read (headline, key numbers, key learning, why it matters, link to the original), filterable by theme, type and regional/airway/pain. Three views: Bookshelf (default; one shelf per theme, tap a spine to open the summary), Cards and Timeline (by year). Linked from the home page "Pick one" cards. Data lives in `evidence-data.js`; add a new article by copying an item there. In the Learn menu
- `reading.html` – Additional reading: detail, evidence and sources kept off the main pages
- `projects.html` – Projects hub: one card per project, filterable by role (`?role=anaes` etc.)
- `coolstick.html` – CoolStick pilot (proposed): reusable cold stick instead of ethyl chloride spray at Bridlington. Static page; linked from the projects hub and roadmap actions 1 and 2. Holds no costs or ward names; update status when approved
- `prefilled-syringes.html` – Prefilled syringes (proposed project): cost-saving case from the East Kent ampoule vs prefilled syringe QI project (Parkinson et al., Cureus 2026), with before/after table, caveats, possible plan and other money-saving case studies from the Brooks et al. BJHM 2026 review. Static; listed in `PROJECTS` in `status.js` (no roadmap actions yet). Holds no local costs; update status when agreed
- `switch-off.html` – Last one out, switch it off (proposed project, roadmap action 7): the Swansea Bay SusQI shutdown check table of potential savings (kWh, kg CO₂e; cost column is our own arithmetic at 28p/kWh), how others made it stick (Ayrshire and Arran National Green Theatres Programme action), safety notes, and the printable A3 poster (`img/switch-off-poster-A3.pdf`, `.jpg`, `.webp`). Static; listed in `PROJECTS` in `status.js`. Estimates only, not York results
- `gloves-off.html` / `rub-not-scrub.html` – campaign pages for roadmap actions 6 and 5 (both still at idea stage; update the status line and add local results when started). Static; listed in `PROJECTS` in `status.js`, so they appear on the projects hub and link from the roadmap
- `obstetric-tiva.html` – Obstetric TIVA readiness audit: a resident-ready QI project (why, four readiness pillars, phone readiness check saved in the browser only, 12-week plan, staff survey and guideline outline to copy, references). Based on O'Loughlin et al. 2026. Static; listed in `PROJECTS` in `status.js` (no roadmap actions), linked from the home footer and the TIVA tutorial footer. Checklist and survey are local adaptations, not validated
- `awake-vl.html` – Awake videolaryngoscopy teaching aid: 12-step technique on an animated airway illustration (channelled and unchannelled devices), lidocaine dose dial against 9 mg/kg lean body weight, device chooser, troubleshooting, evidence plot, claims to question and a quiz. Based on Prof Cyprian Mendonca's teaching and the DAS ATI guideline (2020). Static; the steps' progress and lidocaine aliquots are saved in the browser only. Linked from the home footer
- `gases.html` – Anaesthetic gases project: scoreboard, three habits, low flow progress, what's next with volunteer status, posters, change log
- `status.js` – shared data: roadmap action status (`ROADMAP_STATUS`), sign-up URL, the project list (`PROJECTS`), low flow headline figures (`LOW_FLOW`, shown on home and gases pages; update every three months) and "You said, we did" (`CHANGES`, shown on home, projects and gases pages). Edit here and every page that uses it updates
- `nav.css` / `nav.js` – shared main menu: Home, Projects, Tools, Learn, Tell us, with dropdowns on wide screens and a single Menu button on phones. The menu markup is repeated in each page; keep the groups the same when adding a page
- `roadmap.html` – Green Theatres Roadmap: 43 actions with case-example links and volunteer sign-up
- `drug-waste.html` – Drug waste audit: logs syringes drawn up but not used (site, theatre, drug, propofol / remifentanil mg band, reason) to the "Drug waste" tab of the Apps Script sheet. Currently ON HOLD: not linked from the site and the logger is hidden behind a "Coming soon" banner (remove `class="paused"` on body to restart). Theatre lists live in both the page and `Code.gs`
- `apps-script/Code.gs` – Google Apps Script backend for volunteer sign-ups (emails the project lead, returns public names)

Waste guidance follows HTM 07-01. Local waste policy and bin labels take precedence.
The site holds no patient or organisational data. Do not put real email addresses in this repository.
