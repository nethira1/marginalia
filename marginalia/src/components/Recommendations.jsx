import { useMemo } from 'react'
import { useJournal } from '../context/JournalContext'

const COVER_COLORS = [
  'bg-primary-container text-on-primary-container',
  'bg-secondary-container text-on-secondary-container',
  'bg-tertiary-fixed text-on-tertiary-fixed-variant',
  'bg-surface-container-high text-on-surface-variant',
]

function coverClass(i) {
  return COVER_COLORS[i % COVER_COLORS.length]
}

export default function Recommendations() {
  const { entries } = useJournal()

  const topLifts = useMemo(() => {
    return entries
      .filter((e) => typeof e.moodBefore === 'number' && typeof e.moodAfter === 'number')
      .map((e) => ({ ...e, lift: e.moodAfter - e.moodBefore }))
      .filter((e) => e.lift > 0)
      .sort((a, b) => b.lift - a.lift)
      .slice(0, 5)
  }, [entries])

  return (
    <div className="md:col-span-12 mt-4">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-headline-md font-headline-md text-on-surface">
          Worth revisiting
        </h3>
      </div>

      {topLifts.length === 0 ? (
        <p className="text-body-md text-on-surface-variant py-8">
          {entries.length === 0
            ? 'Once you log entries with a mood before and after, the ones that lifted you most will show up here.'
            : 'None of your entries show a mood lift yet — that changes as you keep logging.'}
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {topLifts.map((rec, i) => (
            <div key={rec.id} className="group cursor-pointer">
              <div
                className={`aspect-[2/3] rounded-lg overflow-hidden mb-3 border border-outline-variant shadow-sm group-hover:-translate-y-1 transition-transform duration-300 flex items-center justify-center p-4 text-center ${coverClass(i)}`}
              >
                <span className="font-headline-md text-headline-md leading-tight">{rec.title}</span>
              </div>
              <h4 className="text-body-md font-body-md text-on-surface leading-tight">{rec.title}</h4>
              <p className="text-label-sm font-label-sm text-outline">
                +{rec.lift} mood · {rec.type}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
