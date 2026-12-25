import React, { useState, useEffect } from 'react'
import { BookOpen, Clock, ArrowRight, ArrowUpRight, X, CheckCircle2, Copy, FileText } from 'lucide-react'
import { INSIGHT_CATEGORIES, INSIGHTS } from '../data/insightsData'
import { DEMO_URL } from '../data/siteData'

export default function InsightsSection({ onBookPilot, standalone = false }) {
  const [category, setCategory] = useState('All')
  const [activePaper, setActivePaper] = useState(null)
  const [copied, setCopied] = useState(false)

  // Deep-link support: insights.html?paper=<id>
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const id = params.get('paper')
    if (id) {
      const found = INSIGHTS.find((p) => p.id === id)
      if (found) setActivePaper(found)
    }
  }, [])

  // Escape closes reader modal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActivePaper(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const filtered = INSIGHTS.filter((p) => category === 'All' || p.category === category)

  const handleCopySummary = async (paper) => {
    const text = `${paper.title}\n${paper.type} · ${paper.date} (${paper.readTime})\n\nKey Takeaways:\n${paper.keyTakeaways.map((k) => `- ${k}`).join('\n')}\n\nRead full brief: https://gajendra1987.github.io/quantumleap-website/insights.html?paper=${paper.id}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {}
  }

  return (
    <section id="insights" className={standalone ? 'py-12 sm:py-16 bg-white' : 'py-20 bg-white border-b border-slate-200'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-700">
              <BookOpen className="h-4 w-4" /> Insights &amp; White Papers
            </p>
            {standalone ? (
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Research on Indian K-12 finance, NEP pedagogy &amp; cloud economics.
              </h1>
            ) : (
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Research on Indian K-12 finance, NEP pedagogy &amp; cloud economics.
              </h2>
            )}
            <p className="text-base text-slate-600">
              Field-tested playbooks written for Trustees, Principals, CAs, and school CIOs navigating growth in 2027.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {INSIGHT_CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-indigo-700 text-white border-indigo-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Editorial Card Grid (McKinsey Quarterly Inspired) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((paper, idx) => (
            <article
              key={paper.id}
              onClick={() => setActivePaper(paper)}
              className={`group cursor-pointer rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-5 transition hover:shadow-lg hover:border-indigo-300 ${
                idx === 0 && category === 'All'
                  ? 'md:col-span-2 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white border-slate-800'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              {(() => {
                const dark = idx === 0 && category === 'All'
                return (
                  <>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-3 flex-1 min-w-[240px]">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                          <span className={`rounded-full px-2.5 py-0.5 uppercase tracking-wider ${dark ? 'bg-indigo-500/25 text-indigo-200 border border-indigo-400/30' : 'bg-indigo-50 text-indigo-800 border border-indigo-100'}`}>
                            {paper.type}
                          </span>
                          <span className={dark ? 'text-slate-300' : 'text-slate-500'}>{paper.category}</span>
                          <span className={dark ? 'text-slate-500' : 'text-slate-300'}>·</span>
                          <span className={`inline-flex items-center gap-1 font-medium ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
                            <Clock className="h-3 w-3" /> {paper.readTime}
                          </span>
                        </div>

                        <h3 className={`font-extrabold tracking-tight leading-snug group-hover:underline decoration-2 underline-offset-4 ${dark ? 'text-2xl sm:text-3xl text-white' : 'text-xl text-slate-900'}`}>
                          {paper.title}
                        </h3>

                        <p className={`text-sm leading-relaxed max-w-3xl ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {paper.excerpt}
                        </p>
                      </div>

                      <div className={`shrink-0 rounded-xl border px-4 py-3 text-left sm:text-right ${dark ? 'bg-white/10 border-white/15' : 'bg-slate-50 border-slate-200'}`}>
                        <p className={`text-2xl font-extrabold tabular-nums ${dark ? 'text-emerald-300' : 'text-indigo-800'}`}>
                          {paper.metric}
                        </p>
                        <p className={`text-[10px] font-semibold mt-0.5 max-w-[140px] ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
                          {paper.metricLabel}
                        </p>
                      </div>
                    </div>

                    <div className={`flex items-center justify-between pt-4 border-t text-xs font-bold ${dark ? 'border-white/10 text-indigo-200' : 'border-slate-100 text-indigo-700'}`}>
                      <span className={dark ? 'text-slate-400 font-medium' : 'text-slate-500 font-medium'}>
                        {paper.author} · {paper.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition">
                        Read {paper.type} <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </>
                )
              })()}
            </article>
          ))}
        </div>
      </div>

      {/* FULL ARTICLE READER MODAL */}
      {activePaper && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePaper.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-3 sm:p-6 backdrop-blur-[2px]"
          onClick={() => setActivePaper(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 px-6 py-3.5 border-b border-slate-200 bg-slate-50 shrink-0">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-800">
                <FileText className="h-4 w-4" />
                <span>{activePaper.type}</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-600 font-medium">{activePaper.category} · {activePaper.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopySummary(activePaper)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  {copied ? <><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Share Summary</>}
                </button>
                <button
                  aria-label="Close article"
                  onClick={() => setActivePaper(null)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Article Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">
                  {activePaper.author} · {activePaper.date}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
                  {activePaper.title}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  {activePaper.excerpt}
                </p>
              </div>

              {/* Executive Key Takeaways Callout */}
              <div className="rounded-xl border-l-4 border-l-indigo-700 bg-indigo-50/60 p-5 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-900">Executive Takeaways</p>
                <ul className="space-y-2 text-sm text-slate-800">
                  {activePaper.keyTakeaways.map((kt) => (
                    <li key={kt} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{kt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Structured ~500-word McKinsey-Style Prose */}
              <div className="space-y-6 text-[15px] text-slate-700 leading-[1.72]">
                {activePaper.sections.map((sec) => (
                  <div key={sec.heading} className="space-y-3">
                    <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">{sec.heading}</h3>
                    {sec.paragraphs && sec.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                    {sec.bullets && (
                      <ul className="space-y-2.5 pl-1">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-700 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Reader Conversion Footer */}
              <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
                <div>
                  <p className="text-sm font-extrabold">See these ideas running live in the sandbox.</p>
                  <p className="text-xs text-slate-300 mt-0.5">No login required — test fees, Tally XML, Teacher KPIs &amp; white-label branding.</p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <a
                    href={DEMO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-800"
                  >
                    Live Sandbox <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    onClick={() => { setActivePaper(null); onBookPilot && onBookPilot() }}
                    className="rounded-xl border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-bold text-white hover:bg-slate-700 cursor-pointer"
                  >
                    Book Pilot
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
