/**
 * SettingsFooter — sticky bottom bar with Cancel and Save Changes buttons.
 *
 * Props:
 *   onCancel : () => void
 *   onSave   : () => void
 */
export default function SettingsFooter({ onCancel, onSave }) {
  return (
    <div className="fixed bottom-0 left-0 md:left-64 right-0 p-4 bg-surface-container-lowest/90 backdrop-blur-md border-t border-outline-variant/30 flex justify-end gap-4 z-30">
      <button
        onClick={onCancel}
        className="px-6 py-2 border border-outline text-on-surface font-label-sm text-label-sm rounded-lg hover:bg-surface-variant transition-colors"
      >
        Cancel
      </button>
      <button
        onClick={onSave}
        className="px-6 py-2 bg-primary text-on-primary font-label-sm text-label-sm rounded-lg hover:opacity-90 hover:-translate-y-0.5 transition-all shadow-sm"
      >
        Save Changes
      </button>
    </div>
  )
}
