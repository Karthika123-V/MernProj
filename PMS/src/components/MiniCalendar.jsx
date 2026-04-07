import { useMemo } from 'react'

function MiniCalendar({ selectedDate, onSelectDate }) {
  const days = useMemo(() => {
    const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
    const monthDays = []
    while (date.getMonth() === selectedDate.getMonth()) {
      monthDays.push(new Date(date))
      date.setDate(date.getDate() + 1)
    }
    return monthDays
  }, [selectedDate])

  const todayString = new Date().toDateString()

  return (
    <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
      <h3 className="mb-3 text-lg font-semibold text-slate-800">Mini Calendar</h3>
      <p className="mb-3 text-xs text-slate-500">
        {selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
      </p>

      <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-semibold uppercase text-slate-400">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-2">
        {days.map((day) => {
          const isSelected = day.toDateString() === selectedDate.toDateString()
          const isToday = day.toDateString() === todayString
          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelectDate(day)}
              className={[
                'rounded-lg py-2 text-xs font-medium transition-all duration-300 hover:scale-105',
                isSelected
                  ? 'bg-indigo-500 text-white shadow-[0_0_14px_rgba(99,102,241,0.6)]'
                  : isToday
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-indigo-100',
              ].join(' ')}
            >
              {day.getDate()}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default MiniCalendar
