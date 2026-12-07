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
  {id: "medicines", name: "Medicines waste", page: "drug-waste.html", state: "Live audit",
   blurb: "Drugs drawn up and never used go in the bin. We are counting them to find the big ones.",
   doit: "Drew up a syringe you didn't use? Log it in 10 seconds.",
   roles: ["anaes", "odp"], acts: [4, 15],
   links: [["Log drug waste", "drug-waste.html"], ["Plan your propofol", "propofol.html"]]},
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
  {when: "November 2026", what: "Drug waste audit started", detail: "Log syringes drawn up but not used, at York, Scarborough and Bridlington.", project: "medicines", done: true},
  {when: "November 2026", what: "Low flow results shared", detail: "Machine data from York, Scarborough and Bridlington, with three things to change.", project: "gases", done: true},
  {when: "November 2026", what: "Entonox manifolds added to the roadmap", detail: "Next step: measure how much is lost compared with how much is used.", project: "gases", done: false},
  {when: "December 2026", what: "CoolStick pilot proposed", detail: "A one month trial of reusable cold sticks instead of ethyl chloride spray at Bridlington. Not yet approved.", project: "coolstick", done: false}
];
