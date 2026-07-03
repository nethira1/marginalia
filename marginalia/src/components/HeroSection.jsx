import { useJournal, calcStreak } from '../context/JournalContext'

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function HeroSection() {
  const { entries } = useJournal()
  const streak = calcStreak(entries)

  return (
    <section className="px-gutter max-w-container-max mx-auto pt-stack-md">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-display-lg font-display-lg text-on-surface mb-2">
            {greeting()}, Reader
          </h2>
          <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl">
            {entries.length === 0
              ? 'A mind needs books as a sword needs a whetstone, if it is to keep its edge. Log your first entry to start your streak.'
              : `"A mind needs books as a sword needs a whetstone, if it is to keep its edge." You've logged ${entries.length} entr${entries.length === 1 ? 'y' : 'ies'} so far.`}
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container border border-outline-variant px-6 py-4 rounded-xl text-center paper-stack">
            <span className="text-display-lg font-display-lg text-primary block leading-none">{streak}</span>
            <span className="text-label-sm font-label-sm text-outline uppercase tracking-widest">
              Day{streak === 1 ? '' : 's'} streak
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
