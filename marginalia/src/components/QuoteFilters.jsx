const TAGS = ['All entries', 'Books', 'Podcasts']

export default function QuoteFilters({ activeTag, onTagChange, search, onSearch }) {
  return (
    <header className="max-w-container-max mx-auto pt-stack-md pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <nav className="flex items-center gap-2 text-label-sm font-label-sm text-on-surface-variant opacity-60 mb-2">
            <span>Library</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary">Reflections</span>
          </nav>

          <h2 className="text-display-lg font-display-lg text-on-background">Reflections</h2>
          <p className="text-body-md font-body-md text-on-surface-variant mt-2 max-w-xl">
            The notes you've written after each book or podcast, all in one place.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-50">
              search
            </span>
            <input
              className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border-none rounded-full text-body-md focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/40 focus:outline-none"
              placeholder="Search your notes..."
              type="text"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Tags bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 custom-scrollbar">
        {TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => onTagChange(tag)}
            className={`px-5 py-2 rounded-full text-label-sm font-label-sm whitespace-nowrap transition-colors ${
              activeTag === tag
                ? 'bg-primary text-on-primary'
                : 'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </header>
  )
}
