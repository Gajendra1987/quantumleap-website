export const DEMO_URL = 'https://gajendra1987.github.io/quantumleap-erp-demo/'

export const formatINR = (num) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(Number(num || 0)))

export const formatCompactINR = (num) => {
  const n = Number(num || 0)
  if (Math.abs(n) >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`
  if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(2)} L`
  return formatINR(n)
}

export const BRAND_PRESETS = [
  { id: 'indigo', label: 'Trust Indigo', schoolName: 'Vidya Education Trust', crest: 'QL', primary: '#3730A3' },
  { id: 'emerald', label: 'Royal Emerald', schoolName: 'Emerald Valley Academy', crest: 'EV', primary: '#047857' },
  { id: 'maroon', label: 'Heritage Maroon', schoolName: 'Heritage Public School', crest: 'HP', primary: '#881337' },
  { id: 'navy', label: 'Oxford Navy', schoolName: 'National Scholars High', crest: 'NS', primary: '#1E3A8A' },
]

function hexToRgb(hex) {
  const clean = (hex || '#3730A3').replace('#', '')
  const num = parseInt(clean, 16)
  if (Number.isNaN(num)) return { r: 55, g: 48, b: 163 }
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 }
}

function mixHex(hex, targetRgb, weight) {
  const c = hexToRgb(hex)
  const r = Math.round(c.r + (targetRgb.r - c.r) * weight)
  const g = Math.round(c.g + (targetRgb.g - c.g) * weight)
  const b = Math.round(c.b + (targetRgb.b - c.b) * weight)
  return `#${[r, g, b].map((x) => Math.max(0, Math.min(255, x)).toString(16).padStart(2, '0')).join('')}`
}

export function applySiteTheme(primary = '#3730A3') {
  if (typeof document === 'undefined') return
  const white = { r: 255, g: 255, b: 255 }
  const dark = { r: 15, g: 23, b: 42 }
  const root = document.documentElement.style
  const ramp = {
    50: mixHex(primary, white, 0.92),
    100: mixHex(primary, white, 0.83),
    200: mixHex(primary, white, 0.68),
    300: mixHex(primary, white, 0.48),
    400: mixHex(primary, white, 0.26),
    500: mixHex(primary, white, 0.1),
    600: primary,
    700: primary,
    800: mixHex(primary, dark, 0.2),
    900: mixHex(primary, dark, 0.38),
    950: mixHex(primary, dark, 0.56),
  }
  Object.entries(ramp).forEach(([k, v]) => root.setProperty(`--color-indigo-${k}`, v))
  root.setProperty('--color-brand', primary)
  root.setProperty('--color-brand-hover', ramp[800])
  root.setProperty('--color-brand-soft', ramp[50])
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', primary)
}

export const PRICING_TIERS = [
  {
    id: 'core',
    name: 'Core',
    badge: 'Single Branch',
    priceAnnual: 200,
    pricePrepay: 180,
    minFloor: 120000,
    idealFor: '500–1,000 student single-campus schools replacing Excel or basic apps.',
    cta: 'Start Core Pilot',
    highlight: false,
    features: [
      'Fee Engine + 1-Tap UPI & Branded Receipts',
      '10-Second Offline-Ready Attendance',
      'Parent & Teacher Super-Apps (Zero Ads)',
      'Digital Diary, Homework & Circulars',
      'Basic Report Cards & Exam Grid',
      'Free FCM Push-First Parent Notifications',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    badge: 'Most Popular · Best ROI',
    priceAnnual: 320,
    pricePrepay: 288,
    minFloor: 160000,
    idealFor: '800–2,500 student aspirational CBSE/ICSE/IB schools wanting zero leakage.',
    cta: 'Book 48-Hr Growth Pilot',
    highlight: true,
    features: [
      'Everything in Core, plus:',
      'Admissions CRM & WhatsApp Brochure Drips',
      '48-Hour AI CSV Migration Studio (Entab/Fedena)',
      'Balanced Double-Entry Tally Prime XML Sync',
      'GST Split (SAC 999293/94 vs. 18% Taxable Store)',
      'CBSE / ICSE / IB NEP 2020 HPC Marksheets',
      '3-Horizon Student & Teacher KPI Coaching Hub',
      'Statutory Payroll (EPF/ESI/PT/TDS) & UDISE+',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'Multi-Branch Trusts',
    priceAnnual: 450,
    pricePrepay: 360,
    minFloor: 450000,
    idealFor: 'School chains, trusts & IB groups (2,000–15,000+ students) needing control.',
    cta: 'Request Trust Proposal',
    highlight: false,
    features: [
      'Everything in Growth, plus:',
      'Multi-Branch P&L, Benchmarking & Cash-Flow AI',
      'Dedicated White-Label Domain & App Store Builds',
      'SAML/SSO, Granular RBAC & Silo DB Option',
      'AI Conflict-Free Timetable & Early-Warning AI',
      'Embedded Parent Fee-EMI Financing API',
      'Dedicated India CSM & 99.95% SLA Guarantee',
    ],
  },
]

export const ADDONS_TABLE = [
  { item: 'Implementation & Data Migration', model: 'One-time', cost: '₹25,000 (₹0 waived on 2-yr prepay)', note: 'Includes Entab/Fedena/Excel cleanup + CA shadow run' },
  { item: 'Push → WhatsApp Messaging', model: 'Usage-based', cost: '₹0.00 Push · ~₹0.12–0.18 / WA utility', note: 'Free app push fires first; WA only as fallback (cuts SMS bill 65%+)' },
  { item: 'Payment Gateway (UPI / Cards)', model: 'Pass-through', cost: '0% UPI* · Standard MDR on cards/EMI', note: 'Auto split-settlement into Trust vs. Society bank accounts' },
  { item: 'AIS-140 GPS Bus Hardware', model: 'Optional', cost: 'Bring your own or partner kit', note: 'Zero lock-in; live route bar & geofence alerts included' },
  { item: 'Standalone Admissions CRM Wedge', model: 'Flat Annual', cost: '₹19,999 / year', note: 'Run Oct–Mar without touching your legacy ERP; upgrade in April' },
]

export const ROLE_TABS = [
  {
    id: 'trustee',
    label: 'Trustee',
    role: 'Managing Trustee / Chairman',
    headline: 'Total cash-flow clarity across every branch — on one screen and in a 7 PM WhatsApp digest.',
    roiHook: '1.8–3.2% fee leakage recovered via exception guardrails',
    bullets: [
      { text: 'Campus-scoped Fee Default Aging buckets (0–30 / 31–60 / 61–90 / 90+)', tag: 'Differentiator' },
      { text: 'Isolates RTE Sec. 12(1)(c) state claims from parent bad-debt aging', tag: 'India-First' },
      { text: 'Immutable Waiver Approval Radar — zero silent discounts at the counter', tag: 'Control' },
      { text: '90-Day Cash-Flow Forecast & Staff Cost / Fee Ratio benchmarking', tag: 'Enterprise' },
    ],
    previewTitle: 'Trustee Command Center · All 3 Campuses',
    previewStats: [
      { k: 'Collected YTD', v: '₹14.82 Cr', tone: 'text-emerald-700' },
      { k: 'Pending Parent', v: '₹1.12 Cr', tone: 'text-amber-700' },
      { k: 'Staff / Fee %', v: '59.6%', tone: 'text-indigo-700' },
    ],
    previewRows: [
      ['Pune Main (CBSE)', '94% Collected', 'Healthy'],
      ['Jaipur North (ICSE)', '90% Collected', 'Watch'],
      ['Indore City (CBSE)', '88% Collected', 'Action'],
    ],
  },
  {
    id: 'accountant',
    label: 'Accountant',
    role: 'Head Accountant / Fee Clerk',
    headline: 'Keyboard-first Tally-speed billing with zero-variance double-entry XML export.',
    roiHook: '12+ clerk hours saved every week · ₹0.00 audit mismatch',
    bullets: [
      { text: 'F8 Fee Counter & F9 Daybook shortcuts — collect in under 10 seconds', tag: 'Zero-Training' },
      { text: 'Auto GST split: Exempt education (SAC 999293/94) vs. 18% taxable store', tag: 'India-First' },
      { text: 'Tuition-first partial allocation + sequential Journal reversal vouchers', tag: 'CA-Safe' },
      { text: '1-Click Balanced Tally Prime XML + A4 / 80mm thermal PDF receipts', tag: 'Differentiator' },
    ],
    previewTitle: 'Fee Counter (F8) & Balanced Tally XML',
    previewStats: [
      { k: 'Daybook Valid', v: '₹43,700', tone: 'text-slate-900' },
      { k: 'Tally Variance', v: '₹0.00 ✓', tone: 'text-emerald-700' },
      { k: 'Receipt Speed', v: '8 sec', tone: 'text-indigo-700' },
    ],
    previewRows: [
      ['Tuition Fee (999293)', 'Trust A/C · Exempt', '₹37,000'],
      ['Bus Transport (999294)', 'Society A/C · Exempt', '₹6,700'],
      ['Uniform & Books', 'Store Co. · 18% GST', '₹2,950'],
    ],
  },
  {
    id: 'principal',
    label: 'Principal',
    role: 'Principal / Academic Director',
    headline: 'Replace morning chaos with one calm Campus Pulse and instant NEP-ready marksheets.',
    roiHook: 'Zero uncovered periods · Bulk report cards ready overnight',
    bullets: [
      { text: 'Needs-Your-Decision queue: waivers, leaves & uncovered substitutions', tag: 'Table Stakes' },
      { text: 'Live CBSE / ICSE / IB Marksheet Register with Publish-to-Parent lock', tag: 'Differentiator' },
      { text: '3-Horizon School KPI Hub tracking student & faculty value-add growth', tag: 'Differentiator' },
      { text: 'Inline UDISE+ APAAR & PEN completeness queue with 1-click export', tag: 'India-First' },
    ],
    previewTitle: 'Principal Campus Pulse & Marksheets',
    previewStats: [
      { k: 'Cohort Avg', v: '86.2%', tone: 'text-indigo-700' },
      { k: 'Open Subs', v: '0 Pending', tone: 'text-emerald-700' },
      { k: 'UDISE+ Ready', v: '100%', tone: 'text-emerald-700' },
    ],
    previewRows: [
      ['CBSE Half-Yearly', 'Published → Parent App', 'Live ✓'],
      ['IB MYP Transcript', 'Levels 1–7 Criteria', 'Ready'],
      ['Overdue CRM SLAs', '1 Escalated', 'Action'],
    ],
  },
  {
    id: 'teacher',
    label: 'Teacher + KPIs',
    role: 'Class & Subject Teachers',
    headline: '10-second offline attendance, Quiet Hours protection, and private self-coaching KPIs.',
    roiHook: 'Eliminates 45 mins/day of register admin & after-hours WhatsApp pings',
    bullets: [
      { text: 'Offline-first attendance syncs automatically & alerts parents in <60s', tag: 'Differentiator' },
      { text: 'Private My KPIs cockpit: Trend vs. Target + NEP 50-hr PD tracker', tag: 'Unique' },
      { text: 'My Classes KPIs covers every student across all taught sections', tag: 'Differentiator' },
      { text: 'Weekly Period Timetable with live amber substitution overlays', tag: 'Zero-Training' },
    ],
    previewTitle: 'Teacher Self-KPI & My Classes View',
    previewStats: [
      { k: 'Value-Add', v: '+5.4 pts', tone: 'text-emerald-700' },
      { k: 'NEP PD Hrs', v: '48 / 50', tone: 'text-indigo-700' },
      { k: 'Att. On-Time', v: '100%', tone: 'text-emerald-700' },
    ],
    previewRows: [
      ['Grade 7A (Class Teacher)', '6 Students · Avg 85.0%', '1 Support'],
      ['Grade 3B (Mathematics)', '2 Students · Avg 89.6%', '1 Support'],
      ['Quiet Hours Active', '6 PM – 8 AM Protected', 'ON'],
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    role: 'Admissions Counsellor',
    headline: 'Capture every enquiry from WhatsApp, web & walk-ins — before competitors call back.',
    roiHook: '+18–25% higher enquiry-to-seat conversion via 30-sec WA drips',
    bullets: [
      { text: 'Instant sibling detection by parent mobile number (+auto concession tag)', tag: 'Differentiator' },
      { text: 'Automated WhatsApp brochure drip & campus tour scheduling', tag: 'Growth' },
      { text: 'Paperless KYC checklist (Birth Cert, TC, Marksheet) with re-upload link', tag: 'Table Stakes' },
      { text: '1-Click Enrol promotes student straight into the live Fee Ledger', tag: 'Zero-Reentry' },
    ],
    previewTitle: 'Admissions & Growth CRM Funnel',
    previewStats: [
      { k: 'SLA Response', v: '< 30 sec', tone: 'text-emerald-700' },
      { k: 'Conversion', v: '36.4%', tone: 'text-indigo-700' },
      { k: 'Wedge Plan', v: '₹19,999/yr', tone: 'text-amber-700' },
    ],
    previewRows: [
      ['Riya Deshmukh · Gr 2', 'Walk-In QR · Sibling Match', 'New'],
      ['Advait Joshi · Gr 1', 'WA Drip Sent', 'Tour'],
      ['Meera Nair · Gr 5', 'KYC Verified', 'Offered'],
    ],
  },
  {
    id: 'parent',
    label: 'Parent App',
    role: 'Parents & Students',
    headline: 'One consumer-grade login for all siblings — UPI fees, live bus bar & report cards.',
    roiHook: '38% faster fee collection · Zero angry parent support calls',
    bullets: [
      { text: '1-Tap UPI checkout for combined or individual sibling dues (optional EMI)', tag: 'Differentiator' },
      { text: 'Live GPS bus route progress bar with geofence arrival alerts', tag: 'Peace of Mind' },
      { text: 'Instant access to published CBSE / ICSE / IB HPC marksheets & receipts', tag: 'Live Sync' },
      { text: 'DPDP Act 2023 consent toggles — strictly zero ads or child profiling', tag: 'Trust' },
    ],
    previewTitle: 'Parent Super-App (White-Labelled)',
    previewStats: [
      { k: 'UPI Checkout', v: '15 sec', tone: 'text-emerald-700' },
      { k: 'Bus R-04 ETA', v: '~4 min', tone: 'text-indigo-700' },
      { k: 'Ads / Tracking', v: 'Zero', tone: 'text-emerald-700' },
    ],
    previewRows: [
      ['CBSE · Half-Yearly', 'Published Today', 'Open PDF'],
      ['Combined Sibling Dues', 'GST Exempt · Split A/C', '1-Tap UPI'],
      ['PTM Slot Sat 10:20 AM', 'Confirmed', 'Booked ✓'],
    ],
  },
]

export const GO_LIVE_STEPS = [
  { hr: 'Hr 0–4', title: 'Raw Data Drop', desc: 'Hand over messy Excel, Entab, Fedena, or NextOS CSV exports — no manual formatting needed.' },
  { hr: 'Hr 4–12', title: 'AI Clean & Sibling Match', desc: 'RFC-4180 mapper normalizes +91 phones, flags RTE quotas, and auto-groups sibling families.' },
  { hr: 'Hr 12–24', title: 'Tally XML Balance', desc: 'Opening balances and fee heads reconcile against your CA’s Tally Prime books to ₹0.00 variance.' },
  { hr: 'Hr 24–36', title: 'Shadow Run & Sign-off', desc: 'Print 5 sample receipts, test 10-sec attendance, and get Principal + Accountant sign-off.' },
  { hr: 'Hr 36–48', title: '2,000-Parent WA Launch', desc: 'Send one magic-link WhatsApp blast to activate parents and capture DPDP consent in 5 minutes.' },
]

export const COMPARE_ROWS = [
  { feature: 'Zero-Training Modern UI (3-Click Rule)', ql: 'Yes', entab: 'No (Legacy UI)', fedena: 'Partial', nextos: 'No', excel: 'Manual' },
  { feature: '48-Hour AI CSV Migration Studio', ql: 'Yes', entab: '4–8 weeks', fedena: '2–6 weeks', nextos: '4–6 weeks', excel: 'N/A' },
  { feature: 'Balanced Tally Prime XML + Reversals', ql: 'Yes (₹0 diff)', entab: 'Export only', fedena: 'Add-on', nextos: 'Partial', excel: 'Manual re-entry' },
  { feature: 'GST Split (SAC 999293/94 vs. 18%)', ql: 'Native', entab: 'Manual setup', fedena: 'Custom', nextos: 'Manual', excel: 'Error-prone' },
  { feature: 'RTE 12(1)(c) Govt. Claim Isolation', ql: 'Native', entab: 'Basic', fedena: 'No', nextos: 'Partial', excel: 'Separate sheet' },
  { feature: 'Live White-Label School Brand Theming', ql: 'Included', entab: 'Paid custom', fedena: 'Logo only', nextos: 'Logo only', excel: 'No' },
  { feature: '3-Horizon Student & Teacher KPIs', ql: 'Native', entab: 'Marks only', fedena: 'Basic reports', nextos: 'No', excel: 'No' },
  { feature: '10-Sec Offline-Ready Attendance', ql: 'Yes', entab: 'Online only', fedena: 'Online only', nextos: 'Partial', excel: 'Paper' },
  { feature: 'DPDP Act 2023 Zero-Ads Guarantee', ql: 'Built-in', entab: 'Verify contract', fedena: 'Verify contract', nextos: 'Verify contract', excel: 'Unencrypted' },
]

export const CALENDAR_PHASES = [
  { window: 'Oct – Dec', title: 'Land with Admissions CRM Wedge', desc: 'Start at ₹19,999/yr flat without touching your current ERP. Capture every enquiry & tour live for the new session.' },
  { window: 'Jan – Feb', title: '48-Hour Parallel Shadow Run', desc: 'Clean legacy Excel/ERP data, verify sibling concessions, and test receipt printing with your Accountant.' },
  { window: 'March', title: 'CA Sign-Off & Staff Walk-Through', desc: 'Approve balanced Tally XML mappings and run one 15-minute demo for teachers (no classroom disruption).' },
  { window: 'April 1', title: 'Full Fee Cycle & OS Go-Live', desc: 'Launch the new academic year with 1-tap UPI fees, WhatsApp attendance alerts, and zero chaos.' },
]

export const FAQS = [
  {
    q: 'Can we switch mid-year without losing historical fee receipts or Tally entries?',
    a: 'Yes. Opening balances, paid-to-date totals, concessions, and RTE quotas import cleanly inside our 48-hour studio. Your existing ERP or Tally history stays preserved, and new transactions post forward via balanced double-entry XML.',
  },
  {
    q: 'Our school clerks and senior teachers are not tech-savvy. How much training is needed?',
    a: 'Zero formal classroom training is our core design bar. Accountants get familiar Tally-style shortcuts (F2 date, F8 fee counter, F9 daybook), and teachers take attendance in 3 large mobile taps — even offline when Wi-Fi drops.',
  },
  {
    q: 'How does the GST split and RTE Sec. 12(1)(c) compliance work?',
    a: 'Core education and bus transport fees generate GST-exempt receipts (SAC 999293/999294) settled to your Trust/Society accounts, while ancillary uniform and book sales automatically issue separate 18% GST taxable invoices. RTE students are isolated from parent bad-debt aging and batched into quarterly state reimbursement claims.',
  },
  {
    q: 'What is included in the ₹200 / ₹320 / ₹450 pricing — are there hidden WhatsApp or SMS charges?',
    a: 'No hidden markups. Routine alerts fire via free FCM mobile app push first (₹0.00). Meta WhatsApp utility messages act only as a fallback at pass-through cost (~₹0.12–0.18/msg), typically cutting school SMS bills by 65%+. Minimum annual floor applies per campus (₹1.20L on Core).',
  },
  {
    q: 'Is our student and parent data safe and DPDP Act 2023 compliant?',
    a: 'Yes. Production architecture enforces strict PostgreSQL Row-Level Security (tenant isolation), encrypted India-region storage, immutable audit logs for every fee/waiver edit, and verifiable parental consent toggles — with strictly zero ads or behavioral profiling.',
  },
  {
    q: 'What about Library, Hostel, Inventory, Biometrics, or Hindi/regional languages?',
    a: 'Those are sequenced cleanly into Phase 2 (Months 4–6: Library, Hostel, Inventory, Biometric RFID webhooks, AI Timetable) and Phase 3 (Months 7–12: Hindi, Marathi, Tamil, Telugu, Kannada, Gujarati scripts, SSO/RBAC, and Predictive AI). Every screen is already engineered i18n-ready with spacing headroom.',
  },
]
