import { useState } from 'react'

const SPAN_CLASS = {
  normal: 'masonry-item',
  tall: 'masonry-item masonry-item-tall',
  short: 'masonry-item masonry-item-short',
}

function sizeFor(text) {
  if (text.length > 220) return 'tall'
  if (text.length < 90) return 'short'
  return 'normal'
}

function timeAgo(dateStr) {
  const then = new Date(`${dateStr}T00:00:00`)
  const days = Math.round((Date.now() - then.getTime()) / 86400000)
  if (days <= 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.round(days / 7)} week${Math.round(days / 7) > 1 ? 's' : ''} ago`
  return `${Math.round(days / 30)} month${Math.round(days / 30) > 1 ? 's' : ''} ago`
}

export default function QuoteCard({ entry }) {
  const [copied, setCopied] = useState(false)
  const size = sizeFor(entry.notes)
  const stars = entry.moodAfter ? Math.round((entry.moodAfter / 10) * 5) : 0

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(entry.notes)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard not available, fail silently
    }
  }

  return (
    <article className={`${SPAN_CLASS[size]} group`}>
      <div className="quote-card h-full flex flex-col p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30">
        <span className="material-symbols-outlined text-primary-container/40 text-6xl leading-none -ml-4 mb-2">
          format_quote
        </span>

        <blockquote className="flex-1">
          <p className="text-headline-md font-headline-md italic text-on-background leading-relaxed">
            {entry.notes}
          </p>
        </blockquote>

        <div className="mt-8 pt-6 border-t border-outline-variant/20">
          <cite className="not-italic block">
            <span className="text-label-sm font-label-sm text-primary block uppercase tracking-wider mb-1">
              {entry.title}
            </span>
            <span className="text-body-md font-body-md text-on-surface-variant opacity-60 italic">
              {entry.type === 'book' ? 'Book' : 'Podcast'}
            </span>
          </cite>

          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  className={`material-symbols-outlined text-lg ${i < stars ? 'text-primary' : 'text-outline-variant'}`}
                  style={i < stars ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  star
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-label-sm">
                {entry.type === 'book' ? 'Book' : 'Podcast'}
              </span>
              <span className="text-[11px] text-on-surface-variant opacity-50">{timeAgo(entry.date)}</span>
            </div>
          </div>

          <div className="flex gap-3 mt-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-[11px] font-label-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">
                {copied ? 'check' : 'content_copy'}
              </span>
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
