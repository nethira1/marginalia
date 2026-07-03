import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getAllEntries, putEntry, deleteEntry } from '../db'

const JournalContext = createContext(null)

export function JournalProvider({ children }) {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllEntries()
      .then(setEntries)
      .finally(() => setLoading(false))
  }, [])

  async function addEntry(entry) {
    await putEntry(entry)
    setEntries((prev) => [entry, ...prev].sort((a, b) => (a.date < b.date ? 1 : -1)))
  }

  async function removeEntry(id) {
    await deleteEntry(id)
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }

  const value = useMemo(() => ({ entries, loading, addEntry, removeEntry }), [entries, loading])

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>
}

export function useJournal() {
  const ctx = useContext(JournalContext)
  if (!ctx) throw new Error('useJournal must be used within a JournalProvider')
  return ctx
}

// ── Shared selectors ──────────────────────────────────────────────
// Kept here so every widget computes stats the same way instead of
// each component inventing its own (fake) numbers.

export function calcStreak(entries) {
  const dates = new Set(entries.map((e) => e.date))
  let streak = 0
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  while (dates.has(d.toISOString().slice(0, 10))) {
    streak += 1
    d.setDate(d.getDate() - 1)
  }
  return streak
}

export function avgMood(entries, key = 'moodAfter') {
  if (entries.length === 0) return null
  const sum = entries.reduce((s, e) => s + (e[key] ?? 0), 0)
  return sum / entries.length
}

export function moodImprovementPct(entries) {
  const withBoth = entries.filter((e) => typeof e.moodBefore === 'number' && typeof e.moodAfter === 'number')
  if (withBoth.length === 0) return null
  const before = avgMood(withBoth, 'moodBefore')
  const after = avgMood(withBoth, 'moodAfter')
  if (!before) return null
  return ((after - before) / before) * 100
}

export function byMonth(entries) {
  const map = {}
  for (const e of entries) {
    const month = e.date.slice(0, 7)
    if (!map[month]) map[month] = []
    map[month].push(e)
  }
  return Object.entries(map).sort(([a], [b]) => (a < b ? -1 : 1))
}

export function sentimentLabel(avg) {
  if (avg == null) return 'No data yet'
  if (avg < 3) return 'Struggling'
  if (avg < 5) return 'Neutral'
  if (avg < 7) return 'Content'
  if (avg < 9) return 'Grateful'
  return 'Joyful'
}

export function moodEmoji(score) {
  if (score == null) return { emoji: '—', label: 'N/A' }
  if (score <= 2) return { emoji: '😔', label: 'Sad' }
  if (score <= 4) return { emoji: '😐', label: 'Flat' }
  if (score <= 6) return { emoji: '🙂', label: 'Fine' }
  if (score <= 8) return { emoji: '✨', label: 'Inspired' }
  return { emoji: '🔥', label: 'Energized' }
}

export function initials(name) {
  if (!name) return '?'
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}
