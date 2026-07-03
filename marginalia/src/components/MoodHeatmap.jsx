import { useMemo } from 'react'
import { useJournal } from '../context/JournalContext'

const MONTHS = 6
const COLS_PER_MONTH = 4
const TOTAL_COLS = MONTHS * COLS_PER_MONTH

function cellClass(avgMood) {
  if (avgMood == null) return 'bg-surface-container-high'
  if (avgMood >= 8) return 'bg-primary'
  if (avgMood >= 6) return 'bg-primary-container'
  if (avgMood >= 4) return 'bg-primary-fixed'
  return 'bg-primary-fixed-dim'
}

function isoDate(d) {
  return d.toISOString().slice(0, 10)
}

export default function MoodHeatmap() {
  const { entries } = useJournal()

  const { columns, insight } = useMemo(() => {
    const byDate = {}
    for (const e of entries) {
      if (!byDate[e.date]) byDate[e.date] = []
      byDate[e.date].push(e)
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const totalDays = TOTAL_COLS * 7
    const start = new Date(today)
    start.setDate(start.getDate() - (totalDays - 1))
    start.setDate(start.getDate() - start.getDay())

    const cols = []
    const cursor = new Date(start)
    for (let c = 0; c < TOTAL_COLS; c++) {
      const rows = []
      for (let r = 0; r < 7; r++) {
        const key = isoDate(cursor)
        const dayEntries = byDate[key]
        const avg = dayEntries
          ? dayEntries.reduce((s, e) => s + (e.moodAfter ?? 0), 0) / dayEntries.length
          : null
        const future = cursor > today
        rows.push({ key, cls: future ? 'bg-transparent' : cellClass(avg), count: dayEntries?.length ?? 0 })
        cursor.setDate(cursor.getDate() + 1)
      }
      cols.push(rows)
    }

    // Simple, honest insight: which weekday has the best average mood, if enough data
    let bestDayInsight = null
    if (entries.length >= 5) {
      const byWeekday = Array.from({ length: 7 }, () => [])
      for (const e of entries) {
        const d = new Date(`${e.date}T00:00:00`)
        byWeekday[d.getDay()].push(e.moodAfter ?? 0)
      }
      const labels = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays']
      let bestIdx = -1
      let bestAvg = -Infinity
      byWeekday.forEach((arr, i) => {
        if (arr.length === 0) return
        const avg = arr.reduce((s, v) => s + v, 0) / arr.length
        if (avg > bestAvg) {
          bestAvg = avg
          bestIdx = i
        }
      })
      if (bestIdx >= 0) bestDayInsight = `Your mood after reading tends to peak on ${labels[bestIdx]}.`
    }

    return { columns: cols, insight: bestDayInsight }
  }, [entries])

  return (
    <div className="md:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-headline-md font-headline-md text-on-surface">Emotional resonance</h3>
        <div className="flex gap-2 items-center text-label-sm text-outline">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="contribution-cell bg-surface-container-high" />
            <div className="contribution-cell bg-primary-fixed-dim" />
            <div className="contribution-cell bg-primary-fixed" />
            <div className="contribution-cell bg-primary-container" />
            <div className="contribution-cell bg-primary" />
          </div>
          <span>More</span>
        </div>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-1 min-w-[700px]">
          {columns.map((rows, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-1">
              {rows.map(({ key, cls, count }) => (
                <div key={key} className={`contribution-cell ${cls}`} title={count ? `${key} — ${count} entr${count > 1 ? 'ies' : 'y'}` : key} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-label-sm font-label-sm text-on-surface-variant flex items-center gap-2">
        <span className="material-symbols-outlined text-[16px]">info</span>
        {insight ?? (entries.length === 0
          ? 'Log a few entries and this fills in with your own pattern.'
          : 'Keep logging — patterns show up after about five entries.')}
      </p>
    </div>
  )
}
