import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import Header from './Header'
import Sidebar from './Sidebar'

function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { alert } = useAppContext()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFEFF] p-3 md:p-5">
      <div className="mx-auto flex max-w-[1500px] gap-4 md:gap-5">
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

        <main className="w-full md:pl-0">
          <Header />
          {alert ? (
            <div
              className={[
                'mb-4 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg',
                alert.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700',
              ].join(' ')}
            >
              {alert.message}
            </div>
          ) : null}
          <div className="fade-in space-y-5 rounded-2xl border border-white/40 bg-white/40 p-4 backdrop-blur-sm md:p-5">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppLayout
