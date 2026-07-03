import { Link } from 'react-router-dom'
import { useJournal } from '../context/JournalContext'

export default function QuotesVault() {
  const { entries } = useJournal()
  const withNotes = entries.filter((e) => (e.notes ?? '').trim().length > 0).slice(0, 3)

  return (
    <div className="md:col-span-12 mt-stack-md">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-headline-md font-headline-md text-on-surface">Recent reflections</h3>
        <Link to="/quotes" className="text-label-sm font-label-sm text-primary">
          View all
        </Link>
      </div>

      {withNotes.length === 0 ? (
        <p className="text-body-md text-on-surface-variant">
          Add a note next time you log an entry and it'll appear here.
        </p>
      ) : (
        <div className="flex gap-6 overflow-x-auto pb-6 snap-x">
          {withNotes.map((e) => (
            <div
              key={e.id}
              className="min-w-[320px] md:min-w-[400px] snap-center bg-surface-container-low p-8 rounded-2xl border-l-4 border-primary shadow-sm italic flex-shrink-0"
            >
              <p className="text-body-lg font-body-lg text-on-surface mb-6 leading-relaxed line-clamp-4">
                "{e.notes}"
              </p>
              <div className="flex items-center gap-3 not-italic">
                <div className="w-10 h-10 rounded-full bg-outline-variant flex-shrink-0 flex items-center justify-center text-[11px] font-bold text-on-surface">
                  {e.type === 'book' ? '📖' : '🎧'}
                </div>
                <div>
                  <p className="text-label-sm font-label-sm text-on-surface">{e.title}</p>
                  <p className="text-label-sm font-label-sm text-outline">{e.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
