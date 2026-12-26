import React, { useState } from 'react'
import { CheckCircle2, Layers, Info, ArrowRight, ShieldCheck } from 'lucide-react'
import { PRICING_TIERS, ADDONS_TABLE, formatINR, formatCompactINR } from '../data/siteData'

export default function PricingSection({ students, onChangeStudents, billing, onChangeBilling, onSelectPlan }) {
  const [showAddons, setShowAddons] = useState(true)
  const isPrepay = billing === 'prepay'

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">Transparent Per-Student SaaS Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Simple pricing that pays for itself in one fee cycle.
          </h2>
          <p className="text-base text-slate-600">
            No surprise per-module upsells, no annual maintenance surprises, and zero hidden SMS markups. Slide your student count to estimate your exact campus investment.
          </p>
        </div>

        {/* Interactive Estimator Control Bar */}
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-slate-900">Estimate for your school size</span>
              <span className="rounded-full bg-indigo-700 px-3 py-0.5 text-xs font-bold text-white tabular-nums">
                {students.toLocaleString('en-IN')} students
              </span>
            </div>
            <input
              type="range"
              min={300}
              max={5000}
              step={100}
              value={students}
              onChange={(e) => onChangeStudents(Number(e.target.value))}
              aria-label="Number of students"
              className="w-full accent-indigo-700 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-medium text-slate-500 tabular-nums">
              <span>300</span><span>1,000</span><span>2,500</span><span>5,000+</span>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-bold">
              <button
                onClick={() => onChangeBilling('annual')}
                className={`rounded-lg px-3.5 py-2 transition cursor-pointer ${!isPrepay ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                Annual Billing
              </button>
              <button
                onClick={() => onChangeBilling('prepay')}
                className={`rounded-lg px-3.5 py-2 transition cursor-pointer ${isPrepay ? 'bg-indigo-700 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                2-Yr Prepay
              </button>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700">
              {isPrepay ? '✓ ₹25,000 setup fee waived + up to 20% off' : 'Switch to 2-Yr Prepay to waive ₹25,000 setup'}
            </span>
          </div>
        </div>

        {/* 3 Core Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const perStudent = isPrepay ? tier.pricePrepay : tier.priceAnnual
            const rawAnnual = students * perStudent
            const annualTotal = Math.max(tier.minFloor, rawAnnual)
            const floorApplied = rawAnnual < tier.minFloor
            const monthlyPerKid = (perStudent / 12).toFixed(0)

            return (
              <div
                key={tier.id}
                className={`relative rounded-2xl border p-7 flex flex-col transition ${
                  tier.highlight
                    ? 'border-indigo-700 bg-indigo-50/30 ring-2 ring-indigo-700 shadow-xl'
                    : 'border-slate-200 bg-white hover:border-slate-300 shadow-xs'
                }`}
              >
                {tier.highlight && (
                  <span className="absolute -top-3 left-6 rounded-full bg-indigo-700 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {tier.badge}
                  </span>
                )}

                <div className="space-y-2">
                  {!tier.highlight && (
                    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                      {tier.badge}
                    </span>
                  )}
                  <h3 className="text-2xl font-extrabold text-slate-900">{tier.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed min-h-[36px]">{tier.idealFor}</p>
                </div>

                <div className="my-6 pb-6 border-b border-slate-200">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                      ₹{perStudent}
                    </span>
                    <span className="text-xs font-medium text-slate-500">/ student / yr</span>
                  </div>
                  <p className="text-xs font-semibold text-indigo-800 mt-1 tabular-nums">
                    ≈ ₹{monthlyPerKid}/student/month · Est. {formatCompactINR(annualTotal)}/yr <span className="text-slate-500 font-normal">(excl. 18% GST)</span>
                  </p>
                  {floorApplied && (
                    <p className="text-[11px] text-amber-800 mt-1 inline-flex items-center gap-1">
                      <Info className="h-3 w-3 shrink-0" /> Campus min. floor {formatINR(tier.minFloor)}/yr applies
                    </p>
                  )}
                  {isPrepay && (
                    <p className="text-[11px] font-semibold text-emerald-700 mt-1">
                      Saves {formatINR(Math.max(0, students * (tier.priceAnnual - tier.pricePrepay)) + 25000)} vs. annual + setup
                    </p>
                  )}
                </div>

                <ul className="space-y-2.5 text-sm text-slate-700 mb-7 flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className={feat.startsWith('Everything') ? 'font-bold text-slate-900' : ''}>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onSelectPlan({ tier: tier.name, annualTotal, perStudent, billing })}
                  className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-3 px-4 text-sm font-bold transition cursor-pointer ${
                    tier.highlight
                      ? 'bg-indigo-700 text-white hover:bg-indigo-800 shadow-sm'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {tier.cta} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )
          })}
        </div>

        {/* Standalone Land-and-Expand Wedge Card */}
        <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
              <Layers className="h-3.5 w-3.5" /> Low-Risk Land-and-Expand Wedge
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Not ready to switch your full ERP yet? Start with Admissions CRM for <span className="text-indigo-800 tabular-nums">₹19,999 / yr flat.</span>
            </h3>
            <p className="text-sm text-slate-700">
              Keep Entab, Fedena, or Tally untouched right now. Capture every enquiry, automate WhatsApp drips, verify KYC, and convert more seats — then flip one switch in April to activate the full School OS.
            </p>
          </div>
          <button
            onClick={() => onSelectPlan({ tier: 'Admissions CRM Wedge', annualTotal: 19999, perStudent: 0, billing: 'annual' })}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white hover:bg-amber-700 transition cursor-pointer"
          >
            Claim ₹19,999 Wedge <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Secondary Revenue / Optional Pass-Through Transparency */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <button
            onClick={() => setShowAddons(!showAddons)}
            className="w-full flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200 text-left cursor-pointer"
          >
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" /> Complete Cost Transparency — Optional Add-Ons & Pass-Throughs
              </h3>
              <p className="text-xs text-slate-500">Everything you could possibly pay outside your annual SaaS subscription</p>
            </div>
            <span className="text-xs font-bold text-indigo-700">{showAddons ? 'Hide' : 'Show'}</span>
          </button>

          {showAddons && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50/60 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3">Component</th>
                    <th className="px-6 py-3">Model</th>
                    <th className="px-6 py-3">Pricing</th>
                    <th className="px-6 py-3">How It Works</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ADDONS_TABLE.map((row) => (
                    <tr key={row.item} className="hover:bg-slate-50">
                      <td className="px-6 py-3.5 font-semibold text-slate-900 whitespace-nowrap">{row.item}</td>
                      <td className="px-6 py-3.5">
                        <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 whitespace-nowrap">
                          {row.model}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 font-bold text-indigo-800 whitespace-nowrap">{row.cost}</td>
                      <td className="px-6 py-3.5 text-slate-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <p className="text-center text-[11px] text-slate-500">
          *All prices exclude 18% GST. UPI 0% MDR applies per prevailing RBI/NPCI framework; credit cards & EMI carry standard gateway charges.
        </p>
      </div>
    </section>
  )
}
