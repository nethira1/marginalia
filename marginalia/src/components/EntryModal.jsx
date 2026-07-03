import { useState } from 'react'
import { useJournal } from '../context/JournalContext'

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export default function EntryModal({ isOpen, onClose }) {
  const { addEntry } = useJournal()
  const [type, setType] = useState('book')
  const [title, setTitle] = useState('')
  const [moodBefore, setMoodBefore] = useState(5)
  const [moodAfter, setMoodAfter] = useState(5)
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  if (!isOpen) return null

  function reset() {
    setType('book')
    setTitle('')
    setMoodBefore(5)
    setMoodAfter(5)
    setNotes('')
    setError('')
  }

  function handleClose() {
    reset()
    onClose()
  }

  async function handleSave() {
    if (!title.trim()) {
      setError('Give it a title before saving.')
      return
    }
    setSaving(true)
    try {
      await addEntry({
        id: crypto.randomUUID(),
        type,
        title: title.trim(),
        moodBefore: Number(moodBefore),
        moodAfter: Number(moodAfter),
        notes: notes.trim(),
        date: todayISO(),
      })
      reset()
      onClose()
    } catch (e) {
      setError('Could not save that entry. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
    >
      <div className="bg-background w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-headline-md font-headline-md text-on-surface italic">
              New Journal Entry
            </h3>
            <button
              onClick={handleClose}
              className="text-outline hover:text-on-surface transition-colors"
              aria-label="Close"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Book / Podcast Toggle */}
          <div className="flex bg-surface-container-low p-1 rounded-full mb-8">
            <button
              type="button"
              onClick={() => setType('book')}
              className={`flex-1 py-2 rounded-full text-label-sm font-bold transition-all ${
                type === 'book'
                  ? 'bg-white shadow-sm text-primary'
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              Book
            </button>
            <button
              type="button"
              onClick={() => setType('podcast')}
              className={`flex-1 py-2 rounded-full text-label-sm font-bold transition-all ${
                type === 'podcast'
                  ? 'bg-white shadow-sm text-primary'
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              Podcast
            </button>
          </div>

          {/* Fields */}
          <div className="space-y-8">
            {/* Title */}
            <div className="relative">
              <label className="text-label-sm text-outline uppercase tracking-widest mb-1 block">
                Title of work
              </label>
              <input
                className="w-full bg-transparent border-b border-outline-variant focus:border-primary border-t-0 border-x-0 px-0 py-2 text-body-lg placeholder:text-outline-variant focus:ring-0 focus:outline-none"
                placeholder="What are you consuming?"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Mood Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-label-sm text-outline uppercase tracking-widest mb-4 block">
                  Mood before ({moodBefore})
                </label>
                <input
                  className="w-full h-1 bg-surface-container-high rounded-lg appearance-none cursor-pointer"
                  max="10"
                  min="1"
                  type="range"
                  value={moodBefore}
                  onChange={(e) => setMoodBefore(e.target.value)}
                />
                <div className="flex justify-between mt-2 text-[12px] text-outline">
                  <span>Gloomy</span>
                  <span>Bright</span>
                </div>
              </div>
              <div>
                <label className="text-label-sm text-outline uppercase tracking-widest mb-4 block">
                  Mood after ({moodAfter})
                </label>
                <input
                  className="w-full h-1 bg-surface-container-high rounded-lg appearance-none cursor-pointer"
                  max="10"
                  min="1"
                  type="range"
                  value={moodAfter}
                  onChange={(e) => setMoodAfter(e.target.value)}
                />
                <div className="flex justify-between mt-2 text-[12px] text-outline">
                  <span>Neutral</span>
                  <span>Inspired</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="text-label-sm text-outline uppercase tracking-widest mb-1 block">
                Personal resonance
              </label>
              <textarea
                className="w-full bg-transparent border-b border-outline-variant focus:border-primary border-t-0 border-x-0 px-0 py-2 text-body-md placeholder:text-outline-variant focus:ring-0 focus:outline-none min-h-[100px] resize-none"
                placeholder="Write your initial thoughts, or a line worth remembering..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="mt-4 text-[13px] text-error">{error}</p>}

          {/* Actions */}
          <div className="mt-10 flex gap-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-primary text-on-primary py-4 rounded-xl font-bold shadow-md hover:opacity-90 active:scale-95 transition-all disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save entry'}
            </button>
            <button
              onClick={handleClose}
              className="px-6 border border-outline-variant rounded-xl text-on-surface-variant hover:bg-surface-container transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
