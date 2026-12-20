// Shared by roadmap.html, projects.html and gases.html.
// Edit ROADMAP_STATUS to track progress: "plan" (default) | "doing" | "done".
window.ROADMAP_STATUS = {3: "doing", 17: "done", 33: "done"};

// Volunteer sign-up backend (Google Apps Script). Blank = sign-up closed.
window.SIGNUP_URL = "https://script.google.com/macros/s/AKfycbxEQPqamiguEbDLKV2ZvQZ3RA0U3_Bdva9_Xpro1Q4Bt6QA6K_49Laz9ImgqdjGjA/exec";

// Projects. "acts" are roadmap action numbers. "page" is the project's own page (blank = none yet).
// "roles": who can get involved ("all" = everyone in theatre).
window.PROJECTS = [
  {id: "gases", name: "Anaesthetic gases", page: "gases.html", state: "Running",
   blurb: "Less gas into the sky, same safe anaesthetic. Our biggest climate win.",
   doit: "Turn the flow down to 0.5 L/min once the airway is secure.",
   roles: ["anaes", "odp"], acts: [3, 17, 21, 33, 38, 39, 42],
   links: [["Low flow results", "index.html#low-flow"]]},
  {id: "medicines", name: "Medicines waste", page: "", state: "Coming soon",
   blurb: "Drugs drawn up and never used go in the bin. A drug waste audit to count them is on hold for now.",
   doit: "Coming soon: a quick way to log syringes drawn up but not used.",
   roles: ["anaes", "odp"], acts: [4, 15],
   links: [["Plan your propofol", "propofol.html"]]},
  {id: "waste", name: "Waste and recycling", page: "index.html#waste-finder", state: "Running",
   blurb: "The right bin is cheaper and greener. Some bins cost far more to empty than others.",
   doit: "Not sure? Ask the Which bin? finder before you drop it.",
   roles: ["all"], acts: [8, 9, 26, 31],
   links: [["Which bin?", "index.html#waste-finder"], ["Bin quiz", "quiz.html"]]},
  {id: "coolstick", name: "CoolStick pilot", page: "coolstick.html", state: "Proposed pilot",
   blurb: "A reusable cold stick instead of single-use spray when we check a spinal or epidural block. We want to trial it at Bridlington.",
   doit: "Tell us what would make it easy to use, or what would put you off.",
   roles: ["anaes", "odp"], acts: [1, 2],
   links: [["Tell us", "feedback.html"]]},
  {id: "prefilled", name: "Prefilled syringes", page: "prefilled-syringes.html", state: "Proposed project",
   blurb: "Emergency drugs drawn up and never used are thrown away. One hospital swapped to prefilled syringes and cut its drug bill by about a third.",
   doit: "Tell us what would make prefilled emergency syringes work for you.",
   roles: ["anaes", "odp"], acts: [43],
   links: [["Tell us", "feedback.html"]]},
  {id: "switchoff", name: "Last one out, switch it off", page: "switch-off.html", state: "Proposed project",
   blurb: "Computers, anaesthetic machines and scavenging pumps left on overnight. Another hospital estimated 190,000 kWh a year could be saved.",
   doit: "At the end of the list, run through the shutdown checklist before you leave.",
   roles: ["anaes", "odp", "scrub", "hcsw"], acts: [7],
   links: [["Poster", "img/switch-off-poster-A3.pdf"]]},
  {id: "obstiva", name: "Obstetric TIVA readiness", page: "obstetric-tiva.html", state: "Resident project",
   blurb: "Could we give TIVA for a category 1 caesarean right now? A ready-made audit a resident can pick up: check, fix, re-check.",
   doit: "Take the readiness check into an obstetric theatre, or pick the project up as your QI.",
   roles: ["anaes", "odp"], acts: [],
   links: [["TIVA tutorial", "tiva-tutorial.html"]]},
  {id: "gloves", name: "Gloves Off", page: "gloves-off.html", state: "On the roadmap",
   blurb: "Gloves when they protect someone, clean hands the rest of the time. Less plastic, same safety.",
   doit: "Before you reach for gloves, ask: will I touch blood or body fluid?",
   roles: ["all"], acts: [6],
   links: []},
  {id: "rub", name: "Rub, not scrub", page: "rub-not-scrub.html", state: "On the roadmap",
   blurb: "Between cases on a list, alcohol hand rub instead of a water scrub. Saves tens of litres per person.",
   doit: "Same list, hands visibly clean? Use the hand rub.",
   roles: ["anaes", "odp", "scrub", "surgeon"], acts: [5],
   links: []},
  {id: "caps", name: "Reusable theatre caps", page: "", state: "Coming soon",
   blurb: "A pilot of washable caps in one theatre suite. Wash it, wear it again.",
   doit: "Want to help run the pilot? Put your name down.",
   roles: ["all"], acts: [23],
   links: []},
  {id: "packs", name: "Lean surgical packs", page: "", state: "Coming soon",
   blurb: "Items in sterile packs that are opened and never used. Scrub teams know which ones.",
   doit: "Know an item that is never used? Volunteer to help.",
   roles: ["scrub", "surgeon"], acts: [14, 27, 34, 35],
   links: []}
];

// Low flow headline figures. Shown on the home page and the gases page.
// Update roughly every three months from the anaesthetic machine data.
window.LOW_FLOW = {
  period: "York, January to November 2026",
  stats: [
    {big: "57%", text: "of our sevoflurane goes to the scavenger, not the patient.", target: "Target: 50% or less"},
    {big: "2.0 L/min", text: "our usual fresh gas flow once the patient is asleep.", target: "Target: below 1, aim for 0.5"},
    {big: "1 in 3", text: "sevoflurane cases never get down to 1 L/min.", target: "Target: fewer than 1 in 7"}
  ]
};

// "You said, we did": what has changed. Oldest first. "project" matches an id in PROJECTS ("all" = whole department).
// done: true = finished; false = next step agreed but not done yet.
// Shown in full on projects.html, the latest few on the home page, and each project's own items on its page.
window.CHANGES = [
  {when: "2022", what: "Desflurane removed", detail: "No more desflurane in our theatres.", project: "gases", done: true},
  {when: "2026", what: "Nitrous oxide pipeline switched off", detail: "No more leaks from the theatre manifold.", project: "gases", done: true},
  {when: "November 2026", what: "Which bin? finder and quiz", detail: "Look up any item to find the right bin, then test yourself.", project: "waste", done: true},
  {when: "November 2026", what: "Anonymous Tell us page", detail: "Somewhere to say what gets in the way of doing the green thing.", project: "all", done: true},
  {when: "November 2026", what: "Drug waste audit (coming soon)", detail: "On hold for now. It will let us count syringes drawn up but not used.", project: "medicines", done: false},
  {when: "November 2026", what: "Low flow results shared", detail: "Machine data from York, Scarborough and Bridlington, with three things to change.", project: "gases", done: true},
  {when: "November 2026", what: "Entonox manifolds added to the roadmap", detail: "Next step: measure how much is lost compared with how much is used.", project: "gases", done: false},
  {when: "December 2026", what: "Switch-off poster and savings table", detail: "A printable shutdown checklist and the estimated saving from a Welsh hospital. Not yet agreed or started here.", project: "switchoff", done: false},
  {when: "December 2026", what: "Prefilled syringes proposed", detail: "A Kent hospital cut emergency drug waste by 91% and its drug bill by about a third. Next step: count our own waste. Not yet agreed.", project: "prefilled", done: false},
  {when: "December 2026", what: "CoolStick pilot proposed", detail: "A one month trial of reusable cold sticks instead of ethyl chloride spray at Bridlington. Not yet approved.", project: "coolstick", done: false},
  {when: "December 2026", what: "Obstetric TIVA readiness audit added", detail: "A step-by-step project page for residents: readiness check, 12-week plan and staff survey.", project: "obstiva", done: true}
];
