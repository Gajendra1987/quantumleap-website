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
      'Balanced Double-Entry Tally Prime XML + Waiver Credit Notes',
      'Itemized HSN Store GST (0% Books / 5–12% Uniforms) & Advance Liability',
      '8-Tab School Setup Master & Need-to-Know RBAC / SoD',
      'Dynamic Subject Marks Grid & CBSE/ICSE/IB NEP 2020 HPC',
      '3-Horizon Student & Teacher KPI Coaching Hub',
      'FY 25–26/26–27 Statutory Payroll, Employer PF/ESI & NEFT IFSC',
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
  { item: 'Applicable GST on SaaS Fee', model: 'Statutory Tax', cost: '18% GST extra (non-creditable for trusts)', note: 'Shown upfront in our ROI calculator so Trustees see true cash outflow' },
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
    roiHook: '1.5–3.0% fee leakage recovered via SoD & Board Governance',
    bullets: [
      { text: 'Campus-scoped Fee Default Aging buckets (0–30 / 31–60 / 61–90 / 90+)', tag: 'Differentiator' },
      { text: 'Board Governance: Annual Targets, Capex SoD & Internal Directives', tag: 'Control' },
      { text: 'Campus-attributed live receipts + isolated RTE Sec. 12(1)(c) claims', tag: 'India-First' },
      { text: 'Immutable Waiver Radar & 90-Day Cash-Flow Forecast across branches', tag: 'Enterprise' },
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
      { text: 'F8 Fee Counter & F9 Daybook shortcuts + RTE keyboard Enter guard', tag: 'Zero-Training' },
      { text: 'Itemized HSN Store GST (0% Books 4901 / 5–12% Apparel) + Advance Fee Liability', tag: 'CA-Safe' },
      { text: 'Campus bank ledgers (HDFC/ICICI/Axis), Waiver Credit Notes & BNC- clearing', tag: 'India-First' },
      { text: 'FY 25–26/26–27 TDS slabs, Employer PF/ESI, PAN/IFSC NEFT CSV & Setup RW', tag: 'Differentiator' },
    ],
    previewTitle: 'Fee Counter (F8) & Balanced Tally XML',
    previewStats: [
      { k: 'Daybook Valid', v: '₹43,700', tone: 'text-slate-900' },
      { k: 'Tally Variance', v: '₹0.00 ✓', tone: 'text-emerald-700' },
      { k: 'Book HSN 4901', v: '0% Exempt', tone: 'text-indigo-700' },
    ],
    previewRows: [
      ['Tuition Fee (999293)', 'Trust A/C · Exempt', '₹37,000'],
      ['Excess Overpayment', 'Advance Fee Liability', '₹1,500'],
      ['Grade 7 Textbooks', 'HSN 4901 · 0% GST', '₹1,450'],
    ],
  },
  {
    id: 'principal',
    label: 'Principal',
    role: 'Principal / Academic Director',
    headline: 'Replace morning chaos with one calm Campus Pulse and instant NEP-ready marksheets.',
    roiHook: 'Zero uncovered periods · Bulk report cards ready overnight',
    bullets: [
      { text: 'Waiver cap enforcement (escalates >₹200) & Bus FC ≤30-day alerts', tag: 'Control' },
      { text: 'Audience-scoped School Circulars (Senior Wing hidden from 3B/7A)', tag: 'Safety' },
      { text: 'Dynamic Subject Marks Grid → CBSE/ICSE/IB HPC Register + Publish lock', tag: 'Differentiator' },
      { text: 'Walkthrough Notes, Actions/Calendar & UDISE+ APAAR/PEN fix queue', tag: 'India-First' },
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
      { text: 'Need-to-know privacy: fees, RTE & full parent phone masked for teachers', tag: 'DPDP Safe' },
      { text: 'Rich-text homework + validated worksheet attachments & Quiet Hours', tag: 'Differentiator' },
      { text: 'Private My KPIs (colleague switcher locked) + My Classes (7A/3B scoped)', tag: 'Unique' },
      { text: 'Offline attendance queue clears on sync + locked exam terms (PT-1)', tag: 'Zero-Training' },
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
      { text: 'Grade 12 + Inbound Call + evening/Saturday tour slot scheduling', tag: 'Growth' },
      { text: 'Instant sibling detection by parent mobile (+auto concession preview)', tag: 'Differentiator' },
      { text: 'Validated paperless KYC checklist (5 MB / allowlist) + re-upload WA link', tag: 'Security' },
      { text: 'Deep-linked search drawer & 1-Click Enrol → live campus Fee Ledger', tag: 'Zero-Reentry' },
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
      { text: '1-Tap UPI checkout w/ fine breakdown, custom confirm & combined share', tag: 'Differentiator' },
      { text: 'Route-scoped live GPS bus alerts (R-04 never panicked by R-07)', tag: 'Peace of Mind' },
      { text: 'Instant latest published marksheets, receipts & leave attachment history', tag: 'Live Sync' },
      { text: 'DPDP Act 2023 opt-in consent defaults — zero ads or profiling', tag: 'Trust' },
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
  { feature: '8-Tab School Setup Master (Self-Serve)', ql: 'Yes (SoD)', entab: 'Dev ticket', fedena: 'Partial', nextos: 'Dev ticket', excel: 'Scattered' },
  { feature: 'Need-to-Know RBAC & Maker-Checker SoD', ql: 'Built-in', entab: 'Basic roles', fedena: 'Basic roles', nextos: 'Basic roles', excel: 'None' },
  { feature: 'Itemized HSN GST (0%/5%/12%) + Advance Liab.', ql: 'Native', entab: 'Manual setup', fedena: 'Custom', nextos: 'Manual', excel: 'Error-prone' },
  { feature: 'FY 25–26 TDS, Employer PF/ESI & NEFT IFSC', ql: 'Native', entab: 'Add-on', fedena: 'Add-on', nextos: 'Partial', excel: 'Formula risk' },
  { feature: 'Formula-Safe CSV (CWE-1236) & Zero-XSS Editor', ql: 'Verified', entab: 'Unverified', fedena: 'Unverified', nextos: 'Unverified', excel: 'Vulnerable' },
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
    q: 'How do GST-exempt fees, Store HSN slabs, and Advance Fee Liability work?',
    a: 'Core education and bus transport generate GST-exempt receipts (SAC 999293/999294) settled to your Trust/Society bank ledgers (campus-specific HDFC/ICICI/Axis). Campus Store receipts itemize exact HSN tax slabs — 0% Exempt textbooks (HSN 4901), 5% uniforms, and 12% notebooks — never a blunt flat 18%. Overpayments post to Advance Fee Liability (Current Liability), approved waivers emit balanced Credit Notes, and bounced cheques track receivables without double-counting income.',
  },
  {
    q: 'What is included in the ₹200 / ₹320 / ₹450 pricing — are GST and WhatsApp fees hidden?',
    a: 'Zero hidden markups. All SaaS rates are quoted excluding 18% GST (which is non-creditable for GST-exempt educational trusts, and we include it transparently inside our ROI Calculator). Routine alerts fire via free FCM push first (₹0.00); WhatsApp utility fallbacks run at pass-through (~₹0.12–0.18/msg). Minimum annual floor applies per campus (₹1.20L on Core).',
  },
  {
    q: 'Is our student and parent data safe and DPDP Act 2023 compliant?',
    a: 'Our interactive v7.2 sandbox already enforces need-to-know RBAC & Segregation of Duties across all 8 Setup Masters, masked parent phones for teachers, CWE-1236 formula-safe CSV exports, UTF-8 BOM, zero-XSS rich text, opt-in DPDP consent defaults, and strict upload limits. Production deployments add server-side OIDC/JWT + MFA, PostgreSQL Row-Level Security, WORM hash-chained audit logs, KMS encryption, and CSPRNG 6-digit Gate OTPs.',
  },
  {
    q: 'What about Library, Hostel, Inventory, Biometrics, or Hindi/regional languages?',
    a: 'Those are sequenced cleanly into Phase 2 (Months 4–6: Library, Hostel, Inventory, Biometric RFID webhooks, AI Timetable) and Phase 3 (Months 7–12: Hindi, Marathi, Tamil, Telugu, Kannada, Gujarati scripts, SSO/RBAC, and Predictive AI). Every screen is already engineered i18n-ready with spacing headroom.',
  },
]
