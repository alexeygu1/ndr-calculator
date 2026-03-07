
// ============================================================
// PRE-LOADED ACCOUNT DATA — from real scraping
// ============================================================
const ACCOUNTS = [
  // --- YM Careers sites (26) with real board data ---
  {
    name: "American Association of Nurse Practitioners", abbrev: "AANP",
    aliases: ["AANP", "nurse practitioners"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 2726, backfill: 314, total: 3040 },
    pricing: { avg: 400, source: "estimated" },
    tam: null, // No Indeed TAM yet
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Association of Orthodontists", abbrev: "AAO",
    aliases: ["AAO", "orthodontists", "orthodontics"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 189, backfill: 0, total: 189 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American College of Cardiology", abbrev: "ACC",
    aliases: ["ACC", "cardiology"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 0, backfill: 88, total: 88 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt",
    note: "100% backfill — zero organic revenue. Strong pitch target."
  },
  {
    name: "American College of Physicians", abbrev: "ACP",
    aliases: ["ACP", "physicians", "internal medicine"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 299, backfill: 0, total: 299 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American College of Radiology", abbrev: "ACR",
    aliases: ["ACR", "radiology"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 0, backfill: 0, total: 0 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American College of Rheumatology", abbrev: "ACR Rheumatology",
    aliases: ["ACR Rheumatology", "rheumatology"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 0, backfill: 0, total: 0 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Sharon Porter"
  },
  {
    name: "American College of Veterinary Internal Medicine", abbrev: "ACVIM",
    aliases: ["ACVIM", "veterinary internal medicine"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 453, backfill: 185, total: 638 },
    pricing: { avg: 450, source: "jobs.acvim.org" },
    tam: {
      indeedJobs: 1069, indeedEmployers: 542,
      boardEmployers: 15, // real paid employer count
      missingEmployers: 527, missingJobs: 731,
      gapRevenue: 328950, capture50: 164475,
      topMissing: [
        { name: "BluePearl Veterinary", jobs: 24 },
        { name: "Rarebreed Veterinary Partners", jobs: 22 },
        { name: "VCA Animal Hospitals", jobs: 15 },
        { name: "PetVet Care Centers", jobs: 15 },
        { name: "MedVet Medical & Cancer Centers", jobs: 13 },
        { name: "National Veterinary Associates", jobs: 11 },
        { name: "Thrive Pet Healthcare", jobs: 9 },
        { name: "Veterinary Specialty Center", jobs: 7 },
        { name: "Pathway Vet Alliance", jobs: 6 },
        { name: "Animal Emergency & Specialty", jobs: 5 }
      ]
    },
    dataQuality: "full",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Educational Research Association", abbrev: "AERA",
    aliases: ["AERA", "educational research", "education research"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 408, backfill: 381, total: 789 },
    pricing: { avg: 300, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Health Lawyers Association", abbrev: "AHLA",
    aliases: ["AHLA", "health lawyers", "health law"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 15, backfill: 70, total: 85 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Marketing Association", abbrev: "AMA",
    aliases: ["AMA Marketing", "marketing association"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 56, backfill: 12, total: 68 },
    pricing: { avg: 350, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Nurses Association", abbrev: "ANA",
    aliases: ["ANA", "nurses", "nursing association"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 3533, backfill: 7851, total: 11384 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Physical Therapy Association", abbrev: "APTA",
    aliases: ["APTA", "physical therapy", "physiotherapy"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 1541, backfill: 0, total: 1541 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Society of Mechanical Engineers", abbrev: "ASME",
    aliases: ["ASME", "mechanical engineers", "mechanical engineering"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 745, backfill: 4658, total: 5403 },
    pricing: { avg: 350, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Society of Nephrology", abbrev: "ASN",
    aliases: ["ASN", "nephrology", "kidney"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 451, backfill: 72, total: 523 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "Association for Computing Machinery", abbrev: "ACM",
    aliases: ["ACM", "computing", "computer science"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 0, backfill: 360, total: 360 },
    pricing: { avg: 350, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt",
    note: "100% backfill — zero organic revenue. Strong pitch target."
  },
  {
    name: "Association for Talent Development", abbrev: "ATD",
    aliases: ["ATD", "talent development", "training development", "ASTD"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 10, backfill: 142, total: 152 },
    pricing: { avg: 300, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt",
    note: "93% backfill — nearly zero organic revenue."
  },
  {
    name: "Association of periOperative Registered Nurses", abbrev: "AORN",
    aliases: ["AORN", "perioperative", "operating room nurses", "OR nurses"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 214, backfill: 475, total: 689 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "College of American Pathologists", abbrev: "CAP",
    aliases: ["CAP", "pathologists", "pathology"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 154, backfill: 0, total: 154 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "Council for Advancement and Support of Education", abbrev: "CASE",
    aliases: ["CASE", "advancement", "education fundraising"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 182, backfill: 6, total: 188 },
    pricing: { avg: 300, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "HIMSS", abbrev: "HIMSS",
    aliases: ["HIMSS", "health information", "health IT", "healthcare IT"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 37, backfill: 82, total: 119 },
    pricing: { avg: 350, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "International Association of Chiefs of Police", abbrev: "IACP",
    aliases: ["IACP", "chiefs of police", "law enforcement", "police"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 630, backfill: 23, total: 653 },
    pricing: { avg: 350, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "Society of Breast Imaging", abbrev: "SBI",
    aliases: ["SBI", "breast imaging", "mammography"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 561, backfill: 65, total: 626 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "Society of Surgical Oncology", abbrev: "SSO",
    aliases: ["SSO", "surgical oncology"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 182, backfill: 196, total: 378 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Sharon Porter"
  },
  {
    name: "Washington State Bar Association", abbrev: "WSBA",
    aliases: ["WSBA", "washington bar", "washington state bar"],
    vendor: "YM Careers", vendorClass: "ym",
    board: { organic: 146, backfill: 30, total: 176 },
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },

  // --- Accounts with full TAM data ---
  {
    name: "The American Institute of Architects", abbrev: "AIA",
    aliases: ["AIA", "architects", "architecture"],
    vendor: "Naylor / Boxwood", vendorClass: "naylor",
    board: { organic: 109, backfill: 0, total: 109 },
    pricing: { avg: 350, member: 305, nonmember: 480, source: "careercenter.aia.org/rates.cfm" },
    tam: {
      indeedJobs: 717, indeedEmployers: 522,
      boardEmployers: 81, // adjusted from 55 matched
      missingEmployers: 467, missingJobs: 620,
      gapRevenue: 217000, capture50: 108500,
      topMissing: [
        { name: "HDR", jobs: 12 },
        { name: "Dewberry", jobs: 11 },
        { name: "Gensler", jobs: 10 },
        { name: "Stantec", jobs: 8 },
        { name: "Omada Rail Systems", jobs: 7 },
        { name: "10design", jobs: 6 },
        { name: "Colliers Engineering", jobs: 4 },
        { name: "WSP", jobs: 4 },
        { name: "Parsons", jobs: 4 },
        { name: "Populous", jobs: 4 }
      ]
    },
    dataQuality: "full",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Society of Health-System Pharmacists", abbrev: "ASHP",
    aliases: ["ASHP", "health-system pharmacists", "hospital pharmacists", "pharmacy"],
    vendor: "Naylor / Boxwood", vendorClass: "naylor",
    board: { organic: 911, backfill: 0, total: 911 },
    pricing: { avg: 470, p30: 470, p60: 610, p90: 745, source: "careers.ashp.org/employers/" },
    tam: {
      indeedJobs: 699, indeedEmployers: 481,
      boardEmployers: 64,
      missingEmployers: 466, missingJobs: 679,
      gapRevenue: 3829560, capture50: 1914780,
      topMissing: [
        { name: "Walgreens", jobs: 34 },
        { name: "Optum", jobs: 12 },
        { name: "CVS Health", jobs: 9 },
        { name: "Trinity Health", jobs: 7 },
        { name: "Mission Hospital", jobs: 6 },
        { name: "SpartanNash", jobs: 5 },
        { name: "Meijer", jobs: 5 },
        { name: "Hy-Vee", jobs: 5 },
        { name: "PharMerica", jobs: 4 },
        { name: "Providence", jobs: 4 }
      ]
    },
    dataQuality: "full",
    owner: "Brandon Schmidt",
    note: "Board organic count may be inflated — includes likely feed jobs (Kroger 263 listings). Actual organic likely ~200-300."
  },

  // --- Madgex accounts (board data from fingerprinting only) ---
  {
    name: "Medical Group Management Association", abbrev: "MGMA",
    aliases: ["MGMA", "medical group management", "group practice", "physician practice management"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null, // No scrape data
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Danielle Mahoney"
  },
  {
    name: "American Dental Association", abbrev: "ADA",
    aliases: ["ADA", "dental", "dentists", "dentistry"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Institute of Physics", abbrev: "AIP",
    aliases: ["AIP", "physics"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Society of Clinical Oncology", abbrev: "ASCO",
    aliases: ["ASCO", "clinical oncology", "oncology"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null,
    pricing: { avg: 450, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Geophysical Union", abbrev: "AGU",
    aliases: ["AGU", "geophysical", "earth science", "geoscience"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Optometric Association", abbrev: "AOA",
    aliases: ["AOA", "optometric", "optometry", "eye care"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Sharon Porter"
  },
  {
    name: "Society for Neuroscience", abbrev: "SFN",
    aliases: ["SFN", "neuroscience", "brain science"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Society of Civil Engineers", abbrev: "ASCE",
    aliases: ["ASCE", "civil engineers", "civil engineering"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American College of Emergency Physicians", abbrev: "ACEP",
    aliases: ["ACEP", "emergency physicians", "emergency medicine", "ER doctors"],
    vendor: "Madgex", vendorClass: "madgex",
    board: null,
    pricing: { avg: 450, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Sharon Porter"
  },

  // --- Naylor accounts ---
  {
    name: "American Association of Airport Executives", abbrev: "AAAE",
    aliases: ["AAAE", "airport executives", "airports", "aviation"],
    vendor: "Naylor / Boxwood", vendorClass: "naylor",
    board: { organic: 77, backfill: 0, total: 77 },
    pricing: { avg: 350, source: "estimated" },
    tam: null,
    dataQuality: "board",
    owner: "Brandon Schmidt"
  },
  {
    name: "National Medical Association", abbrev: "NMA",
    aliases: ["NMA", "national medical"],
    vendor: "Naylor / Boxwood", vendorClass: "naylor",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Sharon Porter"
  },
  {
    name: "Institute of Transportation Engineers", abbrev: "ITE",
    aliases: ["ITE", "transportation engineers", "traffic engineering"],
    vendor: "Naylor / Boxwood", vendorClass: "naylor",
    board: null,
    pricing: { avg: 350, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },

  // --- healthecareers ---
  {
    name: "The Endocrine Society", abbrev: "TES",
    aliases: ["TES", "Endocrine Society", "endocrinology", "EndoCareers"],
    vendor: "healthecareers", vendorClass: "healthecareers",
    board: null,
    pricing: { avg: 450, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Sharon Porter"
  },
  {
    name: "American College of Obstetricians and Gynecologists", abbrev: "ACOG",
    aliases: ["ACOG", "OB/GYN", "obstetrics", "gynecology", "obstetricians"],
    vendor: "healthecareers", vendorClass: "healthecareers",
    board: null,
    pricing: { avg: 450, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Sharon Porter"
  },

  // --- MedGeo ---
  {
    name: "American Academy of Orthopaedic Surgeons", abbrev: "AAOS",
    aliases: ["AAOS", "orthopaedic", "orthopedic", "orthopedics"],
    vendor: "MedGeo Ventures", vendorClass: "medgeo",
    board: null,
    pricing: { avg: 500, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Academy of Physical Medicine and Rehabilitation", abbrev: "AAPMR",
    aliases: ["AAPMR", "physiatry", "physical medicine", "rehabilitation", "PM&R"],
    vendor: "MedGeo Ventures", vendorClass: "medgeo",
    board: null,
    pricing: { avg: 450, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },

  // --- Custom / Other ---
  {
    name: "American Mathematical Society", abbrev: "AMS",
    aliases: ["AMS", "mathematics", "math", "MathJobs"],
    vendor: "Custom (MathJobs.org)", vendorClass: "custom",
    board: null,
    pricing: { avg: 300, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "Florida Bar Association", abbrev: "Florida Bar",
    aliases: ["Florida Bar", "FL Bar"],
    vendor: "None", vendorClass: "none",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "Association of American Medical Colleges", abbrev: "AAMC",
    aliases: ["AAMC", "medical colleges", "medical schools"],
    vendor: "Custom platform", vendorClass: "custom",
    board: null,
    pricing: { avg: 500, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Academy of Physician Associates", abbrev: "AAPA",
    aliases: ["AAPA", "physician associates", "physician assistants", "PA"],
    vendor: "MedGeo Ventures", vendorClass: "medgeo",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Psychiatric Association", abbrev: "APA",
    aliases: ["APA", "psychiatry", "psychiatric", "psychiatrists"],
    vendor: "Unknown", vendorClass: "custom",
    board: null,
    pricing: { avg: 450, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "American Pharmacists Association", abbrev: "APhA",
    aliases: ["APhA", "pharmacists"],
    vendor: "Migrated (healthshifts.ai)", vendorClass: "custom",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt",
    note: "Recently migrated away from YM Careers to healthshifts.ai"
  },
  {
    name: "American Veterinary Medical Association", abbrev: "AVMA",
    aliases: ["AVMA", "veterinary", "veterinarian", "vet"],
    vendor: "YM Careers", vendorClass: "ym",
    board: null, // DNS failed during scrape
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Brandon Schmidt"
  },
  {
    name: "Veterinary Emergency and Critical Care Society", abbrev: "VECCS",
    aliases: ["VECCS", "veterinary emergency", "vet emergency", "critical care vet"],
    vendor: "YM Careers", vendorClass: "ym",
    board: null,
    pricing: { avg: 400, source: "estimated" },
    tam: null,
    dataQuality: "vendor-only",
    owner: "Sharon Porter"
  }
];

// ============================================================
// FUZZY SEARCH
// ============================================================
function normalize(s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ''); }

function searchAccounts(query) {
  if (!query || query.length < 2) return [];
  const q = normalize(query);
  const qLower = query.toLowerCase().trim();

  return ACCOUNTS.map(acct => {
    let score = 0;
    const nName = normalize(acct.name);
    const nAbbrev = normalize(acct.abbrev);

    // Exact abbreviation match (highest)
    if (nAbbrev === q) score = 100;
    // Abbreviation starts with query
    else if (nAbbrev.startsWith(q)) score = 90;
    // Abbreviation contains query
    else if (nAbbrev.includes(q)) score = 80;
    // Full name starts with query
    else if (nName.startsWith(q)) score = 70;
    // Full name contains query
    else if (nName.includes(q)) score = 60;
    // Check aliases
    else {
      for (const alias of acct.aliases) {
        const nAlias = normalize(alias);
        if (nAlias === q) { score = 95; break; }
        if (nAlias.startsWith(q)) { score = 85; break; }
        if (nAlias.includes(q)) { score = 65; break; }
      }
    }

    // Bonus: word boundary match
    const words = acct.name.toLowerCase().split(/\s+/);
    if (words.some(w => w.startsWith(qLower))) score = Math.max(score, 55);

    return { acct, score };
  })
  .filter(r => r.score > 0)
  .sort((a, b) => b.score - a.score)
  .slice(0, 8)
  .map(r => r.acct);
}

// ============================================================
// UI
// ============================================================
let selectedAccount = null;
let activeIdx = -1;

const searchInput = document.getElementById('searchInput');
const acDropdown = document.getElementById('acDropdown');

searchInput.addEventListener('input', () => {
  const results = searchAccounts(searchInput.value);
  activeIdx = -1;
  if (results.length === 0) {
    acDropdown.classList.remove('show');
    return;
  }
  acDropdown.innerHTML = results.map((a, i) => `
    <div class="ac-item" data-idx="${i}" onclick="selectAccount(${ACCOUNTS.indexOf(a)})">
      <div><span class="ac-name">${a.name}</span><span class="ac-abbrev">(${a.abbrev})</span></div>
      <div class="ac-meta">${a.vendor} · ${a.dataQuality === 'full' ? '📊 Full market data' : a.dataQuality === 'board' ? '📋 Board data available' : '🏢 Vendor identified'}</div>
    </div>
  `).join('');
  acDropdown.classList.add('show');
});

searchInput.addEventListener('keydown', (e) => {
  const items = acDropdown.querySelectorAll('.ac-item');
  if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = Math.min(activeIdx + 1, items.length - 1); updateActive(items); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = Math.max(activeIdx - 1, 0); updateActive(items); }
  else if (e.key === 'Enter' && activeIdx >= 0 && items[activeIdx]) { items[activeIdx].click(); }
  else if (e.key === 'Escape') { acDropdown.classList.remove('show'); }
});

function updateActive(items) {
  items.forEach((el, i) => el.classList.toggle('active', i === activeIdx));
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) acDropdown.classList.remove('show');
});

function fmt(n) { return '$' + Math.round(n).toLocaleString('en-US'); }

function selectAccount(idx) {
  selectedAccount = ACCOUNTS[idx];
  acDropdown.classList.remove('show');
  searchInput.value = selectedAccount.name;
  showTeaser(selectedAccount);
}

function showTeaser(acct) {
  document.getElementById('step1').classList.add('hidden');
  document.getElementById('step2').classList.remove('hidden');
  document.getElementById('step3').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  document.getElementById('resultOrgName').textContent = acct.name;

  // Data quality indicator
  const dq = document.getElementById('dataQuality');
  if (acct.dataQuality === 'full') {
    dq.innerHTML = '<div class="data-quality">✅ <strong>Real data</strong> — employer counts and revenue based on actual job market analysis for your specialty.</div>';
  } else if (acct.dataQuality === 'board') {
    dq.innerHTML = '<div class="data-quality">✅ <strong>Board data verified</strong> — we\'ve analyzed your current career center listings. Market TAM analysis available on request.</div>';
  } else {
    dq.innerHTML = '<div class="data-quality estimate">📊 <strong>Estimated</strong> — based on similar associations in your sector. Request a full analysis for exact numbers.</div>';
  }

  if (acct.tam) {
    // Full TAM data available
    document.getElementById('heroGapEmployers').textContent = acct.tam.missingEmployers.toLocaleString();
    document.getElementById('heroSub').textContent = `out of ${acct.tam.indeedEmployers.toLocaleString()} total employers actively hiring in your space`;
    document.getElementById('statTotalEmployers').textContent = acct.tam.indeedEmployers.toLocaleString();
    document.getElementById('statOnBoard').textContent = acct.tam.boardEmployers.toLocaleString();
    document.getElementById('statMissing').textContent = acct.tam.missingEmployers.toLocaleString();
    document.getElementById('heroGapRevenue').textContent = fmt(acct.tam.gapRevenue);

    const totalEmp = acct.tam.indeedEmployers;
    const gapPct = Math.round((acct.tam.missingEmployers / totalEmp) * 100);
    document.getElementById('gapBar').style.width = gapPct + '%';
    document.getElementById('gapBar').textContent = gapPct + '% untapped';
  } else if (acct.board) {
    // Board-only data — estimate from organic count
    const estEmployers = Math.round(acct.board.organic * 0.6); // rough employer count from job count
    const estMarket = Math.round(estEmployers * 3.5); // typical market is 3-4x board
    const estMissing = estMarket - estEmployers;
    const estGapRev = estMissing * acct.pricing.avg * 1.5; // avg 1.5 postings/employer

    document.getElementById('heroGapEmployers').textContent = estMissing > 0 ? estMissing.toLocaleString() : '—';
    document.getElementById('heroSub').textContent = estMissing > 0
      ? `estimated employers hiring in your space not on your career center`
      : 'Request a full market analysis to see your employer gap';
    document.getElementById('statTotalEmployers').textContent = estMarket > 0 ? estMarket.toLocaleString() : '—';
    document.getElementById('statOnBoard').textContent = estEmployers > 0 ? estEmployers.toLocaleString() : '—';
    document.getElementById('statMissing').textContent = estMissing > 0 ? estMissing.toLocaleString() : '—';
    document.getElementById('heroGapRevenue').textContent = estGapRev > 0 ? fmt(estGapRev) : '—';

    if (estMarket > 0) {
      const gapPct = Math.round((estMissing / estMarket) * 100);
      document.getElementById('gapBar').style.width = gapPct + '%';
      document.getElementById('gapBar').textContent = gapPct + '% untapped';
    }
  } else {
    // Vendor-only — minimal data
    document.getElementById('heroGapEmployers').textContent = '—';
    document.getElementById('heroSub').textContent = 'Request a full market analysis to discover employers in your space';
    document.getElementById('statTotalEmployers').textContent = '—';
    document.getElementById('statOnBoard').textContent = '—';
    document.getElementById('statMissing').textContent = '—';
    document.getElementById('heroGapRevenue').textContent = '—';
    document.getElementById('gapBar').style.width = '0%';
  }

  // Fire tracking
  if (typeof fbq !== 'undefined') fbq('track', 'ViewContent', { content_name: 'NDR Calculator Top50', content_category: acct.abbrev });
  if (typeof gtag !== 'undefined') gtag('event', 'calculator_result', { event_category: 'NDR Top50', event_label: acct.abbrev });
  if (typeof lintrk !== 'undefined') lintrk('track', { conversion_id: 6837145 });

  // Initialize HubSpot form after showing results
  setTimeout(initHubSpotForm, 300);
}

// HubSpot form initialization — called after account is selected
function initHubSpotForm() {
  const container = document.getElementById('hubspotFormContainer');
  if (!container || container.dataset.loaded === 'true') return;
  container.dataset.loaded = 'true';

  // Pass association context as hidden fields
  const acct = selectedAccount;

  hbspt.forms.create({
    region: "na1",
    portalId: "20956496",
    formId: "e3e05fec-5d4b-49c5-a0cd-4d14a4baafe1",
    target: "#hubspotFormContainer",
    css: "",
    cssClass: "hs-gate-form",
    submitButtonClass: "btn-green full",
    onFormReady: function($form) {
      // Pre-fill hidden fields with association context
      if (acct) {
        const hiddenFields = {
          'association_name': acct.name,
          'association_abbrev': acct.abbrev,
          'current_vendor': acct.vendor,
          'data_quality': acct.dataQuality,
          'account_owner': acct.owner
        };
        Object.entries(hiddenFields).forEach(([field, value]) => {
          const input = $form.find(`input[name="${field}"]`);
          if (input.length) input.val(value).change();
        });
      }
    },
    onFormSubmit: function($form) {
      // Tracking events
      if (typeof fbq !== 'undefined') fbq('track', 'Lead', { content_name: 'NDR Top50 Lead', content_category: acct ? acct.abbrev : 'unknown' });
      if (typeof gtag !== 'undefined') gtag('event', 'generate_lead', { event_category: 'NDR Top50', event_label: acct ? acct.abbrev : 'unknown' });
      if (typeof lintrk !== 'undefined') lintrk('track', { conversion_id: 6837145 });
    },
    onFormSubmitted: function(form, data) {
      // Extract email from submission
      const emailField = data.submissionValues.email || '';
      console.log('HubSpot lead captured:', data.submissionValues);
      showFullResults(emailField);
    }
  });
}

// Fallback submitLead for non-HubSpot (testing/local)
function submitLead() {
  // This is only used if HubSpot form fails to load
  const email = prompt('Enter your work email to see full results:');
  if (email && email.includes('@')) {
    showFullResults(email);
  }
}

function showFullResults(email) {
  const acct = selectedAccount;
  document.getElementById('step2').classList.add('hidden');
  document.getElementById('step3').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  document.getElementById('fullOrgName').textContent = acct.name;
  document.getElementById('sentEmail').textContent = email;

  if (acct.tam) {
    const t = acct.tam;
    document.getElementById('fullTotalEmp').textContent = t.indeedEmployers.toLocaleString();
    document.getElementById('fullOnBoard').textContent = t.boardEmployers.toLocaleString();
    document.getElementById('fullMissing').textContent = t.missingEmployers.toLocaleString();
    document.getElementById('fullGapRev').textContent = fmt(t.gapRevenue);

    const gapPct = Math.round((t.missingEmployers / t.indeedEmployers) * 100);
    document.getElementById('fullBar').style.width = gapPct + '%';
    document.getElementById('fullBar').textContent = gapPct + '% opportunity';

    // Top missing employers
    const empList = document.getElementById('empList');
    empList.innerHTML = t.topMissing.map(e => `
      <div class="emp-item"><span class="emp-name">${e.name}</span><span class="emp-jobs">${e.jobs} jobs</span></div>
    `).join('');
    document.getElementById('empMore').textContent = `+ ${t.missingEmployers - t.topMissing.length} more employers actively hiring in your space`;
    document.getElementById('empSection').classList.remove('hidden');

    // Revenue breakdown
    const avgPostingsPerEmp = (t.missingJobs / t.missingEmployers).toFixed(1);
    const baseRev = t.missingJobs * acct.pricing.avg;
    const premRev = baseRev * 0.30;
    const otherRev = baseRev * 0.15;
    const totalRev = (baseRev + premRev + otherRev) * 0.5;

    document.getElementById('bkMissingJobs').textContent = `${t.missingJobs.toLocaleString()} job postings`;
    document.getElementById('bkPrice').textContent = fmt(acct.pricing.avg);
    document.getElementById('bkBase').textContent = fmt(baseRev);
    document.getElementById('bkPremium').textContent = fmt(premRev);
    document.getElementById('bkOther').textContent = fmt(otherRev);
    document.getElementById('bkTotal').textContent = fmt(totalRev);
  } else if (acct.board) {
    const estEmployers = Math.round(acct.board.organic * 0.6);
    const estMarket = Math.round(estEmployers * 3.5);
    const estMissing = estMarket - estEmployers;
    const estMissingJobs = Math.round(estMissing * 1.5);
    const baseRev = estMissingJobs * acct.pricing.avg;
    const premRev = baseRev * 0.30;
    const otherRev = baseRev * 0.15;
    const totalRev = (baseRev + premRev + otherRev) * 0.5;

    document.getElementById('fullTotalEmp').textContent = estMarket.toLocaleString();
    document.getElementById('fullOnBoard').textContent = estEmployers.toLocaleString();
    document.getElementById('fullMissing').textContent = estMissing.toLocaleString();
    document.getElementById('fullGapRev').textContent = fmt(baseRev);

    const gapPct = estMarket > 0 ? Math.round((estMissing / estMarket) * 100) : 0;
    document.getElementById('fullBar').style.width = gapPct + '%';
    document.getElementById('fullBar').textContent = gapPct + '% opportunity';

    document.getElementById('empSection').classList.add('hidden');

    document.getElementById('bkMissingJobs').textContent = `~${estMissingJobs.toLocaleString()} estimated postings`;
    document.getElementById('bkPrice').textContent = fmt(acct.pricing.avg);
    document.getElementById('bkBase').textContent = fmt(baseRev);
    document.getElementById('bkPremium').textContent = fmt(premRev);
    document.getElementById('bkOther').textContent = fmt(otherRev);
    document.getElementById('bkTotal').textContent = fmt(totalRev);
  } else {
    document.getElementById('fullTotalEmp').textContent = '—';
    document.getElementById('fullOnBoard').textContent = '—';
    document.getElementById('fullMissing').textContent = '—';
    document.getElementById('fullGapRev').textContent = 'Analysis pending';
    document.getElementById('fullBar').style.width = '0%';
    document.getElementById('empSection').classList.add('hidden');
    document.getElementById('bkMissingJobs').textContent = '—';
    document.getElementById('bkPrice').textContent = '—';
    document.getElementById('bkBase').textContent = '—';
    document.getElementById('bkPremium').textContent = '—';
    document.getElementById('bkOther').textContent = '—';
    document.getElementById('bkTotal').textContent = 'Request full analysis';
  }
}

function resetSearch() {
  selectedAccount = null;
  searchInput.value = '';
  document.getElementById('step1').classList.remove('hidden');
  document.getElementById('step2').classList.add('hidden');
  document.getElementById('step3').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  searchInput.focus();
}
