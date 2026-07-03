import { useState } from 'react'
import ProfileSettings from '../components/ProfileSettings'
import JournalPreferences from '../components/JournalPreferences'
import SettingsFooter from '../components/SettingsFooter'

const STORAGE_KEY = 'marginalia:settings'

const DEFAULTS = {
  displayName: 'Reader',
  username: '@curious_reader',
  bio: '',
  theme: 'parchment',
  visibility: 'private',
  reminder: true,
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS
  } catch {
    return DEFAULTS
  }
}

export default function Settings() {
  const [stored, setStored] = useState(loadSettings)
  const [displayName, setDisplayName] = useState(stored.displayName)
  const [username, setUsername] = useState(stored.username)
  const [bio, setBio] = useState(stored.bio)
  const [theme, setTheme] = useState(stored.theme)
  const [visibility, setVisibility] = useState(stored.visibility)
  const [reminder, setReminder] = useState(stored.reminder)
  const [saved, setSaved] = useState(false)

  function handleCancel() {
    setDisplayName(stored.displayName)
    setUsername(stored.username)
    setBio(stored.bio)
    setTheme(stored.theme)
    setVisibility(stored.visibility)
    setReminder(stored.reminder)
  }

  function handleSave() {
    const next = { displayName, username, bio, theme, visibility, reminder }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setStored(next)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-[800px] mx-auto px-margin-mobile md:px-gutter lg:px-0 py-stack-md md:py-stack-lg space-y-stack-lg pb-32">
      <div>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-2">
          Settings
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Customize your digital sanctuary and manage your account.
        </p>
      </div>

      <ProfileSettings
        displayName={displayName}
        username={username}
        bio={bio}
        onDisplayName={setDisplayName}
        onUsername={setUsername}
        onBio={setBio}
      />

      <JournalPreferences
        theme={theme}
        onTheme={setTheme}
        visibility={visibility}
        onVisibility={setVisibility}
        reminder={reminder}
        onReminder={setReminder}
      />

      <SettingsFooter onCancel={handleCancel} onSave={handleSave} />

      {saved && (
        <div className="fixed bottom-20 right-6 bg-primary text-on-primary px-5 py-3 rounded-xl shadow-lg text-label-sm font-label-sm flex items-center gap-2 z-50 animate-fade-in-up">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          Settings saved
        </div>
      )}
    </div>
  )
}
