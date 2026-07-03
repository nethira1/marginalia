import { useMemo } from 'react'
import { useJournal, byMonth } from '../context/JournalContext'

const W = 400
const H = 150
const PAD = 10

function toPath(points) {
  if (points.length === 0) return ''
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ')
}

export default function MoodTrend() {
  const { entries } = useJournal()

  const { beforePath, afterPath, months, hasData } = useMemo(() => {
    const grouped = byMonth(entries)
    if (grouped.length === 0) return { beforePath: '', afterPath: '', months: [], hasData: false }

    const n = grouped.length
    const xStep = n > 1 ? (W - PAD * 2) / (n - 1) : 0

    const beforePts = []
    const afterPts = []
    const labels = []

    grouped.forEach(([month, monthEntries], i) => {
      const x = PAD + xStep * i
      const withBefore = monthEntries.filter((e) => typeof e.moodBefore === 'number')
      const withAfter = monthEntries.filter((e) => typeof e.moodAfter === 'number')
      const avgBefore = withBefore.length
        ? withBefore.reduce((s, e) => s + e.moodBefore, 0) / withBefore.length
        : 5
      const avgAfter = withAfter.length
        ? withAfter.reduce((s, e) => s + e.moodAfter, 0) / withAfter.length
        : 5
      // mood 1-10 -> y (10 = top, 1 = bottom), with padding
      const yBefore = H - PAD - ((avgBefore - 1) / 9) * (H - PAD * 2)
      const yAfter = H - PAD - ((avgAfter - 1) / 9) * (H - PAD * 2)
      beforePts.push([x, yBefore])
      afterPts.push([x, yAfter])
      const d = new Date(`${month}-01T00:00:00`)
      labels.push(d.toLocaleDateString(undefined, { month: 'short' }))
    })

    return { beforePath: toPath(beforePts), afterPath: toPath(afterPts), months: labels, hasData: true }
  }, [entries])

  return (
    <div className="md:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
      <h3 className="text-headline-md font-headline-md text-on-surface mb-6">
        Before vs after mood, by month
      </h3>

      {!hasData ? (
        <p className="text-body-md text-on-surface-variant py-16 text-center">
          No entries yet — log a book or podcast to see your mood shift here.
        </p>
      ) : (
        <div className="h-64 relative">
          <svg className="w-full h-full line-chart-svg" viewBox={`0 0 ${W} ${H}`}>
            <path d={beforePath} fill="none" opacity="0.4" stroke="#54634d" strokeDasharray="4" strokeWidth="2" />
            <path d={afterPath} fill="none" stroke="#884531" strokeWidth="3" />
          </svg>
          <div className="flex justify-between mt-4 text-label-sm text-outline">
            {months.map((m, i) => (
              <span key={`${m}-${i}`}>{m}</span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 flex gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-1 bg-secondary rounded-full opacity-40" />
          <span className="text-label-sm text-on-surface-variant">Before</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-1 bg-primary rounded-full" />
          <span className="text-label-sm text-on-surface-variant">After</span>
        </div>
      </div>
    </div>
  )
}
