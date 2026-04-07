import { BarChart3, CalendarDays, FolderKanban, LayoutDashboard, Menu, Settings, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const iconMap = {
  dashboard: LayoutDashboard,
  calendar: CalendarDays,
  projects: FolderKanban,
  analytics: BarChart3,
  settings: Settings,
  admin: Settings,
}

const menuItems = [
  { label: 'Dashboard', path: '/', key: 'dashboard' },
  { label: 'Calendar', path: '/calendar', key: 'calendar' },
  { label: 'Projects', path: '/projects', key: 'projects' },
  { label: 'Analytics', path: '/analytics', key: 'analytics' },
  { label: 'Settings', path: '/settings', key: 'settings' },
  { label: 'Admin Center', path: '/admin', key: 'admin', adminOnly: true },
]

function Sidebar({ mobileOpen, setMobileOpen }) {
  const { role } = useAppContext()
  const allowedItems = menuItems.filter((item) => !item.adminOnly || role === 'admin')

  return (
    <>
      <button
        type="button"
        className="fixed left-4 top-4 z-40 rounded-xl border border-white/20 bg-slate-900 p-2 text-slate-200 shadow-lg md:hidden"
        onClick={() => setMobileOpen((previous) => !previous)}
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <aside
        className={[
          'fixed inset-y-0 left-0 z-30 w-72 border-r border-white/10 bg-gradient-to-b from-slate-950 to-slate-800 p-6 text-slate-100 shadow-2xl transition-transform duration-300 md:static md:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            
            <h1 className="text-xl font-semibold text-white">Nova Workspace</h1>
          </div>
          
        </div>

        <nav className="space-y-2">
          {allowedItems.map((item) => {
            const Icon = iconMap[item.key]
            return (
              <NavLink
                key={item.key}
                to={item.path}
                title={item.label}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => {
                  return [
                    'group flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-300',
                    isActive
                      ? 'border-indigo-300/50 bg-gradient-to-r from-indigo-500/50 to-indigo-400/20 text-white shadow-[0_0_20px_rgba(99,102,241,0.5)]'
                      : 'border-transparent text-slate-300 hover:border-white/20 hover:bg-white/10 hover:text-white',
                  ].join(' ')
                }}
              >
                <span className="rounded-lg bg-gradient-to-br from-indigo-400 to-amber-300 p-2 text-slate-900 transition-all duration-300 group-hover:scale-110">
                  <Icon size={15} />
                </span>
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-lg">
          <p className="text-xs text-slate-300">Storage</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-indigo-400 to-emerald-400" />
          </div>
          <p className="mt-2 text-xs text-slate-300">12.1 GB of 16 GB used</p>
        </div>
      </aside>

      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-20 bg-slate-900/40 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
      ) : null}
    </>
  )
}

export default Sidebar
