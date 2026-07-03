import { useJournal, moodImprovementPct } from '../context/JournalContext'

export default function AnalyticsCards() {
  const { entries } = useJournal()
  const books = entries.filter((e) => e.type === 'book').length
  const podcasts = entries.filter((e) => e.type === 'podcast').length
  const improvement = moodImprovementPct(entries)

  return (
    <div className="md:col-span-5 grid grid-cols-2 gap-6">
      {/* Books logged */}
      <div className="bg-secondary-container p-6 rounded-xl flex flex-col justify-between">
        <span className="material-symbols-outlined text-on-secondary-container">menu_book</span>
        <div>
          <p className="text-display-lg font-display-lg text-on-secondary-container">{books}</p>
          <p className="text-label-sm font-label-sm text-on-secondary-container uppercase">
            Books logged
          </p>
        </div>
      </div>

      {/* Podcasts logged */}
      <div className="bg-surface-container-high p-6 rounded-xl flex flex-col justify-between">
        <span className="material-symbols-outlined text-on-surface-variant">podcasts</span>
        <div>
          <p className="text-display-lg font-display-lg text-on-surface">{podcasts}</p>
          <p className="text-label-sm font-label-sm text-on-surface-variant uppercase">
            Podcasts logged
          </p>
        </div>
      </div>

      {/* Mood Improvement (full width) */}
      <div className="col-span-2 bg-primary-fixed p-6 rounded-xl flex items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
          <span className="material-symbols-outlined text-[32px]">
            {improvement == null ? 'help' : improvement >= 0 ? 'trending_up' : 'trending_down'}
          </span>
        </div>
        <div>
          <p className="text-headline-md font-headline-md text-on-primary-fixed">
            {improvement == null ? '—' : `${improvement >= 0 ? '+' : ''}${improvement.toFixed(0)}%`}
          </p>
          <p className="text-body-md font-body-md text-on-primary-fixed-variant">
            {improvement == null ? 'Log before/after mood to see this' : 'Avg. mood improvement'}
          </p>
        </div>
      </div>
    </div>
  )
}
