import React, { useState } from 'react'
import { X, CheckCircle2, Copy, ArrowUpRight } from 'lucide-react'
import { formatCompactINR, DEMO_URL } from '../data/siteData'

export default function PilotModal({ open, prefill, students, onClose }) {
  const [school, setSchool] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState('Trustee / Chairman')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [currentErp, setCurrentErp] = useState('Entab / CampusCare')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!open) return null

  const selectedPlan = prefill?.tier || 'Growth'
  const estAnnual = prefill?.annualTotal ? formatCompactINR(prefill.annualTotal) : formatCompactINR(Math.max(160000, students * 320))

  const summaryText = `QuantumLeap 48-Hr Pilot Request\nSchool: ${school}\nContact: ${name} (${role})\nCity: ${city}\nPhone: ${phone}\nStudents: ${students}\nCurrent ERP: ${currentErp}\nSelected Plan: ${selectedPlan} (Est. ${estAnnual}/yr)`

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!school.trim() || !name.trim() || !phone.trim()) return
    setSubmitted(true)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {}
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="Book 48-Hour Pilot" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-[2px]" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
          <div>
            <h2 className="text-base font-bold text-slate-900">Book Your 48-Hour Pilot & Custom Quote</h2>
            <p className="text-xs text-slate-500">Plan: <strong>{selectedPlan}</strong> · Est. {estAnnual}/yr ({students.toLocaleString('en-IN')} students)</p>
          </div>
          <button aria-label="Close pilot modal" onClick={onClose} className="rounded p-1 hover:bg-slate-200 cursor-pointer"><X className="h-4 w-4" /></button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">School / Trust Name *</label>
                <input required value={school} onChange={(e) => setSchool(e.target.value)} placeholder="e.g. Vidya Public School" className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-700" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rajesh Sharma" className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-700" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Role</label>
                <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
                  <option>Trustee / Chairman</option>
                  <option>Principal / Director</option>
                  <option>Accountant / Admin</option>
                  <option>IT Head</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Pune" className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-700" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp / Mobile (+91) *</label>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="9876543210" className="w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums outline-none focus:border-indigo-700" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Current System</label>
                <select value={currentErp} onChange={(e) => setCurrentErp(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
                  <option>Entab / CampusCare</option>
                  <option>Fedena</option>
                  <option>NextOS / Legacy Desktop</option>
                  <option>Excel + Tally + WhatsApp</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <p className="text-[11px] text-slate-500">
              Preview only: this static marketing site prepares your pilot brief locally so you can share it directly — no spam, zero third-party trackers.
            </p>

            <button type="submit" className="w-full rounded-xl bg-indigo-700 py-3 text-sm font-bold text-white hover:bg-indigo-800 transition cursor-pointer">
              Generate Pilot Brief & Quote Summary
            </button>
          </form>
        ) : (
          <div className="p-6 space-y-4 text-sm">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-emerald-950">Pilot brief ready for {school}!</p>
                <p className="text-xs text-emerald-800 mt-0.5">Copy your pre-filled summary below to share with your founder contact or Trustee committee.</p>
              </div>
            </div>
            <pre className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs whitespace-pre-wrap font-mono leading-relaxed">
              {summaryText}
            </pre>
            <div className="flex flex-wrap gap-2">
              <button onClick={handleCopy} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-700 py-2.5 text-xs font-bold text-white hover:bg-indigo-800 cursor-pointer">
                {copied ? <><CheckCircle2 className="h-4 w-4" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy Brief</>}
              </button>
              <a href={DEMO_URL} target="_blank" rel="noreferrer" className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50">
                Open Live Sandbox <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
