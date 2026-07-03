/**
 * JournalPreferences — Theme selector, visibility radio, and reminder toggle.
 *
 * Props:
 *   theme, onTheme           : 'parchment' | 'light' | 'ink'
 *   visibility, onVisibility : 'private' | 'public'
 *   reminder, onReminder     : boolean
 */

const THEMES = [
  {
    id: 'parchment',
    label: 'Parchment',
    bg: 'bg-[#fbf9f4]',
    text: 'text-[#1b1c19]',
    hover: 'hover:bg-surface-container',
  },
  {
    id: 'light',
    label: 'Light',
    bg: 'bg-[#f5f3ee]',
    text: 'text-[#1b1c19]',
    hover: 'hover:bg-surface-container-high',
  },
  {
    id: 'ink',
    label: 'Ink',
    bg: 'bg-[#30312e]',
    text: 'text-[#f2f1ec]',
    hover: 'hover:opacity-90',
  },
]

const VISIBILITY = [
  {
    id: 'private',
    icon: 'lock',
    title: 'Private by default',
    desc: 'Only you can see new entries',
  },
  {
    id: 'public',
    icon: 'public',
    title: 'Public by default',
    desc: 'Anyone can discover new entries',
  },
]

export default function JournalPreferences({
  theme,
  onTheme,
  visibility,
  onVisibility,
  reminder,
  onReminder,
}) {
  return (
    <section className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/30 shadow-[0_4px_20px_rgba(136,69,49,0.03)] hover:shadow-[0_8px_30px_rgba(136,69,49,0.06)] transition-shadow duration-300">
      {/* Section header */}
      <div className="flex items-center gap-2 mb-6 border-b border-surface-variant pb-4">
        <span className="material-symbols-outlined text-primary">menu_book</span>
        <h2 className="font-headline-md text-headline-md text-on-surface">Journal Preferences</h2>
      </div>

      <div className="space-y-8">
        {/* ── Reading Theme ── */}
        <div>
          <h3 className="font-body-lg text-body-lg text-on-surface font-semibold mb-3">
            Reading Theme
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {THEMES.map((t) => (
              <label key={t.id} className="relative cursor-pointer">
                <input
                  className="peer sr-only"
                  name="theme"
                  type="radio"
                  value={t.id}
                  checked={theme === t.id}
                  onChange={() => onTheme(t.id)}
                />
                <div
                  className={`h-20 rounded-lg border-2 ${
                    theme === t.id ? 'border-primary' : 'border-outline-variant'
                  } flex items-center justify-center ${t.bg} ${t.text} ${t.hover} transition-colors`}
                >
                  <span className="font-headline-md text-[18px]">{t.label}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* ── Entry Visibility ── */}
        <div>
          <h3 className="font-body-lg text-body-lg text-on-surface font-semibold mb-3">
            Default Entry Visibility
          </h3>
          <div className="space-y-3">
            {VISIBILITY.map((v) => (
              <label
                key={v.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-outline-variant/50 hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <input
                  className="text-primary focus:ring-primary"
                  name="visibility"
                  type="radio"
                  value={v.id}
                  checked={visibility === v.id}
                  onChange={() => onVisibility(v.id)}
                />
                <span className="material-symbols-outlined text-on-surface-variant">{v.icon}</span>
                <div>
                  <p className="font-body-md text-body-md text-on-surface font-semibold">
                    {v.title}
                  </p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant font-normal">
                    {v.desc}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* ── Writing Reminders ── */}
        <div>
          <h3 className="font-body-lg text-body-lg text-on-surface font-semibold mb-3">
            Writing Reminders
          </h3>
          <label className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low cursor-pointer">
            <div>
              <p className="font-body-md text-body-md text-on-surface">Daily Prompt</p>
              <p className="font-label-sm text-label-sm text-on-surface-variant font-normal">
                Receive a daily email with a reflection prompt.
              </p>
            </div>
            {/* CSS toggle switch */}
            <div className="relative inline-block w-12 mr-2 align-middle select-none">
              <input
                className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                id="toggle-reminder"
                type="checkbox"
                checked={reminder}
                onChange={(e) => onReminder(e.target.checked)}
              />
              <label
                className="toggle-label block overflow-hidden h-6 rounded-full cursor-pointer"
                htmlFor="toggle-reminder"
              />
            </div>
          </label>
        </div>
      </div>
    </section>
  )
}
