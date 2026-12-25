import React, { useState, useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { DEMO_URL, BRAND_PRESETS, applySiteTheme } from './data/siteData'
import InsightsSection from './components/InsightsSection'
import PilotModal from './components/PilotModal'

export default function InsightsPage() {
  const [pilotOpen, setPilotOpen] = useState(false)
  const brand = BRAND_PRESETS[0]

  useEffect(() => {
    applySiteTheme(brand.primary)
  }, [brand.primary])

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <a href="./" className="flex items-center gap-2.5 shrink-0">
              <span
                className="h-9 w-9 rounded-xl flex items-center justify-center text-xs font-extrabold text-white shadow-xs"
                style={{ backgroundColor: brand.primary }}
              >
                {brand.crest}
              </span>
              <div className="leading-tight">
                <span className="block text-sm sm:text-base font-extrabold tracking-tight text-slate-900">QuantumLeap</span>
                <span className="hidden sm:block text-[10px] font-medium text-slate-500">Insights &amp; White Papers</span>
              </div>
            </a>
            <span className="hidden md:inline-block h-5 w-px bg-slate-200" />
            <a
              href="./"
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-indigo-700 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Main Site
            </a>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition"
            >
              Live Sandbox <ArrowUpRight className="h-3.5 w-3.5 text-indigo-700" />
            </a>
            <button
              onClick={() => setPilotOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-indigo-800 transition shadow-xs cursor-pointer"
            >
              Book 48-Hr Pilot
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <InsightsSection standalone onBookPilot={() => setPilotOpen(true)} />
      </main>

      {/* Conversion Strip */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Put these playbooks to work in your school.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Explore all 6 portals live with zero login or schedule a 15-minute migration walkthrough.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="./"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-slate-700 transition"
            >
              <ArrowLeft className="h-4 w-4" /> Explore Product &amp; Pricing
            </a>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-indigo-800 transition"
            >
              Launch Live Sandbox <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950 text-slate-400 py-7 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-md flex items-center justify-center text-[10px] font-bold text-white" style={{ backgroundColor: brand.primary }}>
              {brand.crest}
            </span>
            <span className="font-semibold text-slate-200">QuantumLeap School OS</span>
            <span>· Research &amp; White Papers</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="./" className="hover:text-white">Main Site</a>
            <a href="./#pricing" className="hover:text-white">Pricing</a>
            <a href="./#roi" className="hover:text-white">ROI Estimator</a>
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className="hover:text-white">Live Sandbox ↗</a>
          </div>
        </div>
      </footer>

      <PilotModal
        open={pilotOpen}
        prefill={null}
        students={1200}
        onClose={() => setPilotOpen(false)}
      />
    </div>
  )
}
