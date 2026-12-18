/* ==========================================================================
   ## DATA: STATES, LAWS & COLLEGES
   Edit or expand these arrays to add more states, schools, or policy notes.
   ========================================================================== */
const STATES_DATA = [
  { code: "MA", name: "Massachusetts", legal: "high", summary: "Explicit nondiscrimination laws covering gender identity in education, housing, and healthcare.", shieldLaw: true },
  { code: "RI", name: "Rhode Island", legal: "high", summary: "Strong statewide protections for transgender students and accessible urban campuses.", shieldLaw: true },
  { code: "NY", name: "New York", legal: "high", summary: "Explicit state anti-discrimination laws and broad gender-affirming healthcare protections.", shieldLaw: true },
  { code: "IL", name: "Illinois", legal: "high", summary: "Robust state protections in education and healthcare alongside Chicago transit access.", shieldLaw: true },
  { code: "CA", name: "California", legal: "high", summary: "Comprehensive statewide legal and healthcare shield protections.", shieldLaw: true },
  { code: "PA", name: "Pennsylvania", legal: "mixed", summary: "Mixed statewide statutory protections; strong municipal protections in Pittsburgh and Philadelphia.", shieldLaw: false },
  { code: "CT", name: "Connecticut", legal: "high", summary: "Explicit education and healthcare protections across walkable college towns.", shieldLaw: true },
  { code: "WA", name: "Washington", legal: "high", summary: "Strong state shield laws and nondiscrimination protections.", shieldLaw: true },
  { code: "OR", name: "Oregon", legal: "high", summary: "Comprehensive gender-affirming care and safe school protections.", shieldLaw: true }
];

const COLLEGES_DATA = [
  {
    id: "mit", name: "MIT", state: "MA", city: "Cambridge, MA",
    color: "#A31F34", accent: "#8A8B8C", size: "~4,500", accept: "~5%",
    carFree: true, transit: "MBTA Red Line (Kendall/MIT)",
    vibe: "Collaborative STEM powerhouse in an ultra-walkable urban corridor.",
    transNote: "Chosen name & pronoun systems, gender-inclusive housing, strong campus Pride community.",
    onCampusHRT: true, shipCovers: true, svg: "dome", image: "images/mit.jpg"
  },
  {
    id: "mtholyoke", name: "Mount Holyoke College", state: "MA", city: "South Hadley, MA",
    color: "#003B71", accent: "#85B0D9", size: "~2,200", accept: "~40%",
    carFree: true, transit: "Free Five College Bus Network",
    vibe: "Gender diverse women's college welcoming trans women & nonbinary students since 2014.",
    transNote: "Explicit trans-inclusive admissions policy, deeply supportive community, connected to Amherst/Smith/UMass.",
    onCampusHRT: true, shipCovers: true, svg: "chapel", image: "images/mtholyoke.jpg"
  },
  {
    id: "amherst", name: "Amherst College", state: "MA", city: "Amherst, MA",
    color: "#3F1F69", accent: "#B8A9C9", size: "~1,900", accept: "~9%",
    carFree: true, transit: "Walkable town + Free Five College Bus",
    vibe: "Open curriculum, small seminars, and strong physics/math department.",
    transNote: "Gender-inclusive housing, Queer Resource Center, and easy access to Five College queer community.",
    onCampusHRT: true, shipCovers: true, svg: "chapel", image: "images/amherst.jpg"
  },
  {
    id: "brown", name: "Brown University", state: "RI", city: "Providence, RI",
    color: "#4E3629", accent: "#ED1C24", size: "~7,100", accept: "~5%",
    carFree: true, transit: "Walkable College Hill + RIPTA",
    vibe: "Creative, open-curriculum campus right above Thayer Street.",
    transNote: "Strong chosen-name integration, LGBTQ Center, and gender-inclusive housing.",
    onCampusHRT: true, shipCovers: true, svg: "hall", image: "images/brown.jpg"
  },
  {
    id: "uchicago", name: "University of Chicago", state: "IL", city: "Chicago, IL",
    color: "#800000", accent: "#767676", size: "~7,500", accept: "~5%",
    carFree: true, transit: "Metra Electric & CTA Green/Red Lines",
    vibe: "Gothic quads, big ideas, math/physics intensity in Hyde Park.",
    transNote: "Comprehensive student health coverage and LGBTQ Student Life center.",
    onCampusHRT: true, shipCovers: true, svg: "tower", image: "images/uchicago.jpg"
  },
  {
    id: "berkeley", name: "UC Berkeley", state: "CA", city: "Berkeley, CA",
    color: "#003262", accent: "#FDB515", size: "~33,000", accept: "~11%",
    carFree: true, transit: "BART Downtown Berkeley Station",
    vibe: "Vibrant Bay Area public research hub with unmatched CS/physics depth.",
    transNote: "Extensive trans health services at Tang Center and active Queer Alliance.",
    onCampusHRT: true, shipCovers: true, svg: "tower", image: "images/berkeley.jpg"
  },
  {
    id: "stanford", name: "Stanford University", state: "CA", city: "Stanford, CA",
    color: "#8C1515", accent: "#2E2D29", size: "~7,800", accept: "~4%",
    carFree: true, transit: "Campus Marguerite Shuttle + Caltrain",
    vibe: "Expansive, sunny Silicon Valley campus built around bikes and walking.",
    transNote: "Queer Student Resources center and strong SHIP gender-affirming care coverage.",
    onCampusHRT: true, shipCovers: true, svg: "tower", image: "images/stanford.jpg"
  },
  {
    id: "cmu", name: "Carnegie Mellon", state: "PA", city: "Pittsburgh, PA",
    color: "#C41230", accent: "#6D6E71", size: "~7,500", accept: "~11%",
    carFree: true, transit: "Pittsburgh PRT Buses",
    vibe: "Hands-on robotics, CS, and interdisciplinary arts in Oakland.",
    transNote: "Strong campus protections and Pittsburgh municipal nondiscrimination laws.",
    onCampusHRT: true, shipCovers: true, svg: "hall", image: "images/cmu.jpg"
  },
  {
    id: "nyu", name: "NYU", state: "NY", city: "New York, NY",
    color: "#57068C", accent: "#B8A9C9", size: "~29,000", accept: "~8%",
    carFree: true, transit: "All major NYC Subway lines",
    vibe: "City-integrated campus centered around Washington Square Park.",
    transNote: "Top-ranked LGBTQ+ campus policies and extensive NYC healthcare access.",
    onCampusHRT: true, shipCovers: true, svg: "arch", image: "images/nyu.jpg"
  },
  {
    id: "wesleyan", name: "Wesleyan University", state: "CT", city: "Middletown, CT",
    color: "#D31145", accent: "#2C2A29", size: "~3,200", accept: "~16%",
    carFree: true, transit: "Walkable Main Street + regional bus",
    vibe: "Artsy, intellectually curious, open-minded liberal arts community.",
    transNote: "All-gender housing, Resource Center, and welcoming campus culture.",
    onCampusHRT: true, shipCovers: true, svg: "hall", image: "images/wesleyan.jpg"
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
      brown: { planned: true, date: "August 2026 (Visited)" },
      mit: { planned: false, date: "Feb 2027 (Presidents' Day)" }
    },
    careNotes: {},
    notes: [
      {
        id: "n-brown",
        title: "Late-Summer Walk & Thayer Street",
        schoolId: "brown",
        date: "2026-08-22",
        body: "Loved the walkable feel between College Hill and Thayer Street. Plenty of spots to sit and read—definitely keeping it high on our list.",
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
    if (activeCareFilter === "on-campus") return c.onCampusHRT;
    if (activeCareFilter === "ship") return c.shipCovers;
    return true;
  });

  grid.innerHTML = list.map((c) => `
    <div class="trans-border-card">
      <div class="care-card-header">
        <div>
          <h3>${c.name}</h3>
          <span class="small muted">${c.city}</span>
        </div>
        <span class="mini-tag">${c.state}</span>
      </div>
      <div class="care-tags">
        ${c.onCampusHRT ? '<span class="mini-tag">On-Campus HRT</span>' : ""}
        ${c.shipCovers ? '<span class="mini-tag">SHIP Covers Care</span>' : ""}
      </div>
      <p class="small muted">${c.transNote}</p>
      <input
        type="text"
        class="notes-input"
        placeholder="Add personal insurance or clinic notes..."
        data-care-note="${c.id}"
        value="${(appState.careNotes[c.id] || "").replace(/"/g, "&quot;")}"
      />
    </div>
  `).join("");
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
    return true;
  });

  document.getElementById("college-cards-grid").innerHTML = filtered.map((c) => {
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
          <p class="small muted">${c.vibe}</p>
        </div>
      </button>
    `;
  }).join("");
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

    <p class="small"><strong>Trans inclusivity:</strong> ${c.transNote}</p>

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
  select.innerHTML = COLLEGES_DATA.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");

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
