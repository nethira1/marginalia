import { useState } from 'react'
import Topbar from '../components/Topbar'
import AnalyticsGraph from '../components/AnalyticsGraph'
import InsightCards from '../components/InsightCards'

const RANGES = ['Last 30 Days', 'Last 6 Months', 'All Time']

export default function Analytics() {
  const [range, setRange] = useState('Last 6 Months')

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-40 bg-background/60 backdrop-blur-md px-gutter py-6 max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in-up"
        style={{ animationDelay: '0.2s' }}
      >
        <div>
          <h1 className="font-headline-md text-headline-md text-on-surface">
            Analytics &amp; Insights
          </h1>
          <p className="text-label-sm font-label-sm text-on-surface-variant mt-1">
            Understanding your emotional resonance
          </p>
        </div>

        {/* Range picker */}
        <div className="flex items-center gap-2 bg-surface-container px-3 py-1.5 rounded-full border border-outline-variant hover:border-primary/30 transition-colors group">
          <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:text-primary transition-colors">
            calendar_today
          </span>
          <select
            className="bg-transparent border-none text-label-sm font-label-sm focus:ring-0 cursor-pointer text-on-surface focus:outline-none"
            value={range}
            onChange={(e) => setRange(e.target.value)}
          >
            {RANGES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* ── Content ────────────────────────────────────────────────── */}
      <div className="px-gutter max-w-container-max mx-auto space-y-stack-md mt-stack-md">
        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Full-width correlation graph */}
          <AnalyticsGraph />

          {/* Three metric cards */}
          <InsightCards />
        </div>
      </div>
    </>
  )
}
