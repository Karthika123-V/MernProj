import { Bell, ChevronDown, Search } from 'lucide-react'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext'

function Header() {
  const {
    role,
    setRole,
    users,
    activeUserId,
    setActiveUserId,
    searchQuery,
    setSearchQuery,
  } = useAppContext()
  const [profileOpen, setProfileOpen] = useState(false)
  const selectedUser = users.find((user) => user.id === activeUserId)

  const hours = new Date().getHours()
  const greeting = hours < 12 ? 'Good morning' : hours < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <header className="mb-6 rounded-2xl border border-white/30 bg-white/70 p-4 shadow-xl shadow-indigo-100/60 backdrop-blur-lg md:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium text-indigo-500">
            {greeting}, {selectedUser?.name ?? 'Teammate'}
          </p>
          <h2 className="text-2xl font-semibold text-slate-800">Manage projects with precision</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="relative min-w-56 flex-1 md:min-w-72">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search tasks, projects, members"
              className="w-full rounded-xl border border-slate-200 bg-white/80 py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            />
          </label>

          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm font-medium text-slate-700 outline-none transition-all duration-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="admin">Admin View</option>
            <option value="user">User View</option>
          </select>

          <span
            className={[
              'rounded-xl border px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em]',
              role === 'admin'
                ? 'border-indigo-200 bg-indigo-50 text-indigo-600'
                : 'border-emerald-200 bg-emerald-50 text-emerald-600',
            ].join(' ')}
          >
            {role}
          </span>

          {role === 'user' ? (
            <select
              value={activeUserId}
              onChange={(event) => setActiveUserId(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm font-medium text-slate-700 outline-none transition-all duration-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          ) : null}

          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white/80 p-2.5 text-slate-500 transition-all duration-300 hover:scale-105 hover:text-indigo-500"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((previous) => !previous)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-2 py-2 transition-all duration-300 hover:scale-105"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-emerald-400 text-xs font-semibold text-white">
                RK
              </span>
              <ChevronDown size={15} className="text-slate-500" />
            </button>

            {profileOpen ? (
              <div className="absolute right-0 z-10 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-2xl">
                <button type="button" className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-100">
                  Profile
                </button>
                <button type="button" className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-100">
                  Billing
                </button>
                <button type="button" className="w-full rounded-lg px-3 py-2 text-left text-rose-500 hover:bg-rose-50">
                  Sign Out
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
