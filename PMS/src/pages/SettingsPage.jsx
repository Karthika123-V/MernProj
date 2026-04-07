import { useAppContext } from '../context/AppContext'

function Toggle({ label, description, checked, onChange }) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 p-4">
      <div>
        <p className="font-medium text-slate-800">{label}</p>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        onClick={onChange}
        className={[
          'relative h-7 w-12 rounded-full transition-all duration-300',
          checked ? 'bg-indigo-500' : 'bg-slate-300',
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-1 h-5 w-5 rounded-full bg-white transition-all duration-300',
            checked ? 'left-6' : 'left-1',
          ].join(' ')}
        />
      </button>
    </label>
  )
}

function SettingsPage() {
  const { settings, setSettings } = useAppContext()

  const toggle = (key) => {
    setSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }))
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
      <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
        <h3 className="text-lg font-semibold text-slate-800">Profile</h3>
        <p className="mb-4 text-sm text-slate-500">Manage your account and workspace identity.</p>

        <div className="flex flex-col items-start gap-4 rounded-xl border border-slate-200 bg-white/80 p-4 md:flex-row md:items-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-emerald-400 text-xl font-semibold text-white">
            RK
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-800">Ranjith Kumar</p>
            <p className="text-sm text-slate-500">Product Manager</p>
            <button type="button" className="mt-2 rounded-lg bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600">
              Change Avatar
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
        <h3 className="text-lg font-semibold text-slate-800">Preferences</h3>
        <p className="mb-4 text-sm text-slate-500">Toggle workspace behavior and notifications.</p>

        <div className="space-y-3">
          <Toggle
            label="Dark Mode UI"
            description="Enable a darker surface style in dashboards"
            checked={settings.darkMode}
            onChange={() => toggle('darkMode')}
          />
          <Toggle
            label="Compact Mode"
            description="Reduce paddings for dense data views"
            checked={settings.compactMode}
            onChange={() => toggle('compactMode')}
          />
          <Toggle
            label="Email Notifications"
            description="Receive weekly and daily activity summaries"
            checked={settings.emailNotifications}
            onChange={() => toggle('emailNotifications')}
          />
          <Toggle
            label="Desktop Alerts"
            description="Display task reminders and assignment updates"
            checked={settings.desktopAlerts}
            onChange={() => toggle('desktopAlerts')}
          />
        </div>
      </section>
    </div>
  )
}

export default SettingsPage
