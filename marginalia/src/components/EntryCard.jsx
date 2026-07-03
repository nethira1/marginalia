const FILLED_STAR = { fontVariationSettings: "'FILL' 1" }

const COVER_COLORS = [
  'bg-primary-container text-on-primary-container',
  'bg-secondary-container text-on-secondary-container',
  'bg-tertiary-fixed text-on-tertiary-fixed-variant',
]

function coverClass(seed) {
  const idx = seed.split('').reduce((s, c) => s + c.charCodeAt(0), 0) % COVER_COLORS.length
  return COVER_COLORS[idx]
}

function moodMeta(score) {
  if (score == null) return { emoji: '—', label: 'N/A' }
  if (score <= 2) return { emoji: '😔', label: 'Sad' }
  if (score <= 4) return { emoji: '😐', label: 'Flat' }
  if (score <= 6) return { emoji: '🙂', label: 'Fine' }
  if (score <= 8) return { emoji: '✨', label: 'Inspired' }
  return { emoji: '🔥', label: 'Energized' }
}

export default function EntryCard({ entry, onDelete }) {
  const { title, date, type, moodBefore, moodAfter, notes } = entry
  const stars = moodAfter ? Math.round((moodAfter / 10) * 5) : 0
  const before = moodMeta(moodBefore)
  const after = moodMeta(moodAfter)

  return (
    <div className="editorial-shadow bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 flex flex-col md:flex-row gap-6 hover:-translate-y-1 transition-transform">
      {/* Cover */}
      <div className={`w-24 h-32 flex-shrink-0 rounded-lg overflow-hidden border border-outline-variant/20 shadow-sm flex items-center justify-center p-2 text-center ${coverClass(title)}`}>
        <span className="font-headline-md text-[13px] leading-tight">{title}</span>
      </div>

      {/* Content */}
      <div className="flex-1">
        {/* Title row */}
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-surface">{title}</h3>
            <p className="text-label-sm font-label-sm text-secondary">
              {date} • {type === 'book' ? 'Book' : 'Podcast'}
            </p>
          </div>
          {/* Stars derived from mood after */}
          <div className="flex gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={`material-symbols-outlined text-[18px] ${i < stars ? 'text-primary' : 'text-outline-variant'}`}
                style={i < stars ? FILLED_STAR : {}}
              >
                star
              </span>
            ))}
          </div>
        </div>

        {/* Mood shift */}
        <div className="flex items-center gap-4 py-3 mb-3 border-y border-outline-variant/20">
          <span className="text-label-sm font-label-sm text-on-surface-variant uppercase">
            Mood shift
          </span>
          <div className="flex items-center gap-3 flex-1 px-4">
            <div className="text-center">
              <div className="text-[20px]">{before.emoji}</div>
              <p className="text-[10px] text-on-surface-variant font-label-sm">{before.label}</p>
            </div>
            <div className="flex-1 h-0.5 bg-gradient-to-r from-secondary-container via-primary-container to-tertiary-container relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 rounded-full bg-tertiary" />
            </div>
            <div className="text-center">
              <div className="text-[20px]">{after.emoji}</div>
              <p className="text-[10px] text-on-surface-variant font-label-sm">{after.label}</p>
            </div>
          </div>
        </div>

        {/* Notes */}
        {notes && (
          <p className="text-body-md font-body-md text-on-surface-variant line-clamp-2 mb-4 italic">
            {notes}
          </p>
        )}

        <button
          onClick={() => onDelete(entry.id)}
          className="text-[12px] text-on-surface-variant hover:text-error transition-colors"
        >
          Delete entry
        </button>
      </div>
    </div>
  )
}
