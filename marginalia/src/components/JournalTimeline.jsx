import EntryCard from './EntryCard'
import { useJournal, byMonth } from '../context/JournalContext'

export default function JournalTimeline({ search = '' }) {
  const { entries, removeEntry } = useJournal()

  const term = search.trim().toLowerCase()
  const filtered = term
    ? entries.filter(
        (e) => e.title.toLowerCase().includes(term) || (e.notes ?? '').toLowerCase().includes(term)
      )
    : entries

  if (entries.length === 0) {
    return (
      <div className="text-center py-24 text-on-surface-variant">
        <span className="material-symbols-outlined text-5xl mb-4 block opacity-40">menu_book</span>
        <p className="text-body-lg font-body-lg">No entries yet.</p>
        <p className="text-body-md mt-1 opacity-70">Use "New entry" to log your first book or podcast.</p>
      </div>
    )
  }

  if (filtered.length === 0) {
    return (
      <div className="text-center py-24 text-on-surface-variant">
        <span className="material-symbols-outlined text-5xl mb-4 block opacity-40">search_off</span>
        <p className="text-body-lg font-body-lg">Nothing matches "{search}".</p>
      </div>
    )
  }

  const grouped = byMonth(filtered).sort(([a], [b]) => (a > b ? -1 : 1))

  return (
    <div className="relative pl-8 md:pl-12">
      <div className="absolute left-[3px] md:left-[7px] top-4 bottom-4 w-[2px] timeline-line" />

      {grouped.map(([month, monthEntries]) => {
        const label = new Date(`${month}-01T00:00:00`).toLocaleDateString(undefined, {
          month: 'long',
          year: 'numeric',
        })
        return (
          <div key={month}>
            <div className="relative mb-stack-md">
              <div className="absolute left-[-32px] md:left-[-46px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background z-10" />
              <span className="text-label-sm font-label-sm text-primary uppercase tracking-widest">
                {label}
              </span>
            </div>

            {monthEntries.map((entry) => (
              <div key={entry.id} className="relative mb-stack-lg group">
                <div className="absolute left-[-31px] md:left-[-45px] top-1.5 w-3 h-3 rounded-full bg-outline-variant group-hover:bg-primary transition-colors z-10" />
                <EntryCard entry={entry} onDelete={removeEntry} />
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}
