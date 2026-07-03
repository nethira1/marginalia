import { useJournal, avgMood, sentimentLabel } from '../context/JournalContext'

export default function InsightCards() {
  const { entries } = useJournal()
  const total = entries.length
  const avg = avgMood(entries, 'moodAfter')
  const books = entries.filter((e) => e.type === 'book').length
  const podcasts = entries.filter((e) => e.type === 'podcast').length
  const topFormat = books === podcasts ? 'Even split' : books > podcasts ? 'Books' : 'Podcasts'

  const cards = [
    {
      id: 'reflections',
      icon: 'edit_note',
      iconBg: 'bg-primary-fixed',
      iconColor: 'text-primary',
      label: 'Total entries',
      value: String(total),
      delay: '0.5s',
    },
    {
      id: 'sentiment',
      icon: 'favorite',
      iconBg: 'bg-tertiary-fixed',
      iconColor: 'text-tertiary',
      label: 'Avg. sentiment',
      value: sentimentLabel(avg),
      delay: '0.6s',
    },
    {
      id: 'toptag',
      icon: 'auto_awesome',
      iconBg: 'bg-secondary-fixed',
      iconColor: 'text-secondary',
      label: 'Top format',
      value: total === 0 ? '—' : `${topFormat} (${Math.max(books, podcasts)})`,
      delay: '0.7s',
    },
  ]

  return (
    <>
      {cards.map((c) => (
        <div
          key={c.id}
          className="lg:col-span-4 bg-surface-container-lowest/80 backdrop-blur-sm p-6 rounded-xl border border-outline-variant editorial-shadow hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
          style={{ animationDelay: c.delay }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className={`material-symbols-outlined ${c.iconColor} ${c.iconBg} p-2 rounded-lg`}>
              {c.icon}
            </span>
          </div>

          <p className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">
            {c.label}
          </p>

          <h3 className="font-headline-md text-headline-md text-on-surface mt-1">{c.value}</h3>
        </div>
      ))}
    </>
  )
}
