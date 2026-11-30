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
