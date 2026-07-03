import { useMemo } from 'react'
import { useJournal, avgMood } from '../context/JournalContext'

export default function AIReflection() {
  const { entries } = useJournal()

  const message = useMemo(() => {
    const books = entries.filter((e) => e.type === 'book')
    const podcasts = entries.filter((e) => e.type === 'podcast')

    if (books.length < 3 || podcasts.length < 3) {
      const needed = 3 - Math.min(books.length, podcasts.length)
      return {
        headline: 'Not enough data yet',
        body: `Log at least 3 books and 3 podcasts and this card will compare how each tends to leave you feeling. ${
          entries.length === 0 ? '' : `${needed > 0 ? `${needed} more of your least-logged type to go.` : ''}`
        }`,
      }
    }

    const bookAvg = avgMood(books, 'moodAfter')
    const podcastAvg = avgMood(podcasts, 'moodAfter')
    const better = bookAvg >= podcastAvg ? 'books' : 'podcasts'
    const diff = Math.abs(bookAvg - podcastAvg).toFixed(1)

    return {
      headline: 'Reflective insight',
      body: `Your average mood after ${better} is ${diff} points higher than after ${
        better === 'books' ? 'podcasts' : 'books'
      } (${bookAvg.toFixed(1)} vs ${podcastAvg.toFixed(1)} out of 10). Worth leaning into.`,
    }
  }, [entries])

  return (
    <div className="md:col-span-4 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-xl p-6 relative overflow-hidden flex flex-col justify-between">
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/20 blur-2xl pointer-events-none" />

      <div>
        <div className="bg-on-tertiary-fixed-variant/10 w-10 h-10 rounded-full flex items-center justify-center mb-4">
          <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
        </div>
        <h3 className="font-headline-md text-headline-md mb-2">{message.headline}</h3>
        <p className="font-body-md text-body-md opacity-90 leading-relaxed">{message.body}</p>
      </div>
    </div>
  )
}
