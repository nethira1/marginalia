import QuoteCard from './QuoteCard'
import { useJournal } from '../context/JournalContext'

export default function QuoteVault({ activeTag = 'All entries', search = '' }) {
  const { entries } = useJournal()

  const withNotes = entries.filter((e) => (e.notes ?? '').trim().length > 0)

  const filtered = withNotes.filter((e) => {
    const matchesTag =
      activeTag === 'All entries' ||
      (activeTag === 'Books' && e.type === 'book') ||
      (activeTag === 'Podcasts' && e.type === 'podcast')
    const term = search.toLowerCase()
    const matchesSearch =
      !term || e.notes.toLowerCase().includes(term) || e.title.toLowerCase().includes(term)
    return matchesTag && matchesSearch
  })

  if (withNotes.length === 0) {
    return (
      <div className="max-w-container-max mx-auto py-24 text-center text-on-surface-variant opacity-70">
        <span className="material-symbols-outlined text-5xl mb-4 block">format_quote</span>
        <p className="text-body-lg font-body-lg">No reflections yet.</p>
        <p className="text-body-md mt-1">
          Add a note when you log an entry and it'll show up here.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-container-max mx-auto masonry-grid pb-stack-lg">
      {filtered.length === 0 ? (
        <div className="col-span-full py-24 text-center text-on-surface-variant opacity-60">
          <span className="material-symbols-outlined text-5xl mb-4 block">search_off</span>
          <p className="text-body-lg font-body-lg">Nothing matches your search.</p>
        </div>
      ) : (
        filtered.map((e) => <QuoteCard key={e.id} entry={e} />)
      )}
    </div>
  )
}
