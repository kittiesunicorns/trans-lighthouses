/* ==========================================================================
   ## DATA: STATES, LAWS & COLLEGES
   Edit or expand these arrays to add more states, schools, or policy notes.

   College fields:
     tour:      "tour" (on our tour list) | "maybe" (possible tour stop) | "guide" (in the guide, not on our tour)
     focus:     learning style for CS/security: "hands-on" | "mixed" | "theory"; focusNote says why
     womens:    true for women's colleges
     fit:       social fit: "activist" | "debate" | "nerdy" | "mixed"
     town:      { name, size, vibe } — the town around the campus
     hrt:       "on-campus" (started and managed at student health) | "continue" (refills/monitoring on campus,
                start elsewhere) | "referral" (sent off campus) | "ask"
     ship:      true (student plan covers hormone therapy) | null (not confirmed — ask)
     careNote:  details behind the hrt/ship marks
   Care marks checked against each school's health-service pages, December 2026.
   Acceptance rates and sizes are approximate; check each school's Common Data Set.
   ========================================================================== */
const DATA_CHECKED = "December 2026";

const STATES_DATA = [
  { code: "MA", name: "Massachusetts", legal: "high", summary: "Explicit nondiscrimination laws covering gender identity in education, housing, and healthcare.", shieldLaw: true },
  { code: "RI", name: "Rhode Island", legal: "high", summary: "Strong statewide protections for transgender students and accessible urban campuses.", shieldLaw: true },
  { code: "NY", name: "New York", legal: "high", summary: "Explicit state anti-discrimination laws and broad gender-affirming healthcare protections.", shieldLaw: true },
  { code: "CT", name: "Connecticut", legal: "high", summary: "Explicit education and healthcare protections across walkable college towns.", shieldLaw: true },
  { code: "PA", name: "Pennsylvania", legal: "mixed", summary: "Mixed statewide statutory protections; strong municipal protections in Pittsburgh and Philadelphia.", shieldLaw: false },
  { code: "NJ", name: "New Jersey", legal: "high", summary: "Explicit nondiscrimination protections covering gender identity, and state protection for gender-affirming care.", shieldLaw: true },
  { code: "MD", name: "Maryland", legal: "high", summary: "Nondiscrimination protections covering gender identity, and a state shield for gender-affirming care.", shieldLaw: true },
  { code: "IL", name: "Illinois", legal: "high", summary: "Robust state protections in education and healthcare alongside Chicago transit access.", shieldLaw: true },
  { code: "MN", name: "Minnesota", legal: "high", summary: "Trans refuge law protecting people who seek gender-affirming care, plus strong nondiscrimination law.", shieldLaw: true },
  { code: "VT", name: "Vermont", legal: "high", summary: "Strong nondiscrimination protections and a shield law for gender-affirming care.", shieldLaw: true },
  { code: "WA", name: "Washington", legal: "high", summary: "Strong state shield laws and nondiscrimination protections.", shieldLaw: true },
  { code: "OR", name: "Oregon", legal: "high", summary: "Comprehensive gender-affirming care and safe school protections.", shieldLaw: true },
  { code: "CA", name: "California", legal: "high", summary: "Comprehensive statewide legal and healthcare shield protections.", shieldLaw: true }
];

const FIT_LABELS = {
  activist: "Left, activist",
  debate: "Debate-everything",
  nerdy: "Nerdy, mostly apolitical",
  mixed: "Mixed crowd"
};

const TOUR_LABELS = {
  tour: "On our tour",
  maybe: "Maybe",
  guide: "In the guide"
};
const TOUR_ORDER = ["tour", "maybe", "guide"];
const TOUR_HEADINGS = {
  tour: "On our tour",
  maybe: "Maybe",
  guide: "More in the guide"
};
const FOCUS_LABELS = {
  "hands-on": "High practicum",
  mixed: "Some practicum",
  theory: "Theory-heavy"
};

const COLLEGES_DATA = [
  // ---------- Massachusetts ----------
  {
    id: "mit", name: "MIT", state: "MA", city: "Cambridge, MA",
    color: "#A31F34", accent: "#8A8B8C", size: "~4,500", accept: "~5%",
    carFree: true, transit: "MBTA Red Line (Kendall/MIT)",
    vibe: "Collaborative STEM powerhouse with a deep hacker and maker culture.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "nerdy",
    fitNote: "Problem sets in groups, pranks (\"hacks\") as folk art, and plenty of deeply curious, inventive students.",
    town: { name: "Cambridge", size: "City, ~118,000", vibe: "Dense and walkable, with Kendall and Central Squares at the door and Boston across the river. MIT is one big part of a tech-and-biotech city, not the whole town." },
    transNote: "Chosen name and pronoun systems, gender-inclusive housing, and an active LBGTQ+ Services office.",
    hrt: "on-campus", ship: true,
    careNote: "MIT Health offers gender-affirming hormonal care; MIT SHIP covers hormone therapy, labs, and surgery.",
    svg: "dome", image: "images/mit.jpg"
  },
  {
    id: "harvard", name: "Harvard University", state: "MA", city: "Cambridge, MA",
    color: "#A51C30", accent: "#1E1E1E", size: "~7,100", accept: "~4%",
    carFree: true, transit: "MBTA Red Line (Harvard Square)",
    vibe: "The famous one, with deep math and CS and every resource you can name.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "mixed",
    fitNote: "A real prep-and-finance crowd sits beside a strong queer and activist community. A sure voice can shape it.",
    town: { name: "Cambridge (Harvard Square)", size: "City, ~118,000", vibe: "Bookshops, cafes and street music in the Square, two Red Line stops from MIT. Busy with tourists by day." },
    transNote: "Gender-inclusive housing and a Harvard College Queer Students and Allies community.",
    hrt: "on-campus", ship: true,
    careNote: "Harvard University Health Services offers gender-affirming hormone therapy; the student plan covers hormones and surgery.",
    svg: "tower", image: "images/harvard.jpg"
  },
  {
    id: "tufts", name: "Tufts University", state: "MA", city: "Medford/Somerville, MA",
    color: "#3172AE", accent: "#002E6D", size: "~6,800", accept: "~10%",
    carFree: true, transit: "MBTA Green Line (Medford/Tufts)",
    vibe: "Hilltop campus with strong engineering, a quirky streak, and a dual degree with NEC for musicians.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "tour", fit: "activist",
    fitNote: "Engaged, left-leaning, and friendly. The NEC dual degree is a real path for a serious pianist.",
    town: { name: "Somerville and Medford", size: "Small cities, ~80,000 and ~60,000", vibe: "Somerville is young, artsy and queer-friendly, with Davis Square a walk away. The Green Line runs into Boston." },
    transNote: "LGBT Center, gender-inclusive housing, and chosen-name systems.",
    hrt: "on-campus", ship: true,
    careNote: "Tufts Health Service can start or continue hormones, with no counseling visit required; the student plan covers gender-affirming care.",
    svg: "hall", image: "images/tufts.jpg"
  },
  {
    id: "wellesley", name: "Wellesley College", state: "MA", city: "Wellesley, MA",
    color: "#0D2C6C", accent: "#90A4D4", size: "~2,400", accept: "~14%",
    carFree: true, transit: "Commuter Rail + college bus to Boston/MIT",
    vibe: "Women's college with strong math, cross-registration at MIT, and a lake campus.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.", womens: true,
    tour: "guide", fit: "activist",
    fitNote: "Ambitious, outspoken and politically engaged. Admits trans women. Ask how nonbinary students fit in.",
    town: { name: "Wellesley", size: "Suburb, ~29,000", vibe: "A quiet, well-off town. Social life lives on campus or in Boston, about 40 minutes away by train or college bus." },
    transNote: "Admits trans women; ask about current policy for nonbinary students.",
    hrt: "ask", ship: null,
    careNote: "Couldn't confirm on-campus hormone care from Wellesley's pages. Ask on the tour.",
    svg: "tower", image: "images/wellesley.jpg"
  },
  {
    id: "olin", name: "Olin College of Engineering", state: "MA", city: "Needham, MA",
    color: "#005EB8", accent: "#F4AA00", size: "~350", accept: "~14%",
    carFree: true, transit: "Commuter Rail (Needham) + shuttles",
    vibe: "Tiny engineering school where nearly every class is a hands-on project.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "tour", fit: "nerdy",
    fitNote: "Makers and tinkerers, very collaborative. Engineering only, so math and CS come through that lens.",
    town: { name: "Needham", size: "Suburb, ~32,000", vibe: "Quiet and leafy. Olin shares a border with Babson; Boston is a train ride away." },
    transNote: "Small, close community; ask about housing and name systems.",
    hrt: "ask", ship: null,
    careNote: "Olin students get health care at Babson College Health Services. Ask what gender-affirming care Babson offers.",
    svg: "hall", image: "images/olin.jpg"
  },
  {
    id: "amherst", name: "Amherst College", state: "MA", city: "Amherst, MA",
    color: "#3F1F69", accent: "#B8A9C9", size: "~1,900", accept: "~9%",
    carFree: true, transit: "Walkable town + free Five College bus",
    vibe: "Open curriculum, small seminars, and a strong math department.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Thoughtful and progressive. Five College cross-registration widens the pool of peers.",
    town: { name: "Amherst", size: "College town, ~40,000 with students", vibe: "A classic college town, built around the Five Colleges. Northampton, with its large queer community, is a free bus ride away. Quiet compared to NYC." },
    transNote: "Gender-inclusive housing, Queer Resource Center, and the Five College queer community.",
    hrt: "ask", ship: null,
    careNote: "Couldn't confirm on-campus hormone care from Amherst's pages. Ask on the tour.",
    svg: "chapel", image: "images/amherst.jpg"
  },
  {
    id: "smith", name: "Smith College", state: "MA", city: "Northampton, MA",
    color: "#002855", accent: "#F2A900", size: "~2,500", accept: "~23%",
    carFree: true, transit: "Amtrak Valley Flyer + free Five College bus",
    vibe: "Women's college with a strong math department and one of the most visible trans communities anywhere.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.", womens: true,
    tour: "guide", fit: "activist",
    fitNote: "Admits trans women. Activist, artsy and very queer.",
    town: { name: "Northampton", size: "Small city, ~29,000", vibe: "Famously queer-friendly, with a walkable downtown of cafes, music venues and bookshops right off campus." },
    transNote: "Trans and Nonbinary Alliance, a Resource Center for Sexuality and Gender, and a binder library at the health center.",
    hrt: "on-campus", ship: null,
    careNote: "The Schacht Center uses informed consent to start or continue hormones. Ask what the student plan covers.",
    svg: "hall", image: "images/smith.jpg"
  },

  // ---------- Rhode Island ----------
  {
    id: "brown", name: "Brown University", state: "RI", city: "Providence, RI",
    color: "#4E3629", accent: "#ED1C24", size: "~7,100", accept: "~5%",
    carFree: true, transit: "Walkable College Hill + RIPTA; Amtrak to NYC",
    vibe: "Open curriculum, creative and self-directed, right above Thayer Street.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "tour", fit: "activist",
    fitNote: "Left, activist and unusually free to design your own path. RISD next door.",
    town: { name: "Providence", size: "City, ~190,000", vibe: "A real small city with a strong arts scene and RISD next door. Thayer Street and Wickenden have cafes and late-night food. Amtrak runs to NYC in about 3 hours." },
    transNote: "Strong chosen-name integration, an LGBTQ Center, and gender-inclusive housing.",
    hrt: "on-campus", ship: true,
    careNote: "Health Services uses informed consent to start or continue hormones and has its own pharmacy; the student plan covers hormones.",
    svg: "hall", image: "images/brown.jpg"
  },

  // ---------- Connecticut ----------
  {
    id: "yale", name: "Yale University", state: "CT", city: "New Haven, CT",
    color: "#00356B", accent: "#286DC0", size: "~6,600", accept: "~5%",
    carFree: true, transit: "Metro-North to Grand Central (~2 hrs)",
    vibe: "Residential colleges, deep humanities, and strong math. A short ride from home.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Engaged, progressive and articulate, with a sizable prep crowd in the mix.",
    town: { name: "New Haven", size: "City, ~135,000", vibe: "A small city with Yale woven through downtown: theaters, famous pizza, and a lively arts scene. Metro-North makes NYC an easy weekend." },
    transNote: "Gender-inclusive housing, an Office of LGBTQ Resources, and student-run trans guides.",
    hrt: "on-campus", ship: true,
    careNote: "Yale Health uses informed consent to start hormones, and its plan covers hormones and surgery. Students reported delays in past years, so ask how long first visits take now.",
    svg: "tower", image: "images/yale.jpg"
  },
  {
    id: "wesleyan", name: "Wesleyan University", state: "CT", city: "Middletown, CT",
    color: "#D31145", accent: "#2C2A29", size: "~3,200", accept: "~16%",
    carFree: true, transit: "Walkable Main Street + regional bus",
    vibe: "Artsy, intellectually curious, open-minded liberal arts community.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Left, activist, artsy. A big queer and trans presence for a small school.",
    town: { name: "Middletown", size: "Small city, ~47,000", vibe: "Main Street, with diners and cafes, is a short walk downhill. Social life centers on campus; Hartford and New Haven are about 30 minutes away." },
    transNote: "All-gender housing, a Resource Center, and a welcoming campus culture.",
    hrt: "referral", ship: null,
    careNote: "The Davison Health Center refers students for hormones, often to the Center for Gender Medicine at Middlesex Hospital in town. The health director can help with costs.",
    svg: "hall", image: "images/wesleyan.jpg"
  },

  // ---------- New York ----------
  {
    id: "columbia", name: "Columbia University", state: "NY", city: "New York, NY",
    color: "#1D4F91", accent: "#B9D9EB", size: "~8,900", accept: "~4%",
    carFree: true, transit: "1 train (116th St–Columbia)",
    vibe: "A real campus inside Manhattan, with the Core Curriculum and strong math and CS.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "tour", fit: "activist",
    fitNote: "Intense, political and very much in the city. Barnard is across the street.",
    town: { name: "Morningside Heights, Manhattan", size: "NYC, ~8.3 million", vibe: "Home turf, with a gated quad, Riverside Park and the 1 train. The whole city is an extension of campus." },
    transNote: "Gender-inclusive housing, a chosen-name policy, and pronouns in the patient portal.",
    hrt: "on-campus", ship: true,
    careNote: "Columbia Health can continue and renew hormones at Medical Services; starting care goes through a gender-affirming care intake. The Columbia student plan covers hormones and surgery.",
    svg: "dome", image: "images/columbia.jpg"
  },
  {
    id: "nyu", name: "NYU", state: "NY", city: "New York, NY",
    color: "#57068C", accent: "#B8A9C9", size: "~29,000", accept: "~8%",
    carFree: true, transit: "Every major subway line",
    vibe: "A campus without walls, centered on Washington Square Park.",
    focus: "hands-on", focusNote: "Tandon (in Brooklyn) was one of the first schools with undergrad security; its student-run OSIRIS lab plays CTFs every weekend and runs CSAW.",
    tour: "tour", fit: "activist",
    fitNote: "Big, independent and very queer-friendly. You have to build your own community.",
    town: { name: "Greenwich Village, Manhattan", size: "NYC, ~8.3 million", vibe: "The Village is the campus. Lots of freedom, not much of a bubble. Engineering and security live at Tandon in Downtown Brooklyn, a few subway stops away." },
    transNote: "Strong LGBTQ+ campus policies and extensive NYC healthcare access.",
    hrt: "ask", ship: null,
    careNote: "Couldn't confirm on-campus hormone care at the Student Health Center; NYU Langone's transgender health program is nearby. Ask on the tour.",
    svg: "arch", image: "images/nyu.jpg"
  },
  {
    id: "cooper", name: "The Cooper Union", state: "NY", city: "New York, NY",
    color: "#7A1F32", accent: "#C4A962", size: "~900", accept: "~13%",
    carFree: true, transit: "6 train (Astor Pl), R/W (8th St)",
    vibe: "Tiny, rigorous school of engineering, art, and architecture.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "tour", fit: "nerdy",
    fitNote: "Intense and small, with very hard engineering. Narrow: no broad liberal arts.",
    town: { name: "East Village, Manhattan", size: "NYC, ~8.3 million", vibe: "Astor Place, the East Village and downtown, all at the door. There's no campus bubble at all." },
    transNote: "Small school; ask about housing, name systems and student groups.",
    hrt: "ask", ship: null,
    careNote: "Couldn't find Cooper Union's student health details. Ask what's on site and what's referred out.",
    svg: "hall", image: "images/cooper.jpg"
  },
  {
    id: "vassar", name: "Vassar College", state: "NY", city: "Poughkeepsie, NY",
    color: "#64001E", accent: "#AFAFAF", size: "~2,450", accept: "~19%",
    carFree: true, transit: "Metro-North to Grand Central (~2 hrs)",
    vibe: "Quirky, artsy liberal arts college with a big, beautiful campus.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Left, queer, creative, and comfortable being odd.",
    town: { name: "Poughkeepsie", size: "Small city, ~32,000", vibe: "Campus is its own world; the Arlington strip beside it has cafes and pizza. The town itself is quiet. Metro-North gets you home." },
    transNote: "Gender-inclusive housing and an LGBTQ center.",
    hrt: "referral", ship: null,
    careNote: "The Health Service handles hormone refills, injections and lab draws on campus; starting hormones is referred off campus.",
    svg: "hall", image: "images/vassar.jpg"
  },

  // ---------- Pennsylvania ----------
  {
    id: "swarthmore", name: "Swarthmore College", state: "PA", city: "Swarthmore, PA",
    color: "#7A0019", accent: "#A3A3A3", size: "~1,650", accept: "~7%",
    carFree: true, transit: "SEPTA Regional Rail to Philadelphia (~25 min)",
    vibe: "Small, intensely academic liberal arts college with a garden-like campus.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Brainy and activist, with a famously heavy workload. Shares classes with Haverford and Bryn Mawr.",
    town: { name: "Swarthmore", size: "Borough, ~6,500", vibe: "Tiny and quiet, with a train station right at the edge of campus. Philadelphia is 25 minutes away." },
    transNote: "Chosen name and pronouns carry into health records.",
    hrt: "referral", ship: null,
    careNote: "The health center runs labs and makes referrals for hormones; Mosaic Medical, an LGBTQ+ clinic, is 2 miles away.",
    svg: "hall", image: "images/swarthmore.jpg"
  },
  {
    id: "cmu", name: "Carnegie Mellon", state: "PA", city: "Pittsburgh, PA",
    color: "#C41230", accent: "#6D6E71", size: "~7,500", accept: "~11%",
    carFree: true, transit: "Pittsburgh PRT buses",
    vibe: "Top-tier CS, robotics and math, with a real arts side.",
    focus: "hands-on", focusNote: "Home of the Plaid Parliament of Pwning, the record nine-time DEF CON Capture-the-Flag champions, and the CyLab security institute.",
    tour: "tour", fit: "nerdy",
    fitNote: "Hardworking and quirky, with CS at its core. Mostly apolitical.",
    town: { name: "Pittsburgh (Oakland/Squirrel Hill)", size: "City, ~300,000", vibe: "An affordable city of neighborhoods with a growing tech scene. Squirrel Hill and Oakland are walkable; buses cover the rest." },
    transNote: "Strong campus protections and Pittsburgh nondiscrimination law.",
    hrt: "on-campus", ship: true,
    careNote: "University Health Services prescribes hormones by informed consent, and SHIP covers them. Counseling's support for hormones and surgery is limited to students 19 and older, so ask how this works for an 18-year-old.",
    svg: "hall", image: "images/cmu.jpg"
  },

  // ---------- Illinois ----------
  {
    id: "uchicago", name: "University of Chicago", state: "IL", city: "Chicago, IL",
    color: "#800000", accent: "#767676", size: "~7,500", accept: "~5%",
    carFree: true, transit: "Metra Electric + CTA buses to the Loop",
    vibe: "Gothic quads, big ideas, and math and physics intensity.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "debate",
    fitNote: "A debate-everything, free-speech culture, more contrarian than activist. Some kids love it.",
    town: { name: "Hyde Park, Chicago", size: "Chicago, ~2.7 million", vibe: "A leafy lakefront neighborhood a bit apart from downtown. The Metra reaches the Loop in about 15 minutes." },
    transNote: "LGBTQ Student Life office and a student wellness center with LGBTQ+-identified staff.",
    hrt: "referral", ship: null,
    careNote: "Student Wellness offers primary care and support, and works with UChicago Medicine's Trans CARE program for specialized care. Ask who prescribes hormones.",
    svg: "tower", image: "images/uchicago.jpg"
  },

  // ---------- California (on the site, off the tour) ----------
  {
    id: "berkeley", name: "UC Berkeley", state: "CA", city: "Berkeley, CA",
    color: "#003262", accent: "#FDB515", size: "~33,000", accept: "~11%",
    carFree: true, transit: "BART (Downtown Berkeley)",
    vibe: "Huge public research university with top CS and math.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "activist",
    fitNote: "Famously political and left. Big, so you find your people in clubs and co-ops.",
    town: { name: "Berkeley", size: "City, ~120,000", vibe: "Dense, political and walkable, with BART to San Francisco in about 25 minutes." },
    transNote: "Transgender and Gender Diverse Care Team at University Health Services, and the Queer Alliance Resource Center.",
    localNote: "Trans historian Susan Stryker earned her PhD in history here.",
    hrt: "on-campus", ship: true,
    careNote: "University Health Services prescribes gender-affirming hormones; SHIP covers hormone visits for a $15 copay, with no pre-certification needed.",
    svg: "tower", image: "images/berkeley.jpg"
  },
  {
    id: "stanford", name: "Stanford University", state: "CA", city: "Stanford, CA",
    color: "#8C1515", accent: "#2E2D29", size: "~7,800", accept: "~4%",
    carFree: true, transit: "Marguerite shuttle + Caltrain",
    vibe: "A huge, sunny campus with world-class CS.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "Startup and preprofessional energy alongside a strong queer community. A sure voice can shape it.",
    town: { name: "Palo Alto", size: "Suburban city, ~68,000", vibe: "Well-off and quiet, with Silicon Valley all around. Caltrain to San Francisco takes about an hour." },
    transNote: "Queer Student Resources center and the Clayman Institute for Gender Research.",
    localNote: "Trans historian Susan Stryker has a three-year distinguished visitor appointment at the Clayman Institute.",
    hrt: "on-campus", ship: null,
    careNote: "Vaden Health Services offers gender-affirming hormone therapy consultations. Ask what Cardinal Care covers.",
    svg: "tower", image: "images/stanford.jpg"
  },
  {
    id: "mudd", name: "Harvey Mudd College", state: "CA", city: "Claremont, CA",
    color: "#333333", accent: "#FDB913", size: "~900", accept: "~13%",
    carFree: true, transit: "Walkable Claremont Colleges + Metrolink to LA",
    vibe: "Small STEM college with a deep core in math, CS and physics.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "nerdy",
    fitNote: "Quirky, collaborative and very nerdy. Pomona and the other Claremont colleges are steps away.",
    town: { name: "Claremont", size: "Small city, ~37,000", vibe: "A tree-lined \"village\" town built around five colleges. Metrolink reaches LA in about an hour." },
    transNote: "Gender-neutral housing and some first-year singles.",
    hrt: "on-campus", ship: true,
    careNote: "Claremont Colleges Student Health Services prescribes hormones (since 2023); the Mudd student plan (Aetna) covers gender-affirming treatment.",
    svg: "hall", image: "images/mudd.jpg"
  },
  {
    id: "caltech", name: "Caltech", state: "CA", city: "Pasadena, CA",
    color: "#FF6C0C", accent: "#003865", size: "~1,000", accept: "~3%",
    carFree: true, transit: "Metro A Line (Lake) + walkable Pasadena",
    vibe: "Tiny, ferociously rigorous science and math school.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "nerdy",
    fitNote: "The nerdiest of the nerdy. Collaborative house system and an honor code.",
    town: { name: "Pasadena", size: "City, ~135,000", vibe: "Leafy and walkable, with Old Pasadena close by and the Metro into Los Angeles." },
    transNote: "Ask about housing and name systems.",
    hrt: "referral", ship: null,
    careNote: "Student Wellness refers students to St. John's Transgender Health Program, the LA LGBT Center, or UCLA for comprehensive care.",
    svg: "dome", image: "images/caltech.jpg"
  },
  // ===================== IN THE GUIDE (beyond our tour) =====================
  // ---------- Massachusetts ----------
  {
    id: "mtholyoke", name: "Mount Holyoke College", state: "MA", city: "South Hadley, MA",
    color: "#003B71", accent: "#85B0D9", size: "~2,200", accept: "~38%",
    carFree: true, transit: "Free Five College bus",
    vibe: "Gender-diverse women's college with strong STEM and a deeply supportive community.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.", womens: true,
    tour: "guide", fit: "activist",
    fitNote: "Admits trans women and nonbinary students, and has done so since 2014. Activist, warm and very queer.",
    town: { name: "South Hadley", size: "Town, ~18,000", vibe: "Quiet and green. Amherst and Northampton are a free bus ride away for cafes and community." },
    transNote: "Explicit trans-inclusive admissions, gender-neutral health center bathrooms, and Five College queer life.",
    hrt: "on-campus", ship: true,
    careNote: "Health Services starts hormones by informed consent and renews existing prescriptions; the college insurance covers hormone visits and prescriptions.",
    svg: "chapel", image: "images/mtholyoke.jpg"
  },
  {
    id: "northeastern", name: "Northeastern University", state: "MA", city: "Boston, MA",
    color: "#C8102E", accent: "#000000", size: "~20,000", accept: "~6%",
    carFree: true, transit: "MBTA Green + Orange Lines",
    vibe: "Big city campus built around paid co-op jobs, with strong CS.",
    focus: "hands-on", focusNote: "A dedicated BS in Cybersecurity built around paid co-op jobs.",
    tour: "tour", fit: "mixed",
    fitNote: "Career-minded and busy. Queer community is there; you seek it out.",
    town: { name: "Boston (Fenway)", size: "City, ~650,000", vibe: "Right in the city, between the Fenway and the museums, with two subway lines at the door." },
    transNote: "LGBTQA Resource Center with a list of nearby trans-competent clinics.",
    hrt: "ask", ship: null,
    careNote: "Couldn't confirm on-campus hormone care; the LGBTQA center lists several Boston clinics nearby. Ask.",
    svg: "hall", image: "images/northeastern.jpg"
  },
  {
    id: "bu", name: "Boston University", state: "MA", city: "Boston, MA",
    color: "#CC0000", accent: "#2D2926", size: "~18,000", accept: "~11%",
    carFree: true, transit: "MBTA Green Line (B branch)",
    vibe: "Huge urban research university strung along Commonwealth Avenue.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "Big and varied; find your people through clubs and housing.",
    town: { name: "Boston (Back Bay/Allston)", size: "City, ~650,000", vibe: "A long city campus on the Charles River, with Kenmore Square and Back Bay close by." },
    transNote: "Gender-affirming care team, and help paying for gender-affirming products.",
    hrt: "on-campus", ship: true,
    careNote: "Student Health Services provides hormone therapy; SHIP covers hormones and many surgeries.",
    svg: "tower", image: "images/bu.jpg"
  },
  {
    id: "brandeis", name: "Brandeis University", state: "MA", city: "Waltham, MA",
    color: "#003478", accent: "#7FA7D4", size: "~3,600", accept: "~39%",
    carFree: true, transit: "Commuter Rail (Brandeis/Roberts stop)",
    vibe: "Mid-sized research university with a social-justice streak.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Progressive and earnest, with strong science.",
    town: { name: "Waltham", size: "Small city, ~65,000", vibe: "Moody Street has restaurants and a movie house; Boston is about 25 minutes by train." },
    transNote: "Health center says trans care is fully part of its practice.",
    hrt: "on-campus", ship: null,
    careNote: "The Student Health Center has integrated transgender care into its practice. Ask what the student plan covers.",
    svg: "hall", image: "images/brandeis.jpg"
  },
  {
    id: "wpi", name: "Worcester Polytechnic Institute", state: "MA", city: "Worcester, MA",
    color: "#AC2B37", accent: "#A9B0B7", size: "~5,300", accept: "~58%",
    carFree: true, transit: "Commuter Rail to Boston (~1.5 hrs) + WRTA buses",
    vibe: "Project-based engineering and CS, with teams solving real problems.",
    focus: "hands-on", focusNote: "Project-based degree: every student does major real-world projects.",
    tour: "guide", fit: "nerdy",
    fitNote: "Hands-on, collaborative and known for a large queer community.",
    town: { name: "Worcester", size: "City, ~205,000", vibe: "New England's second-biggest city, with a growing food and arts scene and lots of colleges." },
    transNote: "LGBTQIAP+ student support and group therapy.",
    hrt: "ask", ship: null,
    careNote: "Student Health Services provides or refers primary care. Ask whether hormones are managed on campus.",
    svg: "hall", image: "images/wpi.jpg"
  },
  {
    id: "clark", name: "Clark University", state: "MA", city: "Worcester, MA",
    color: "#C8102E", accent: "#1C1C1C", size: "~2,300", accept: "~45%",
    carFree: true, transit: "Commuter Rail to Boston + WRTA buses",
    vibe: "Small research university with a strong social-justice bent.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Progressive and queer-friendly, with lots of student activism.",
    town: { name: "Worcester (Main South)", size: "City, ~205,000", vibe: "A working-class neighborhood near downtown Worcester; the college is deeply tied into it." },
    transNote: "Ask about housing and name systems.",
    hrt: "ask", ship: null,
    careNote: "Couldn't find Clark's health service details. Ask.",
    svg: "hall", image: "images/clark.jpg"
  },
  {
    id: "umass", name: "UMass Amherst (Commonwealth Honors College)", state: "MA", city: "Amherst, MA",
    color: "#881C1C", accent: "#212721", size: "~24,000", accept: "~60%",
    carFree: true, transit: "Free PVTA/Five College buses",
    vibe: "Big public flagship with an honors college and Five College access.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "Huge and varied. The Stonewall Center anchors queer life.",
    town: { name: "Amherst", size: "College town, ~40,000 with students", vibe: "The Five College hub; Northampton is a bus ride away." },
    transNote: "The Stonewall Center for LGBTQ+ life.",
    hrt: "on-campus", ship: true,
    careNote: "University Health Services prescribes, gives and monitors hormones (since 2015); the student plan covers hormone therapy.",
    svg: "tower", image: "images/umass.jpg"
  },

  // ---------- New York ----------
  {
    id: "rit", name: "Rochester Institute of Technology", state: "NY", city: "Rochester, NY",
    color: "#F76902", accent: "#513127", size: "~14,000", accept: "~70%",
    carFree: true, transit: "RTS buses (campus is suburban)",
    vibe: "Tech-heavy university with strong computing and game design.",
    focus: "hands-on", focusNote: "Created the first department devoted solely to computing security (2012); the BS includes co-ops and competition teams.",
    tour: "maybe", fit: "nerdy",
    fitNote: "Gamers, coders and makers, with a big Deaf community through NTID. Has an autism support program.",
    town: { name: "Henrietta, near Rochester", size: "Rochester city, ~210,000", vibe: "A suburban campus south of the city; Rochester itself has music and a good food scene, but buses are thin." },
    transNote: "Ask about housing and name systems.",
    hrt: "on-campus", ship: null,
    careNote: "The Student Health Center now lists gender-affirming hormone treatment. It stopped this care abruptly in 2017, so ask how stable it is now.",
    svg: "hall", image: "images/rit.jpg"
  },
  {
    id: "rochester", name: "University of Rochester", state: "NY", city: "Rochester, NY",
    color: "#003B71", accent: "#FFD100", size: "~6,800", accept: "~36%",
    carFree: true, transit: "Campus shuttles + RTS buses",
    vibe: "Research university with an open curriculum, strong sciences, and the Eastman School of Music.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "nerdy",
    fitNote: "Quietly brainy. Eastman makes it a real option for serious musicians.",
    town: { name: "Rochester", size: "City, ~210,000", vibe: "A mid-sized city on the Genesee River. Shuttles link campus to downtown and Eastman." },
    transNote: "Ask about housing and name systems.",
    hrt: "on-campus", ship: true,
    careNote: "University Health Service starts or continues hormones; the student plan (Aetna) covers most gender-affirming services and medications.",
    svg: "dome", image: "images/rochester.jpg"
  },
  {
    id: "bard", name: "Bard College", state: "NY", city: "Annandale-on-Hudson, NY",
    color: "#C8102E", accent: "#1C1C1C", size: "~1,900", accept: "~55%",
    carFree: false, transit: "Campus shuttle to Amtrak (Rhinecliff); rural",
    vibe: "Artsy, intense liberal arts college with a Conservatory double degree.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Artsy, left and queer. Rural, so the community is the whole world.",
    town: { name: "Annandale-on-Hudson", size: "Rural Hudson Valley", vibe: "Woods and river views; tiny Tivoli and Red Hook are nearby. Not for those who need a city." },
    transNote: "Trans Resource Guide; health staff describe themselves as TGNC-affirming.",
    hrt: "ask", ship: null,
    careNote: "Health Services lists gender-affirming care and referrals. Ask whether hormones are prescribed on campus.",
    svg: "hall", image: "images/bard.jpg"
  },

  // ---------- New Jersey ----------
  {
    id: "princeton", name: "Princeton University", state: "NJ", city: "Princeton, NJ",
    color: "#E77500", accent: "#121212", size: "~5,600", accept: "~4%",
    carFree: true, transit: "NJ Transit (the Dinky to Princeton Junction)",
    vibe: "Undergrad-focused research university with superb math.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "mixed",
    fitNote: "Eating clubs and a polished, preppy streak, alongside a strong Gender + Sexuality Resource Center.",
    town: { name: "Princeton", size: "Town, ~31,000", vibe: "A pretty, well-off town wrapped around campus; NYC is about 75 minutes by train." },
    transNote: "Gender + Sexuality Resource Center.",
    hrt: "on-campus", ship: true,
    careNote: "University Health Services offers hormone therapy; the student plan covers hormones and surgery.",
    svg: "tower", image: "images/princeton.jpg"
  },
  {
    id: "stevens", name: "Stevens Institute of Technology", state: "NJ", city: "Hoboken, NJ",
    color: "#A32638", accent: "#63666A", size: "~4,000", accept: "~46%",
    carFree: true, transit: "PATH to Manhattan",
    vibe: "Engineering and tech school on a bluff over the Hudson.",
    focus: "hands-on", focusNote: "Ranked #10 for cybersecurity in College Transitions' 2026 list.",
    tour: "maybe", fit: "nerdy",
    fitNote: "Practical and career-minded.",
    town: { name: "Hoboken", size: "Small city, ~60,000", vibe: "Dense and walkable, one PATH stop from Manhattan." },
    transNote: "Ask about housing and name systems.",
    hrt: "ask", ship: null,
    careNote: "Couldn't find Stevens' gender-affirming care details. Ask.",
    svg: "hall", image: "images/stevens.jpg"
  },
  {
    id: "rutgers", name: "Rutgers–New Brunswick (Honors College)", state: "NJ", city: "New Brunswick, NJ",
    color: "#CC0033", accent: "#5F6A72", size: "~36,000", accept: "~65%",
    carFree: true, transit: "NJ Transit Northeast Corridor + campus buses",
    vibe: "Huge public flagship with strong CS and an honors college.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "Big and diverse. Spread over several campuses linked by buses.",
    town: { name: "New Brunswick", size: "City, ~55,000", vibe: "A college-heavy small city on the train line between NYC and Philadelphia." },
    transNote: "Center for Social Justice Education and LGBT Communities.",
    hrt: "on-campus", ship: true,
    careNote: "Student Health offers hormone therapy and monitoring for students on any insurance; SHIP covers continuous hormone therapy.",
    svg: "hall", image: "images/rutgers.jpg"
  },

  // ---------- Pennsylvania ----------
  {
    id: "brynmawr", name: "Bryn Mawr College", state: "PA", city: "Bryn Mawr, PA",
    color: "#FFC72C", accent: "#4B3F72", size: "~1,400", accept: "~34%",
    carFree: true, transit: "SEPTA Regional Rail to Philadelphia",
    vibe: "Women's college with a famous math tradition and shared classes with Haverford and Swarthmore.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.", womens: true,
    tour: "guide", fit: "activist",
    fitNote: "Admits trans women. Intellectual, progressive and close-knit.",
    town: { name: "Bryn Mawr (Main Line)", size: "Suburb", vibe: "A leafy Main Line suburb with a train straight into Philadelphia." },
    transNote: "Gender-affirming care navigation appointments.",
    hrt: "continue", ship: null,
    careNote: "Health Services continues and supports hormone therapy; starting hormones goes through a trusted community partner.",
    svg: "tower", image: "images/brynmawr.jpg"
  },

  // ---------- Maryland ----------
  {
    id: "jhu", name: "Johns Hopkins University", state: "MD", city: "Baltimore, MD",
    color: "#002D72", accent: "#68ACE5", size: "~6,000", accept: "~6%",
    carFree: true, transit: "JHU shuttles + MARC/Amtrak to DC and NYC",
    vibe: "Research powerhouse with Peabody Conservatory double degrees.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "Hardworking, preprofessional and research-driven.",
    town: { name: "Baltimore (Charles Village)", size: "City, ~570,000", vibe: "A real city of rowhouse neighborhoods; campus sits in a leafy pocket." },
    transNote: "Office of Gender and Sexuality Resources.",
    hrt: "on-campus", ship: true,
    careNote: "Student Health & Well-Being prescribes hormones by informed consent, for students 18 and older; the student plan covers hormones.",
    svg: "dome", image: "images/jhu.jpg"
  },

  // ---------- Illinois ----------
  {
    id: "northwestern", name: "Northwestern University", state: "IL", city: "Evanston, IL",
    color: "#4E2A84", accent: "#B6ACD1", size: "~8,800", accept: "~7%",
    carFree: true, transit: "CTA Purple Line + Metra",
    vibe: "Lakefront research university with the Bienen School of Music.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "Ambitious and preprofessional, with heavy Greek life.",
    town: { name: "Evanston", size: "City, ~75,000", vibe: "A walkable lakeside city just north of Chicago; the Purple Line runs into town." },
    transNote: "Ask about housing and name systems.",
    hrt: "on-campus", ship: null,
    careNote: "Student Health Service–Evanston now starts and refills hormones on site. Ask what the student plan covers.",
    svg: "tower", image: "images/northwestern.jpg"
  },
  {
    id: "iit", name: "Illinois Institute of Technology", state: "IL", city: "Chicago, IL",
    color: "#CC0000", accent: "#5F6062", size: "~3,300", accept: "~60%",
    carFree: true, transit: "CTA Green + Red Lines",
    vibe: "Tech university on a landmark Mies van der Rohe campus.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "nerdy",
    fitNote: "Small, practical and STEM-focused.",
    town: { name: "Bronzeville, Chicago", size: "Chicago, ~2.7 million", vibe: "South of the Loop, with two L lines nearby." },
    transNote: "Ask about housing and name systems.",
    hrt: "ask", ship: null,
    careNote: "Couldn't find Illinois Tech's student health details. Ask.",
    svg: "hall", image: "images/iit.jpg"
  },
  {
    id: "uic", name: "University of Illinois Chicago (Honors College)", state: "IL", city: "Chicago, IL",
    color: "#001E62", accent: "#D50032", size: "~22,000", accept: "~79%",
    carFree: true, transit: "CTA Blue + Pink Lines",
    vibe: "Diverse public research university with its own medical center.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "One of the most diverse campuses in the country.",
    town: { name: "Near West Side, Chicago", size: "Chicago, ~2.7 million", vibe: "Next to Little Italy and Pilsen; the Loop is minutes away." },
    transNote: "Gender and Sexuality Center with a trans resource guide.",
    hrt: "ask", ship: true,
    careNote: "The CampusCare student plan covers gender-affirming treatment; UI Health on campus has LGBTQIA+-inclusive doctors. Ask how students start care.",
    svg: "hall", image: "images/uic.jpg"
  },

  // ---------- Minnesota ----------
  {
    id: "macalester", name: "Macalester College", state: "MN", city: "St. Paul, MN",
    color: "#01426A", accent: "#D44420", size: "~2,000", accept: "~28%",
    carFree: true, transit: "Metro Transit A Line + buses",
    vibe: "Urban liberal arts college with a global, activist bent.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Engaged, internationally minded and very left.",
    town: { name: "St. Paul (Mac-Groveland)", size: "Twin Cities, ~3.7 million metro", vibe: "A friendly neighborhood of cafes and bookshops in a big metro." },
    transNote: "Queer/trans campus and community resource list.",
    hrt: "on-campus", ship: true,
    careNote: "The Hamre Center provides gender-affirming care by informed consent with no visit fees; the plan has covered it at the usual rate.",
    svg: "hall", image: "images/macalester.jpg"
  },
  {
    id: "carleton", name: "Carleton College", state: "MN", city: "Northfield, MN",
    color: "#003069", accent: "#F2A900", size: "~2,000", accept: "~20%",
    carFree: true, transit: "Walkable town; bus links to the Twin Cities",
    vibe: "Quirky, collaborative liberal arts college with strong math and CS.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "nerdy",
    fitNote: "Famously quirky and cooperative.",
    town: { name: "Northfield", size: "Small town, ~20,000", vibe: "A small river town with a charming downtown; the Twin Cities are about an hour away." },
    transNote: "Gender & Sexuality Center with a trans healthcare FAQ.",
    hrt: "referral", ship: true,
    careNote: "Student Health doesn't prescribe hormones; it refers to Northfield clinics and helps set up first visits. The Wellfleet student plan covers hormones.",
    svg: "chapel", image: "images/carleton.jpg"
  },
  {
    id: "umn", name: "University of Minnesota–Twin Cities", state: "MN", city: "Minneapolis, MN",
    color: "#7A0019", accent: "#FFCC33", size: "~40,000", accept: "~77%",
    carFree: true, transit: "Metro Green Line light rail",
    vibe: "Huge public research university with strong CS and math.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "Big and varied, in a state with trans refuge laws.",
    town: { name: "Minneapolis", size: "City, ~425,000", vibe: "A big, bikeable city; light rail links campus to both downtowns." },
    transNote: "Gender and Sexuality Center for Queer and Trans Life.",
    hrt: "on-campus", ship: null,
    careNote: "Boynton Health runs a transgender health clinic: informed consent for students 18 and older, and it can take over existing hormone care.",
    svg: "dome", image: "images/umn.jpg"
  },

  // ---------- Vermont ----------
  {
    id: "uvm", name: "University of Vermont", state: "VT", city: "Burlington, VT",
    color: "#154734", accent: "#FFD416", size: "~11,000", accept: "~60%",
    carFree: true, transit: "Walkable Burlington + GMT buses",
    vibe: "Outdoorsy public university on a hill over Lake Champlain.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "activist",
    fitNote: "Crunchy, progressive and outdoorsy.",
    town: { name: "Burlington", size: "Small city, ~45,000", vibe: "Church Street, the lake and mountains, all walkable. Long winters." },
    transNote: "Student Health has a WPATH-certified physician on staff.",
    hrt: "on-campus", ship: null,
    careNote: "Student Health prescribes hormones without referral, but usually after at least three visits.",
    svg: "tower", image: "images/uvm.jpg"
  },

  // ---------- Washington ----------
  {
    id: "uw", name: "University of Washington", state: "WA", city: "Seattle, WA",
    color: "#4B2E83", accent: "#B7A57A", size: "~37,000", accept: "~43%",
    carFree: true, transit: "Link light rail (U District)",
    vibe: "Huge public research university with top CS.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "mixed",
    fitNote: "Big and progressive; CS is very competitive to get into.",
    town: { name: "Seattle (U District)", size: "City, ~750,000", vibe: "A lively student neighborhood; light rail reaches downtown and Capitol Hill." },
    transNote: "Gender-affirming care listed across health and counseling.",
    hrt: "on-campus", ship: null,
    careNote: "Hall Health starts and manages hormone therapy. Ask what the student plan covers.",
    svg: "tower", image: "images/uw.jpg"
  },

  // ---------- Oregon ----------
  {
    id: "reed", name: "Reed College", state: "OR", city: "Portland, OR",
    color: "#A70E16", accent: "#2B2B2B", size: "~1,500", accept: "~40%",
    carFree: true, transit: "TriMet buses + Orange Line",
    vibe: "Intensely academic, famously nonconformist liberal arts college.",
    focus: "theory", focusNote: "Computer science leans toward theory, or the department is small; few hands-on security offerings.",
    tour: "guide", fit: "activist",
    fitNote: "Brainy, odd and very queer. Thesis required for everyone.",
    town: { name: "Portland (Eastmoreland)", size: "City, ~630,000", vibe: "A leafy corner of a quirky, bookish city." },
    transNote: "Trans and gender-nonconforming peer group and FAQ.",
    hrt: "on-campus", ship: null,
    careNote: "The Health & Counseling Center has in-house prescribers for hormones and does labs for off-campus providers.",
    svg: "hall", image: "images/reed.jpg"
  },

  // ---------- California ----------
  {
    id: "ucsc", name: "UC Santa Cruz", state: "CA", city: "Santa Cruz, CA",
    color: "#003C6C", accent: "#FDC700", size: "~17,000", accept: "~60%",
    carFree: true, transit: "Santa Cruz Metro + campus shuttles",
    vibe: "Redwood-forest campus with a laid-back, progressive culture.",
    focus: "mixed", focusNote: "Strong CS with security courses on offer. Ask about hands-on labs and a CTF (hacking competition) team.",
    tour: "guide", fit: "activist",
    fitNote: "Laid-back, left and very queer.",
    town: { name: "Santa Cruz", size: "City, ~62,000", vibe: "Beach town with a boardwalk and a quirky downtown." },
    transNote: "Ask about housing and name systems.",
    hrt: "on-campus", ship: true,
    careNote: "The Student Health Center starts and refills hormones; UC SHIP covers hormone therapy.",
    svg: "tower", image: "images/ucsc.jpg"
  }
];

/* ==========================================================================
   ## LOCALSTORAGE STATE & STARTER DATA
   ========================================================================== */
const STORAGE_KEY = "trans_lighthouses_state_v1";

function getStarterState() {
  return {
    selectedState: "MA",
    openDoorsState: "ALL",
    ratings: {
      brown: "interested",
      mit: "interested"
    },
    tours: {
      brown: { planned: true, date: "Feb 2027 (Winter Break)" },
      mit: { planned: false, date: "Feb 2027 (Presidents' Day)" }
    },
    careNotes: {},
    notes: [
      {
        id: "n-brown",
        title: "February Winter Break Preview",
        schoolId: "brown",
        date: "2026-12-25",
        body: "Planning to visit during February winter break—want to walk College Hill, check out Thayer Street, and get a feel for the campus.",
        photo: ""
      },
      {
        id: "n-mit",
        title: "Presidents' Day Preview Notes",
        schoolId: "mit",
        date: "2026-12-15",
        body: "Planning to check out the physics labs, the student center, and how easy the Red Line commute feels in winter.",
        photo: ""
      }
    ]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getStarterState();
    return Object.assign(getStarterState(), JSON.parse(raw));
  } catch {
    return getStarterState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

let appState = loadState();
let activeLegalFilter = "all";
let activeCareFilter = "all";
let activeListFilter = "all";
let activeFitFilter = "all";
let activeFocusFilter = "all";
let hideWomens = false;
let activeScopeFilter = "all";

/* ==========================================================================
   ## CARE + FIT TAG HELPERS
   ========================================================================== */
function hrtTag(c) {
  if (c.hrt === "on-campus") return '<span class="mini-tag tag-yes">HRT on campus</span>';
  if (c.hrt === "continue") return '<span class="mini-tag tag-mid">HRT refills on campus</span>';
  if (c.hrt === "referral") return '<span class="mini-tag tag-mid">HRT by referral</span>';
  return '<span class="mini-tag tag-ask">HRT: ask on tour</span>';
}
function shipTag(c) {
  return c.ship === true
    ? '<span class="mini-tag tag-yes">SHIP covers HRT</span>'
    : '<span class="mini-tag tag-ask">SHIP: ask</span>';
}
function byTour(list) {
  const F = ["hands-on", "mixed", "theory"];
  return [...list].sort((a, b) =>
    TOUR_ORDER.indexOf(a.tour) - TOUR_ORDER.indexOf(b.tour) || F.indexOf(a.focus) - F.indexOf(b.focus));
}
function groupedHTML(list, renderOne) {
  return TOUR_ORDER.map((t) => {
    const items = byTour(list).filter((c) => c.tour === t);
    if (!items.length) return "";
    return `<h2 class="group-heading">${TOUR_HEADINGS[t]} <span class="group-count">${items.length}</span></h2>
      <div class="group-grid">${items.map(renderOne).join("")}</div>`;
  }).join("");
}
function focusTag(c) {
  return `<span class="mini-tag focus-tag focus-${c.focus}">${FOCUS_LABELS[c.focus] || ""}</span>`;
}
function womensTag(c) {
  return c.womens ? '<span class="mini-tag womens-tag">Women\'s college</span>' : "";
}
function fitTag(c) {
  return `<span class="mini-tag fit-tag fit-${c.fit}">${FIT_LABELS[c.fit] || ""}</span>`;
}

/* ==========================================================================
   ## INLINE ARCHITECTURAL SVGs FOR COLLEGE CARDS
   ========================================================================== */
function getBuildingSVG(type, color) {
  if (type === "dome") {
    return `<svg viewBox="0 0 120 80" fill="none">
      <rect x="20" y="45" width="80" height="35" fill="#FFFFFF" opacity="0.92"/>
      <path d="M35 45 C35 20, 85 20, 85 45 Z" fill="#FFFFFF" opacity="0.95"/>
      <rect x="57" y="12" width="6" height="10" fill="#FFFFFF"/>
      <rect x="28" y="52" width="6" height="28" fill="${color}" opacity="0.22"/>
      <rect x="44" y="52" width="6" height="28" fill="${color}" opacity="0.22"/>
      <rect x="70" y="52" width="6" height="28" fill="${color}" opacity="0.22"/>
      <rect x="86" y="52" width="6" height="28" fill="${color}" opacity="0.22"/>
    </svg>`;
  }
  if (type === "tower") {
    return `<svg viewBox="0 0 120 80" fill="none">
      <rect x="48" y="16" width="24" height="64" fill="#FFFFFF" opacity="0.95"/>
      <path d="M44 16 L60 4 L76 16 Z" fill="#FFFFFF"/>
      <rect x="55" y="24" width="10" height="10" rx="2" fill="${color}" opacity="0.3"/>
      <rect x="24" y="58" width="24" height="22" fill="#FFFFFF" opacity="0.8"/>
      <rect x="72" y="58" width="24" height="22" fill="#FFFFFF" opacity="0.8"/>
    </svg>`;
  }
  if (type === "arch") {
    return `<svg viewBox="0 0 120 80" fill="none">
      <rect x="28" y="18" width="64" height="62" fill="#FFFFFF" opacity="0.95"/>
      <path d="M44 80 L44 48 C44 36, 76 36, 76 48 L76 80 Z" fill="${color}" opacity="0.85"/>
    </svg>`;
  }
  // chapel / hall fallback
  return `<svg viewBox="0 0 120 80" fill="none">
    <rect x="22" y="40" width="76" height="40" fill="#FFFFFF" opacity="0.92"/>
    <path d="M18 40 L60 18 L102 40 Z" fill="#FFFFFF" opacity="0.96"/>
    <rect x="54" y="52" width="12" height="28" fill="${color}" opacity="0.28"/>
    <rect x="30" y="50" width="8" height="14" fill="${color}" opacity="0.22"/>
    <rect x="82" y="50" width="8" height="14" fill="${color}" opacity="0.22"/>
  </svg>`;
}

/* ==========================================================================
   ## NAVIGATION
   ========================================================================== */
function switchPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === pageId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const navEl = e.target.closest("[data-nav]");
  if (navEl) {
    e.preventDefault();
    switchPage(navEl.dataset.nav);
  }
});

/* ==========================================================================
   ## RENDER: STATE-BY-STATE
   ========================================================================== */
function renderStateByState() {
  const grid = document.getElementById("state-tile-grid");
  const quick = document.getElementById("state-quick-pills");
  const filtered = STATES_DATA.filter((s) => activeLegalFilter === "all" || s.legal === activeLegalFilter);

  grid.innerHTML = filtered.map((s) => `
    <button class="state-tile ${s.legal} ${appState.selectedState === s.code ? "active" : ""}" data-select-state="${s.code}">
      <span class="state-tile-code">${s.code}</span>
      <span class="state-tile-name">${s.name}</span>
    </button>
  `).join("");

  quick.innerHTML = STATES_DATA.slice(0, 6).map((s) => `
    <button class="pill ${appState.selectedState === s.code ? "active" : ""}" data-select-state="${s.code}">${s.code}</button>
  `).join("");

  const current = STATES_DATA.find((s) => s.code === appState.selectedState) || STATES_DATA[0];
  const schools = COLLEGES_DATA.filter((c) => c.state === current.code);
  document.getElementById("state-policy-panel").innerHTML = `
    <span class="badge ${current.legal === "high" ? "badge-high" : "badge-mixed"}">
      ${current.legal === "high" ? "High Protection" : "Mixed / Case-by-Case"}
    </span>
    <h2>${current.name} (${current.code})</h2>
    <p>${current.summary}</p>
    <p class="small muted">Healthcare shield law: <strong>${current.shieldLaw ? "Yes" : "Limited / Verify locally"}</strong></p>
    <p class="small muted">Schools listed in <em>open doors</em>: <strong>${schools.length}</strong></p>
    <button class="btn-subtle" data-jump-open-doors="${current.code}">Browse ${current.code} colleges &rarr;</button>
  `;
}

document.addEventListener("click", (e) => {
  const st = e.target.closest("[data-select-state]");
  if (st) {
    appState.selectedState = st.dataset.selectState;
    saveState();
    renderStateByState();
  }
  const jump = e.target.closest("[data-jump-open-doors]");
  if (jump) {
    appState.openDoorsState = jump.dataset.jumpOpenDoors;
    saveState();
    renderOpenDoors();
    switchPage("open-doors");
  }
  const sf = e.target.closest("[data-scope-filter]");
  if (sf) {
    activeScopeFilter = sf.dataset.scopeFilter;
    document.querySelectorAll("[data-scope-filter]").forEach((b) => b.classList.toggle("active", b === sf));
    renderOpenDoors();
  }
  const fo = e.target.closest("[data-focus-filter]");
  if (fo) {
    activeFocusFilter = fo.dataset.focusFilter;
    document.querySelectorAll("[data-focus-filter]").forEach((b) => b.classList.toggle("active", b === fo));
    renderOpenDoors();
  }
  const ff = e.target.closest("[data-fit-filter]");
  if (ff) {
    activeFitFilter = ff.dataset.fitFilter;
    document.querySelectorAll("[data-fit-filter]").forEach((b) => b.classList.toggle("active", b === ff));
    renderOpenDoors();
  }
  const lf = e.target.closest("[data-legal-filter]");
  if (lf) {
    activeLegalFilter = lf.dataset.legalFilter;
    document.querySelectorAll("[data-legal-filter]").forEach((b) => b.classList.toggle("active", b === lf));
    renderStateByState();
  }
});

/* ==========================================================================
   ## RENDER: AFFIRMING CARE
   ========================================================================== */
function renderAffirmingCare() {
  const grid = document.getElementById("care-grid");
  const list = COLLEGES_DATA.filter((c) => {
    if (activeCareFilter === "on-campus") return c.hrt === "on-campus";
    if (activeCareFilter === "refills") return c.hrt === "on-campus" || c.hrt === "continue";
    if (activeCareFilter === "ship") return c.ship === true;
    return true;
  });

  grid.innerHTML = groupedHTML(list, (c) => `
    <div class="trans-border-card">
      <div class="care-card-header">
        <div>
          <h3>${c.name}</h3>
          <span class="small muted">${c.city}</span>
        </div>
        <span class="mini-tag">${c.state}</span>
      </div>
      <div class="care-tags">
        ${hrtTag(c)}
        ${shipTag(c)}
      </div>
      <p class="small muted">${c.careNote}</p>
      <p class="small muted">${c.transNote}</p>
      <input
        type="text"
        class="notes-input"
        placeholder="Add personal insurance or clinic notes..."
        data-care-note="${c.id}"
        value="${(appState.careNotes[c.id] || "").replace(/"/g, "&quot;")}"
      />
    </div>
  `);
}

document.addEventListener("click", (e) => {
  const cf = e.target.closest("[data-care-filter]");
  if (cf) {
    activeCareFilter = cf.dataset.careFilter;
    document.querySelectorAll("[data-care-filter]").forEach((b) => b.classList.toggle("active", b === cf));
    renderAffirmingCare();
  }
});

document.addEventListener("input", (e) => {
  if (e.target.dataset.careNote) {
    appState.careNotes[e.target.dataset.careNote] = e.target.value;
    saveState();
  }
});

/* ==========================================================================
   ## RENDER: OPEN DOORS & SLIDE-OVER DRAWER
   ========================================================================== */
function renderOpenDoors() {
  const pills = document.getElementById("open-doors-state-pills");
  const states = ["ALL", ...STATES_DATA.map((s) => s.code)];
  pills.innerHTML = states.map((code) => `
    <button class="pill ${appState.openDoorsState === code ? "active" : ""}" data-od-state="${code}">${code === "ALL" ? "All" : code}</button>
  `).join("");

  const carFreeOnly = document.getElementById("carfree-only-toggle").checked;
  const filtered = COLLEGES_DATA.filter((c) => {
    if (appState.openDoorsState !== "ALL" && c.state !== appState.openDoorsState) return false;
    if (carFreeOnly && !c.carFree) return false;
    if (activeFitFilter !== "all" && c.fit !== activeFitFilter) return false;
    if (activeFocusFilter !== "all" && c.focus !== activeFocusFilter) return false;
    if (hideWomens && c.womens) return false;
    if (activeScopeFilter === "tour" && c.tour === "guide") return false;
    return true;
  });

  document.getElementById("college-cards-grid").innerHTML = groupedHTML(filtered, (c) => {
    const rating = appState.ratings[c.id];
    const chip = rating ? rating.replace("-", " ") : "";
    return `
      <button class="college-card" data-open-drawer="${c.id}">
        <div class="college-card-art" style="background: linear-gradient(135deg, ${c.color}, ${c.accent});">
          <div class="college-card-fallback">${getBuildingSVG(c.svg, c.color)}</div>
          ${c.image ? `<img class="college-card-photo" src="${c.image}" alt="${c.name} campus" loading="lazy" onerror="this.remove()" />` : ""}
          ${chip ? `<span class="college-status-chip">${chip}</span>` : ""}
        </div>
        <div class="college-card-body">
          <h3>${c.name}</h3>
          <div class="college-meta">${c.city} &middot; ${c.size}</div>
          <div class="care-tags">${focusTag(c)}${fitTag(c)}${womensTag(c)}${c.tour !== "tour" ? `<span class="mini-tag tour-tag">${TOUR_LABELS[c.tour]}</span>` : ""}</div>
          <p class="small muted">${c.vibe}</p>
        </div>
      </button>
    `;
  }) || `<p class="muted">No schools match these filters yet.</p>`;
}

function openCollegeDrawer(schoolId) {
  const c = COLLEGES_DATA.find((x) => x.id === schoolId);
  if (!c) return;
  const rating = appState.ratings[c.id] || "";
  const tour = appState.tours[c.id] || { planned: false, date: "" };

  document.getElementById("drawer-content").innerHTML = `
    <button class="drawer-close" id="close-drawer-btn" aria-label="Close panel">&times;</button>
    <span class="mini-tag">${c.state}</span>
    <h2 style="margin-top:0.5rem;">${c.name}</h2>
    <p class="muted">${c.city}</p>
    ${c.image ? `<img class="drawer-hero-photo" src="${c.image}" alt="${c.name} campus" onerror="this.remove()" />` : ""}
    <p>${c.vibe}</p>

    <div class="stats-grid">
      <div class="stat-box"><span class="stat-label">Undergrads</span><span class="stat-value">${c.size}</span></div>
      <div class="stat-box"><span class="stat-label">~Acceptance</span><span class="stat-value">${c.accept}</span></div>
      <div class="stat-box" style="grid-column: span 2;"><span class="stat-label">Car-Free Transit</span><span class="stat-value">${c.transit}</span></div>
    </div>

    <div class="drawer-section">
      <h4>Town vibe</h4>
      <p class="small"><strong>${c.town.name}</strong> &middot; ${c.town.size}</p>
      <p class="small">${c.town.vibe}</p>
    </div>

    <div class="drawer-section">
      <h4>Learning style</h4>
      <div class="care-tags">${focusTag(c)}</div>
      <p class="small">${c.focusNote}</p>
    </div>

    <div class="drawer-section">
      <h4>Social fit</h4>
      <div class="care-tags">${fitTag(c)}${womensTag(c)}<span class="mini-tag tour-tag">${TOUR_LABELS[c.tour]}</span></div>
      <p class="small">${c.fitNote}</p>
    </div>

    <div class="drawer-section">
      <h4>Trans support &amp; care</h4>
      <div class="care-tags">${hrtTag(c)}${shipTag(c)}</div>
      <p class="small">${c.careNote}</p>
      <p class="small">${c.transNote}</p>
      ${c.localNote ? `<p class="small"><em>${c.localNote}</em></p>` : ""}
      <p class="small muted">Care info checked ${DATA_CHECKED}. Policies shift; confirm on the tour.</p>
    </div>

    <h4 style="margin-top:1rem;">Add to charted path</h4>
    <div class="rating-buttons">
      <button class="rating-btn ${rating === "interested" ? "active" : ""}" data-rate="${c.id}:interested">Interested</button>
      <button class="rating-btn ${rating === "unsure" ? "active" : ""}" data-rate="${c.id}:unsure">Unsure</button>
      <button class="rating-btn ${rating === "not-interested" ? "active" : ""}" data-rate="${c.id}:not-interested">Not interested</button>
    </div>

    <div class="tour-toggle-box">
      <label class="checkbox-label">
        <input type="checkbox" id="drawer-tour-check" data-tour-school="${c.id}" ${tour.planned ? "checked" : ""} />
        Include as planned tour
      </label>
      <input
        type="text"
        class="notes-input"
        placeholder="Target dates (e.g., Feb 2027)"
        id="drawer-tour-date"
        data-tour-date="${c.id}"
        value="${(tour.date || "").replace(/"/g, "&quot;")}"
      />
    </div>
  `;

  document.getElementById("drawer-backdrop").classList.remove("hidden");
  document.getElementById("college-drawer").classList.remove("hidden");
}

function closeDrawer() {
  document.getElementById("drawer-backdrop").classList.add("hidden");
  document.getElementById("college-drawer").classList.add("hidden");
}

document.addEventListener("click", (e) => {
  const od = e.target.closest("[data-od-state]");
  if (od) {
    appState.openDoorsState = od.dataset.odState;
    saveState();
    renderOpenDoors();
  }
  const open = e.target.closest("[data-open-drawer]");
  if (open) openCollegeDrawer(open.dataset.openDrawer);
  if (e.target.id === "close-drawer-btn" || e.target.id === "drawer-backdrop") closeDrawer();

  const rateBtn = e.target.closest("[data-rate]");
  if (rateBtn) {
    const [id, val] = rateBtn.dataset.rate.split(":");
    appState.ratings[id] = val;
    saveState();
    openCollegeDrawer(id);
    renderOpenDoors();
    renderChartedPath();
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "carfree-only-toggle") renderOpenDoors();
  if (e.target.id === "hide-womens-toggle") { hideWomens = e.target.checked; renderOpenDoors(); }
  if (e.target.dataset.tourSchool) {
    const id = e.target.dataset.tourSchool;
    appState.tours[id] = appState.tours[id] || { planned: false, date: "" };
    appState.tours[id].planned = e.target.checked;
    saveState();
    renderChartedPath();
  }
});

document.addEventListener("input", (e) => {
  if (e.target.dataset.tourDate) {
    const id = e.target.dataset.tourDate;
    appState.tours[id] = appState.tours[id] || { planned: false, date: "" };
    appState.tours[id].date = e.target.value;
    saveState();
    renderChartedPath();
  }
});

/* ==========================================================================
   ## RENDER: CHARTED PATH & TUCKED-IN FIELD NOTES
   ========================================================================== */
function renderChartedPath() {
  const savedIds = Object.keys(appState.ratings).filter((id) => {
    const r = appState.ratings[id];
    if (activeListFilter === "all") return true;
    return r === activeListFilter;
  });

  document.getElementById("nav-list-count").textContent = Object.keys(appState.ratings).length;

  const listEl = document.getElementById("charted-list-container");
  if (savedIds.length === 0) {
    listEl.innerHTML = `<p class="muted">No schools here yet. Head to <em>open doors</em> to rate a few campuses.</p>`;
  } else {
    listEl.innerHTML = `
      <table class="list-table">
        <thead>
          <tr><th>School</th><th>Location</th><th>Status</th><th>Tour</th><th>Dates</th></tr>
        </thead>
        <tbody>
          ${savedIds.map((id) => {
            const c = COLLEGES_DATA.find((x) => x.id === id);
            if (!c) return "";
            const t = appState.tours[id] || {};
            return `
              <tr>
                <td><button class="text-link" style="background:none;border:none;padding:0;cursor:pointer;" data-open-drawer="${c.id}">${c.name}</button></td>
                <td>${c.city}</td>
                <td><span class="mini-tag">${appState.ratings[id]}</span></td>
                <td>${t.planned ? "&#10003; Planned" : "&mdash;"}</td>
                <td class="small muted">${t.date || "TBD"}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    `;
  }

  // Tour Lineup
  const plannedEl = document.getElementById("planned-tours-list");
  const unplannedEl = document.getElementById("unplanned-tours-list");
  const allSaved = Object.keys(appState.ratings).map((id) => COLLEGES_DATA.find((x) => x.id === id)).filter(Boolean);

  const planned = allSaved.filter((c) => appState.tours[c.id]?.planned);
  const unplanned = allSaved.filter((c) => !appState.tours[c.id]?.planned && appState.ratings[c.id] === "interested");

  plannedEl.innerHTML = planned.length
    ? planned.map((c) => `<div class="tour-item"><strong>${c.name}</strong><span class="small muted">${appState.tours[c.id]?.date || "TBD"}</span></div>`).join("")
    : `<p class="small muted">No planned tours yet.</p>`;

  unplannedEl.innerHTML = unplanned.length
    ? unplanned.map((c) => `<div class="tour-item"><strong>${c.name}</strong><span class="small muted">Needs scheduling</span></div>`).join("")
    : `<p class="small muted">All interested schools are scheduled.</p>`;

  // Populate composer school dropdown
  const select = document.getElementById("note-school");
  select.innerHTML = byTour(COLLEGES_DATA).map((c) => `<option value="${c.id}">${c.name}</option>`).join("");

  // Render notes feed
  const feed = document.getElementById("notes-feed");
  feed.innerHTML = appState.notes.map((n) => {
    const c = COLLEGES_DATA.find((x) => x.id === n.schoolId);
    return `
      <article class="note-card">
        ${n.photo
          ? `<img src="${n.photo}" alt="${n.title}" class="note-photo" data-lightbox="${n.photo}" />`
          : `<div class="postcard-placeholder"><span>${c ? c.name : "Field Note"}</span><span class="small">waiting for photos</span></div>`}
        <h4>${n.title}</h4>
        <p class="small muted">${c ? c.name : ""} ${n.date ? "&middot; " + n.date : ""}</p>
        <p class="small">${n.body}</p>
      </article>
    `;
  }).join("");
}

document.addEventListener("click", (e) => {
  const lf = e.target.closest("[data-list-filter]");
  if (lf) {
    activeListFilter = lf.dataset.listFilter;
    document.querySelectorAll("[data-list-filter]").forEach((b) => b.classList.toggle("active", b === lf));
    renderChartedPath();
  }
  if (e.target.id === "reset-data-btn") {
    appState = getStarterState();
    saveState();
    renderOpenDoors();
    renderChartedPath();
  }
  if (e.target.id === "toggle-composer-btn" || e.target.id === "cancel-composer-btn") {
    document.getElementById("note-composer-form").classList.toggle("hidden");
  }
  if (e.target.dataset.lightbox) {
    document.getElementById("lightbox-img").src = e.target.dataset.lightbox;
    document.getElementById("lightbox").classList.remove("hidden");
  }
  if (e.target.id === "lightbox-close" || e.target.id === "lightbox") {
    document.getElementById("lightbox").classList.add("hidden");
  }
});

document.getElementById("note-composer-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("note-title").value.trim();
  const schoolId = document.getElementById("note-school").value;
  const date = document.getElementById("note-date").value;
  const body = document.getElementById("note-body").value.trim();
  const file = document.getElementById("note-photo").files[0];

  const addNote = (photoData) => {
    appState.notes.unshift({ id: `n-${Date.now()}`, title, schoolId, date, body, photo: photoData });
    saveState();
    renderChartedPath();
    e.target.reset();
    e.target.classList.add("hidden");
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = () => addNote(reader.result);
    reader.readAsDataURL(file);
  } else {
    addNote("");
  }
});

/* ==========================================================================
   ## INITIALIZE APP
   ========================================================================== */
renderStateByState();
renderAffirmingCare();
renderOpenDoors();
renderChartedPath();
