/**
 * ProfileSettings — Avatar upload UI, display name, username, bio.
 *
 * Props:
 *   displayName, username, bio       : current string values
 *   onDisplayName, onUsername, onBio : change handlers
 */
export default function ProfileSettings({
  displayName,
  username,
  bio,
  onDisplayName,
  onUsername,
  onBio,
}) {
  return (
    <section className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/30 shadow-[0_4px_20px_rgba(136,69,49,0.03)] hover:shadow-[0_8px_30px_rgba(136,69,49,0.06)] transition-shadow duration-300">
      {/* Section header */}
      <div className="flex items-center gap-2 mb-6 border-b border-surface-variant pb-4">
        <span className="material-symbols-outlined text-primary">person</span>
        <h2 className="font-headline-md text-headline-md text-on-surface">Profile Settings</h2>
      </div>

      <div className="space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-6">
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 rounded-full border-2 border-surface-variant bg-primary-fixed flex items-center justify-center text-headline-md font-headline-md text-on-primary-fixed">
              {(displayName || 'R').trim().charAt(0).toUpperCase()}
            </div>
          </div>
          <div>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Your avatar is generated from your display name's first letter.
            </p>
          </div>
        </div>

        {/* Name + Username */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
              Display Name
            </label>
            <input
              className="form-input w-full font-body-md text-body-md text-on-surface"
              type="text"
              value={displayName}
              onChange={(e) => onDisplayName(e.target.value)}
            />
          </div>
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
              Username
            </label>
            <input
              className="form-input w-full font-body-md text-body-md text-on-surface"
              type="text"
              value={username}
              onChange={(e) => onUsername(e.target.value)}
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
            Bio
          </label>
          <textarea
            className="form-input w-full font-body-md text-body-md text-on-surface resize-none h-24"
            placeholder="A few words about yourself..."
            value={bio}
            onChange={(e) => onBio(e.target.value)}
          />
        </div>
      </div>
    </section>
  )
}
