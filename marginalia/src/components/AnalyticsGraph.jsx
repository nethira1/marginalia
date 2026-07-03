import { useEffect, useMemo, useRef } from 'react'
import { useJournal, byMonth } from '../context/JournalContext'

const VB_W = 1000
const VB_H = 256
const PAD = 12

function toPath(points) {
  if (points.length === 0) return ''
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ')
}

export default function AnalyticsGraph() {
  const { entries } = useJournal()
  const moodPathRef = useRef(null)
  const countPathRef = useRef(null)

  const { moodPath, countPath, moodFill, points, labels, hasData } = useMemo(() => {
    const grouped = byMonth(entries)
    if (grouped.length === 0) {
      return { moodPath: '', countPath: '', moodFill: '', points: [], labels: [], hasData: false }
    }

    const n = grouped.length
    const xStep = n > 1 ? (VB_W - PAD * 2) / (n - 1) : 0
    const maxCount = Math.max(...grouped.map(([, es]) => es.length), 1)

    const moodPts = []
    const countPts = []
    const lbls = []

    grouped.forEach(([month, monthEntries], i) => {
      const x = PAD + xStep * i
      const withMood = monthEntries.filter((e) => typeof e.moodAfter === 'number')
      const avgMood = withMood.length
        ? withMood.reduce((s, e) => s + e.moodAfter, 0) / withMood.length
        : 5
      const y = VB_H - PAD - ((avgMood - 1) / 9) * (VB_H - PAD * 2)
      const yCount = VB_H - PAD - (monthEntries.length / maxCount) * (VB_H - PAD * 2) * 0.7
      moodPts.push([x, y])
      countPts.push([x, yCount])
      const d = new Date(`${month}-01T00:00:00`)
      lbls.push(d.toLocaleDateString(undefined, { month: 'short' }))
    })

    const fillPath = `${toPath(moodPts)} L${moodPts[moodPts.length - 1][0]},${VB_H} L${moodPts[0][0]},${VB_H} Z`

    return {
      moodPath: toPath(moodPts),
      countPath: toPath(countPts),
      moodFill: fillPath,
      points: moodPts,
      labels: lbls,
      hasData: true,
    }
  }, [entries])

  useEffect(() => {
    const animate = (el, delay) => {
      if (!el) return
      const length = el.getTotalLength?.() ?? 2000
      el.style.strokeDasharray = length
      el.style.strokeDashoffset = length
      el.style.opacity = 0
      el.style.transition = 'none'
      void el.getBoundingClientRect()
      el.style.transition = `stroke-dashoffset 2s ease-out ${delay}s, opacity 0.4s ease-out ${delay}s`
      el.style.strokeDashoffset = 0
      el.style.opacity = 1
    }
    animate(moodPathRef.current, 0.8)
    animate(countPathRef.current, 1.0)
  }, [moodPath, countPath])

  return (
    <section
      className="lg:col-span-12 bg-surface-container-lowest/80 backdrop-blur-sm p-gutter rounded-xl border border-outline-variant editorial-shadow relative overflow-hidden transition-all duration-500 hover:-translate-y-1 animate-fade-in-up"
      style={{ animationDelay: '0.4s' }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            Long-term correlation
          </h2>
          <p className="text-body-md text-on-surface-variant">
            Entries logged vs. average mood, by month
          </p>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-label-sm font-label-sm">Mood</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-secondary" />
            <span className="text-label-sm font-label-sm">Entries</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 w-full relative">
        {!hasData ? (
          <div className="absolute inset-0 flex items-center justify-center text-on-surface-variant text-body-md">
            No entries yet — this fills in as you log books and podcasts.
          </div>
        ) : (
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox={`0 0 ${VB_W} ${VB_H}`}>
            {[64, 128, 192].map((y) => (
              <line key={y} x1="0" y1={y} x2={VB_W} y2={y} stroke="#1b1c19" strokeOpacity="0.06" strokeWidth="1" />
            ))}

            <defs>
              <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#884531" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#884531" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path d={moodFill} fill="url(#moodGrad)" />
            <path ref={moodPathRef} className="chart-path" d={moodPath} fill="none" stroke="#884531" strokeLinecap="round" strokeWidth="3" />
            <path ref={countPathRef} className="chart-path" d={countPath} fill="none" stroke="#54634d" strokeDasharray="8,4" strokeWidth="2" />

            {points.map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4" fill="#884531" opacity="0.85" />
            ))}

            {labels.map((m, i) => {
              const x = points[i]?.[0] ?? 0
              return (
                <text
                  key={`${m}-${i}`}
                  x={x}
                  y={VB_H - 8}
                  fill="#86736d"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                  textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}
                >
                  {m}
                </text>
              )
            })}
          </svg>
        )}
      </div>
    </section>
  )
}
