import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import JournalTimeline from '../components/JournalTimeline'

export default function JournalHistory() {
  const [params] = useSearchParams()
  const [search, setSearch] = useState(params.get('q') ?? '')

  return (
    <>
      {/* TopAppBar — Journal page variant */}
      <header className="sticky top-0 z-40 bg-background flex justify-between items-center w-full px-gutter py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-6">
          <span className="text-headline-md font-headline-md text-primary italic">Marginalia</span>
          <div className="hidden lg:flex items-center bg-surface-container rounded-full px-4 py-2 w-64 border border-outline-variant/30 focus-within:border-primary transition-all">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
              search
            </span>
            <input
              className="bg-transparent border-none focus:ring-0 text-body-md font-body-md w-full p-0 focus:outline-none"
              placeholder="Search entries..."
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-gutter mt-stack-md pb-stack-lg">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-stack-lg">
          <div>
            <h2 className="font-headline-md text-display-lg text-on-surface mb-2">History</h2>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-md">
              Revisit the echoes of your past readings and the emotions they stirred within.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <JournalTimeline search={search} />
      </div>
    </>
  )
}
