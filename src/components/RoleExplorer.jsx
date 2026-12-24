import React, { useState } from 'react'
import { CheckCircle2, ArrowUpRight, Sparkles } from 'lucide-react'
import { ROLE_TABS, DEMO_URL } from '../data/siteData'

export default function RoleExplorer({ brandName, crest, primary }) {
  const [activeId, setActiveId] = useState('trustee')
  const role = ROLE_TABS.find((r) => r.id === activeId) || ROLE_TABS[0]

  return (
    <section id="roles" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">6 Unified Portals · 1 Live Database</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Built for every stakeholder in an Indian school.
          </h2>
          <p className="text-base text-slate-600">
            Legacy ERPs force everyone into the same clunky admin menu. QuantumLeap gives each role only the 3 clicks they need — synced in real time.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {ROLE_TABS.map((t) => {
            const active = t.id === activeId
            return (
              <button
                key={t.id}
                onClick={() => setActiveId(t.id)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-indigo-700 text-white border-indigo-700 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:text-indigo-800'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        {/* Split Content + Live UI Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{role.role}</p>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 mt-1 leading-snug">{role.headline}</h3>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-900">
              <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{role.roiHook}</span>
            </div>

            <ul className="space-y-3">
              {role.bullets.map((b) => (
                <li key={b.text} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-indigo-700 shrink-0 mt-1" />
                  <span>
                    {b.text}{' '}
                    <span className="ml-1 inline-block rounded bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800 uppercase tracking-wide">
                      {b.tag}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:underline pt-1"
            >
              Try {role.label} live in the sandbox <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
              {/* Mini Window Chrome */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-2.5 text-white">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-md flex items-center justify-center text-[10px] font-bold text-white" style={{ backgroundColor: primary }}>
                    {crest}
                  </span>
                  <span className="text-xs font-semibold text-slate-200 truncate">{brandName} · {role.previewTitle}</span>
                </div>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[10px] font-bold text-emerald-200">LIVE SYNC</span>
              </div>

              {/* KPI Preview Row */}
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {role.previewStats.map((st) => (
                    <div key={st.k} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                      <p className="text-[11px] font-medium text-slate-500">{st.k}</p>
                      <p className={`text-lg sm:text-xl font-extrabold tabular-nums mt-0.5 ${st.tone}`}>{st.v}</p>
                    </div>
                  ))}
                </div>

                {/* Live Rows Preview */}
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <div className="bg-slate-50 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                    Real-Time Workspace Snapshot
                  </div>
                  <div className="divide-y divide-slate-100">
                    {role.previewRows.map(([c1, c2, c3]) => (
                      <div key={c1} className="flex items-center justify-between gap-2 px-4 py-3 text-xs sm:text-sm hover:bg-slate-50">
                        <span className="font-semibold text-slate-900">{c1}</span>
                        <span className="text-slate-500 hidden sm:inline">{c2}</span>
                        <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800 whitespace-nowrap">
                          {c3}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
