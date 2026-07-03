import { NavLink } from 'react-router-dom'
import { useJournal, calcStreak, initials } from '../context/JournalContext'

const navItems = [
  { to: '/', icon: 'home', label: 'Home', end: true },
  { to: '/journal', icon: 'menu_book', label: 'Journal' },
  { to: '/analytics', icon: 'analytics', label: 'Analytics' },
  { to: '/quotes', icon: 'format_quote', label: 'Reflections' },
  { to: '/settings', icon: 'settings', label: 'Settings' },
]

export default function Sidebar({ onNewEntry }) {
  const { entries } = useJournal()
  const streak = calcStreak(entries)
  const name = 'Reader'

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant flex flex-col py-stack-md px-4 z-40 hidden md:flex">
      {/* Logo + User */}
      <div className="mb-10 px-2">
        <h1 className="text-headline-md font-headline-md text-primary italic">Marginalia</h1>
        <div className="mt-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center overflow-hidden flex-shrink-0">
            <span className="text-label-sm font-bold text-on-primary-fixed">{initials(name)}</span>
          </div>
          <div>
            <p className="text-label-sm font-label-sm text-primary uppercase tracking-wider">My library</p>
            <p className="text-body-md font-body-md text-on-surface-variant">
              {streak > 0 ? `${streak}-day streak` : 'No streak yet'}
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-2">
        {navItems.map(({ to, icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive
                ? 'flex items-center gap-3 px-4 py-3 text-primary font-bold transition-transform translate-x-1'
                : 'flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high transition-all duration-300 rounded-lg'
            }
          >
            <span className="material-symbols-outlined">{icon}</span>
            <span className="text-label-sm font-label-sm">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* CTA */}
      <button
        onClick={onNewEntry}
        className="mt-auto bg-primary text-on-primary py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-95"
      >
        <span className="material-symbols-outlined">add</span>
        <span className="font-bold">New entry</span>
      </button>
    </aside>
  )
}
