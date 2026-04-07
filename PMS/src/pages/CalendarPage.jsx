import { useMemo, useState } from 'react'
import { useAppContext } from '../context/AppContext'

function CalendarPage() {
  const { visibleTasks, selectedDate, setSelectedDate, userMap, projectMap } = useAppContext()
  const [statusFilter, setStatusFilter] = useState('All')

  const monthDays = useMemo(() => {
    const cursor = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
    const list = []
    while (cursor.getMonth() === selectedDate.getMonth()) {
      list.push(new Date(cursor))
      cursor.setDate(cursor.getDate() + 1)
    }
    return list
  }, [selectedDate])

  const filteredTasks = visibleTasks.filter((task) => {
    const sameDate = new Date(task.deadline).toDateString() === selectedDate.toDateString()
    if (!sameDate) {
      return false
    }
    if (statusFilter === 'All') {
      return true
    }
    return task.status === statusFilter.toLowerCase()
  })

  return (
    <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
      <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">
            {selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))}
              className="rounded-lg bg-slate-100 px-3 py-1 text-sm text-slate-600"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))}
              className="rounded-lg bg-slate-100 px-3 py-1 text-sm text-slate-600"
            >
              Next
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase text-slate-400">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {monthDays.map((day) => {
            const dayTasks = visibleTasks.filter((task) => new Date(task.deadline).toDateString() === day.toDateString())
            const isSelected = day.toDateString() === selectedDate.toDateString()
            const isToday = day.toDateString() === new Date().toDateString()
            return (
              <button
                key={day.toISOString()}
                type="button"
                onClick={() => setSelectedDate(day)}
                className={[
                  'rounded-xl border p-3 text-left transition-all duration-300 hover:scale-[1.03]',
                  isSelected
                    ? 'border-indigo-300 bg-indigo-500 text-white shadow-[0_0_16px_rgba(99,102,241,0.5)]'
                    : 'border-slate-200 bg-white text-slate-700',
                ].join(' ')}
              >
                <p className={isToday ? 'font-semibold text-amber-500' : 'font-semibold'}>{day.getDate()}</p>
                <p className={isSelected ? 'text-xs text-white/80' : 'text-xs text-slate-500'}>{dayTasks.length} tasks</p>
              </button>
            )
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">Tasks on {selectedDate.toLocaleDateString()}</h3>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-sm"
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="space-y-3">
          {filteredTasks.length ? (
            filteredTasks.map((task) => (
              <article key={task.id} className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="font-medium text-slate-800">{task.title}</p>
                <p className="text-xs text-slate-500">
                  {projectMap[task.projectId]?.name ?? 'Unknown'} • {userMap[task.userId]?.name ?? 'Unknown'}
                </p>
              </article>
            ))
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
              No tasks found for this date.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

export default CalendarPage
