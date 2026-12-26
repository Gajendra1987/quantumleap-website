import React, { useState, useEffect } from 'react'
import {
  ArrowRight, ArrowUpRight, ShieldCheck, Zap, Clock, IndianRupee,
  CheckCircle2, ChevronDown, Palette, Lock, Server, FileSpreadsheet,
  Sparkles, Calendar, AlertTriangle, Check, Minus, BookOpen
} from 'lucide-react'
import {
  DEMO_URL, BRAND_PRESETS, applySiteTheme, GO_LIVE_STEPS,
  COMPARE_ROWS, CALENDAR_PHASES, FAQS
} from './data/siteData'
import RoleExplorer from './components/RoleExplorer'
import PricingSection from './components/PricingSection'
import RoiCalculator from './components/RoiCalculator'
import PilotModal from './components/PilotModal'

export default function App() {
  const [brand, setBrand] = useState(BRAND_PRESETS[0])
  const [students, setStudents] = useState(1200)
  const [billing, setBilling] = useState('prepay')
  const [openFaq, setOpenFaq] = useState(0)
  const [pilotOpen, setPilotOpen] = useState(false)
  const [pilotPrefill, setPilotPrefill] = useState(null)

  useEffect(() => {
    applySiteTheme(brand.primary)
  }, [brand])

  const openPilot = (prefill = null) => {
    setPilotPrefill(prefill)
    setPilotOpen(true)
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 text-slate-200 text-[11px] sm:text-xs py-2 px-4 text-center">
        <span className="font-semibold text-white">April 2027 Session Window Open:</span>{' '}
        Start with our <strong className="text-amber-300">₹19,999/yr Admissions CRM Wedge</strong> today — ₹25,000 setup waived on 2-year prepay.{' '}
        <a href="#pricing" className="underline font-bold text-indigo-300 hover:text-white ml-1">See pricing →</a>
      </div>

      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <span className="h-9 w-9 rounded-xl flex items-center justify-center text-xs font-extrabold text-white shadow-xs transition-colors" style={{ backgroundColor: brand.primary }}>
              {brand.crest}
            </span>
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-extrabold tracking-tight text-slate-900">QuantumLeap</span>
              <span className="hidden sm:block text-[10px] font-medium text-slate-500">Zero-Training Indian K-12 OS</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#roles" className="hover:text-indigo-700 transition">Product</a>
            <a href="#pricing" className="hover:text-indigo-700 transition">Pricing</a>
            <a href="#roi" className="hover:text-indigo-700 transition">ROI Calculator</a>
            <a href="#compare" className="hover:text-indigo-700 transition">Compare</a>
            <a href="./insights.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 hover:text-indigo-700 transition">
              Insights <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>
            <a href="#faq" className="hover:text-indigo-700 transition">FAQ</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition"
            >
              Live Sandbox <ArrowUpRight className="h-3.5 w-3.5 text-indigo-700" />
            </a>
            <button
              onClick={() => openPilot(null)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-indigo-800 transition shadow-xs cursor-pointer"
            >
              Book 48-Hr Pilot
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative hero-grid overflow-hidden border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-800">
                  <Sparkles className="h-3.5 w-3.5" /> Built for Indian CBSE · ICSE · IB · State Boards
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                  Stop losing <span className="text-indigo-700">2–4%</span> of school revenue to clunky legacy ERPs.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  The zero-training, white-label K-12 School OS that goes live in <strong>48 hours</strong> — with an <strong>8-tab School Setup Master</strong>, itemized HSN GST (0% books / 5–12% uniforms), Advance Fee Liability, balanced Tally Prime XML, FY 25–26/26–27 payroll, dynamic NEP marksheets, and need-to-know RBAC.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={DEMO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-6 py-3.5 text-sm font-bold text-white hover:bg-indigo-800 transition shadow-lg shadow-indigo-900/15"
                  >
                    Launch Live Sandbox <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    onClick={() => openPilot(null)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                  >
                    Book 15-Min Pilot Call <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Zero login sandbox</span>
                  <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Live in 48 hours</span>
                  <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> DPDP Act 2023 ready</span>
                </div>
              </div>

              {/* Interactive White-Label Live Preview Card */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <Palette className="h-4 w-4 text-indigo-700" /> Try White-Label Branding Live:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {BRAND_PRESETS.map((p) => {
                      const active = brand.id === p.id
                      return (
                        <button
                          key={p.id}
                          onClick={() => setBrand(p)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold border transition cursor-pointer ${
                            active ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.primary }} />
                          {p.label.split(' ')[1]}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
                  <div className="flex items-center justify-between bg-slate-900 px-4 py-2.5 text-white text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span className="ml-2 font-mono text-slate-400 truncate">portal.{brand.id}-school.in</span>
                    </div>
                    <span className="rounded-full px-2 py-0.5 font-bold text-[10px] text-white" style={{ backgroundColor: brand.primary }}>v7.2 Verified</span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-10 w-10 rounded-xl flex items-center justify-center text-sm font-extrabold text-white shadow-xs transition-colors" style={{ backgroundColor: brand.primary }}>
                          {brand.crest}
                        </div>
                        <div>
                          <p className="text-sm font-extrabold text-slate-900">{brand.schoolName}</p>
                          <p className="text-[11px] text-slate-500">White-Label Command Center · AY 2026–27</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                        Tally ₹0.00 ✓
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl border border-slate-200 border-l-4 border-l-emerald-600 p-3">
                        <p className="text-[10px] text-slate-500">Collected YTD</p>
                        <p className="text-lg font-extrabold tabular-nums text-slate-900">₹14.82 Cr</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 border-l-4 border-l-indigo-700 p-3">
                        <p className="text-[10px] text-slate-500">Attendance</p>
                        <p className="text-lg font-extrabold tabular-nums text-slate-900">95.1%</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 border-l-4 border-l-amber-500 p-3">
                        <p className="text-[10px] text-slate-500">Year-1 ROI</p>
                        <p className="text-lg font-extrabold tabular-nums text-emerald-700">3.3×</p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                      <div className="flex justify-between text-[11px] font-bold text-slate-700">
                        <span>Fee Collection Progress (Pune Main)</span>
                        <span className="text-indigo-700 tabular-nums">94%</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                        <div className="h-full rounded-full bg-indigo-700 w-[94%] transition-all" />
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1 text-[10px] font-semibold">
                        <span className="rounded bg-white border border-slate-200 px-2 py-0.5 text-slate-700">HSN 4901 · 0% Books</span>
                        <span className="rounded bg-white border border-slate-200 px-2 py-0.5 text-slate-700">8-Tab Setup Master</span>
                        <span className="rounded bg-white border border-slate-200 px-2 py-0.5 text-slate-700">RBAC &amp; SoD ✓</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXECUTIVE PROOF / METRIC BAR */}
        <section className="bg-slate-900 text-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                ['48 hrs', 'Average CSV/ERP Migration', 'From Excel or Entab to live shadow run'],
                ['10 sec', 'Offline Classroom Attendance', '3 large mobile taps + auto WA alert'],
                ['₹0.00', 'Tally Prime XML Variance', 'Balanced Dr/Cr + Journal reversals'],
                ['3–6×', 'CA-Audited Year-1 ROI', 'Incl. 18% non-creditable GST + WA BSP'],
              ].map(([num, label, sub]) => (
                <div key={label} className="space-y-1">
                  <p className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums text-white">{num}</p>
                  <p className="text-xs sm:text-sm font-bold text-indigo-300">{label}</p>
                  <p className="text-[11px] text-slate-400">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM -> PAYOFF */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-rose-700">Why Entrenched ERPs Fail Modern Schools</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Most school software creates more work than it saves.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: IndianRupee,
                  pain: 'Silent Fee Leakage & Blind Cash Flow',
                  desc: 'Unauthorized late-fine waivers, messy sibling concessions, and unsegregated RTE govt. claims quietly drain 2–4% of annual trust revenue.',
                  fix: 'Immutable waiver radar + separate RTE ledger + campus-scoped aging buckets.',
                },
                {
                  icon: AlertTriangle,
                  pain: 'Clerks Re-Typing Every Receipt Into Tally',
                  desc: 'Mixing GST-exempt tuition with 0% books and 5–12% uniform sales triggers CGST notices and wastes 12+ clerk hours every week.',
                  fix: 'Itemized HSN GST + Advance Fee Liability + balanced Tally Prime XML & Credit Notes.',
                },
                {
                  icon: Clock,
                  pain: 'Teacher Burnout & Blind Academic Tracking',
                  desc: '20-click menus, dead Wi-Fi, 6–10 PM parent WhatsApp pings, and raw exam ranks hide struggling students until it’s too late before boards.',
                  fix: '10-sec offline attendance, Quiet Hours & 3-horizon Student/Teacher KPI coaching.',
                },
              ].map((card) => {
                const Icon = card.icon
                return (
                  <div key={card.pain} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 hover:border-indigo-300 transition shadow-2xs">
                    <div className="h-11 w-11 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{card.pain}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                    <div className="pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-800 flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{card.fix}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* INTERACTIVE 6-ROLE EXPLORER */}
        <RoleExplorer brandName={brand.schoolName} crest={brand.crest} primary={brand.primary} />

        {/* 48-HOUR GO-LIVE ENGINE */}
        <section className="py-20 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-700">
                <Zap className="h-4 w-4" /> Zero Switching Friction
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                From messy Excel sheets to live in 48 hours.
              </h2>
              <p className="text-base text-slate-600">
                Our #1 rule: never make a Principal fear switching. QuantumLeap imports, cleans, reconciles with Tally, and onboards parents over one weekend.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {GO_LIVE_STEPS.map((step, i) => (
                <div key={step.hr} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-indigo-700 px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">{step.hr}</span>
                    <span className="text-xs font-bold text-slate-400">0{i + 1}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRANSPARENT PRICING MODULE */}
        <PricingSection
          students={students}
          onChangeStudents={setStudents}
          billing={billing}
          onChangeBilling={setBilling}
          onSelectPlan={(plan) => openPilot(plan)}
        />

        {/* INTERACTIVE ROI CALCULATOR */}
        <RoiCalculator
          students={students}
          onChangeStudents={setStudents}
          onBookWithRoi={(roi) => openPilot(roi)}
        />

        {/* COMPETITIVE COMPARISON TABLE */}
        <section id="compare" className="py-20 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">Side-by-Side Comparison</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Why ambitious schools outgrow legacy ERPs.
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
              <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-4 font-bold text-slate-900">Capability</th>
                    <th className="px-5 py-4 font-extrabold text-indigo-900 bg-indigo-50/70">QuantumLeap</th>
                    <th className="px-5 py-4 font-semibold text-slate-500">Entab</th>
                    <th className="px-5 py-4 font-semibold text-slate-500">Fedena</th>
                    <th className="px-5 py-4 font-semibold text-slate-500">NextOS</th>
                    <th className="px-5 py-4 font-semibold text-slate-500">Excel + WA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-semibold text-slate-900">{row.feature}</td>
                      <td className="px-5 py-3.5 font-bold text-emerald-800 bg-indigo-50/40">
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="h-4 w-4 text-emerald-600" /> {row.ql}
                        </span>
                      </td>
                      {[row.entab, row.fedena, row.nextos, row.excel].map((val, i) => (
                        <td key={i} className="px-5 py-3.5 text-slate-500">
                          {val === 'No' ? <span className="inline-flex items-center gap-1 text-rose-600/80"><Minus className="h-3.5 w-3.5" /> No</span> : val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ACADEMIC CALENDAR BUYING WINDOW */}
        <section className="py-20 bg-slate-50 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-700">
                <Calendar className="h-4 w-4" /> Academic Calendar Rollout
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Timed perfectly for an effortless April 1 go-live.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {CALENDAR_PHASES.map((p, i) => (
                <div key={p.window} className={`rounded-2xl border p-6 space-y-2.5 ${i === 3 ? 'border-emerald-300 bg-emerald-50/70' : 'border-slate-200 bg-white'}`}>
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${i === 3 ? 'bg-emerald-600 text-white' : 'bg-indigo-50 text-indigo-800 border border-indigo-200'}`}>
                    {p.window}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRUST, SECURITY & DPDP STRIP */}
        <section className="py-14 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">Multi-Round InfoSec &amp; CA Audited Design</p>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Hardened across 3 independent audit passes (v7.2).</h2>
              </div>
              <a href={DEMO_URL} target="_blank" rel="noreferrer" className="text-xs font-bold text-indigo-700 hover:underline inline-flex items-center gap-1 shrink-0">
                Inspect RBAC &amp; SoD live <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { icon: ShieldCheck, title: 'Need-to-Know RBAC & SoD', desc: 'Tab-level isolation across all 8 Setup Masters, masked phones for teachers & role-scoped WA outbox.' },
                { icon: Lock, title: 'DPDP Act 2023 Opt-In', desc: 'Optional consents default OFF, strictly zero ads, zero behavioral profiling & validated uploads.' },
                { icon: Server, title: 'CWE-1236 Safe & Zero-XSS', desc: 'Formula-safe UTF-8 BOM CSV exports, XML 1.0 control-char stripping & React-node rich text.' },
                { icon: FileSpreadsheet, title: 'Prod-Ready Security Blueprint', desc: 'PostgreSQL RLS, WORM hash-chained audit logs, KMS encryption & 6-digit CSPRNG Gate OTPs.' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex items-start gap-3.5 p-4 rounded-xl border border-slate-200 bg-slate-50/60">
                    <div className="h-9 w-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* COMPACT INSIGHTS & WHITE PAPERS CALLOUT (Opens Dedicated Page) */}
        <section className="py-10 bg-slate-50 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-700">Insights &amp; White Papers</p>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                    Read our executive briefs on K-12 fee leakage, NEP 2020 &amp; cloud economics.
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">4 research-backed playbooks · Opens in a dedicated reader page</p>
                </div>
              </div>
              <a
                href="./insights.html"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-indigo-800 transition"
              >
                Open Insights Library <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="py-20 bg-white">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">Common Buyer Questions</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Everything Trustees & Principals ask first.</h2>
            </div>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx
                return (
                  <div key={item.q}>
                    <button
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50 transition cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-slate-900">{item.q}</span>
                      <ChevronDown className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* FINAL CONVERSION CTA */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              See your own school inside QuantumLeap in 30 seconds.
            </h2>
            <p className="text-base text-slate-300 max-w-2xl mx-auto">
              Click through all 6 roles live with zero login, re-theme the OS to your school colors, and test real Tally XML exports before spending a single rupee.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-7 py-3.5 text-sm font-bold text-white hover:bg-indigo-800 transition"
              >
                Launch Live Interactive Sandbox <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                onClick={() => openPilot(null)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-7 py-3.5 text-sm font-bold text-white hover:bg-slate-700 transition cursor-pointer"
              >
                Book 48-Hr Design-Partner Pilot
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 text-slate-400 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-md flex items-center justify-center text-[10px] font-bold text-white" style={{ backgroundColor: brand.primary }}>
              {brand.crest}
            </span>
            <span className="font-semibold text-slate-200">QuantumLeap School OS</span>
            <span>· Engineered for Indian K-12 Schools</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#roi" className="hover:text-white">ROI Estimator</a>
            <a href="#compare" className="hover:text-white">Compare</a>
            <a href="./insights.html" target="_blank" rel="noopener noreferrer" className="hover:text-white">Insights ↗</a>
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className="hover:text-white">Live Sandbox ↗</a>
          </div>
        </div>
      </footer>

      <PilotModal
        open={pilotOpen}
        prefill={pilotPrefill}
        students={students}
        onClose={() => setPilotOpen(false)}
      />
    </div>
  )
}
