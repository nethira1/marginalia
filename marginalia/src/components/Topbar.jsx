import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { initials } from '../context/JournalContext'

export default function Topbar() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (search.trim()) navigate(`/journal?q=${encodeURIComponent(search.trim())}`)
  }

  return (
    <header className="flex justify-between items-center w-full px-gutter py-4 max-w-container-max mx-auto sticky top-0 bg-background/80 backdrop-blur-md z-30">
      <div className="flex items-center gap-4">
        {/* Mobile logo */}
        <span className="text-headline-md font-headline-md text-primary italic md:hidden">M.</span>
        {/* Search */}
        <form onSubmit={handleSubmit} className="relative hidden sm:block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[20px]">
            search
          </span>
          <input
            className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-label-sm w-64 focus:ring-1 focus:ring-primary"
            placeholder="Search your entries..."
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>
      </div>

      <div className="flex items-center gap-6">
        <NavLinkSettings />
        <div className="w-8 h-8 rounded-full bg-secondary-container overflow-hidden border border-outline-variant flex items-center justify-center">
          <span className="text-[11px] font-bold text-on-secondary-container">{initials('Reader')}</span>
        </div>
      </div>
    </header>
  )
}

function NavLinkSettings() {
  const navigate = useNavigate()
  return (
    <button
      onClick={() => navigate('/settings')}
      className="text-on-surface-variant hover:text-primary transition-colors"
      aria-label="Settings"
    >
      <span className="material-symbols-outlined">settings</span>
    </button>
  )
}
