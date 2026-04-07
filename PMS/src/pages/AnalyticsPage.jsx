import { useMemo } from 'react'
import { useAppContext } from '../context/AppContext'

function AnalyticsPage() {
  const { visibleTasks, visibleProjects, tasks } = useAppContext()

  const completionRate = useMemo(() => {
    if (!visibleTasks.length) {
      return 0
    }
    const completed = visibleTasks.filter((task) => task.status === 'completed').length
    return Math.round((completed / visibleTasks.length) * 100)
  }, [visibleTasks])

  const projectCompletion = useMemo(() => {
    return visibleProjects.map((project) => {
      const projectTasks = tasks.filter((task) => task.projectId === project.id)
      const completed = projectTasks.filter((task) => task.status === 'completed').length
      const progress = projectTasks.length ? Math.round((completed / projectTasks.length) * 100) : 0
      return {
        id: project.id,
        name: project.name,
        progress,
      }
    })
  }, [tasks, visibleProjects])

  const productivity = useMemo(() => {
    return [
      { label: 'Mon', value: 72 },
      { label: 'Tue', value: 88 },
      { label: 'Wed', value: 81 },
      { label: 'Thu', value: 76 },
      { label: 'Fri', value: 91 },
    ]
  }, [])

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
        <h3 className="text-lg font-semibold text-slate-800">Productivity Trend</h3>
        <p className="mb-4 text-sm text-slate-500">Sprint throughput over the current week.</p>

        <div className="flex h-48 items-end gap-3">
          {productivity.map((entry) => (
            <div key={entry.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="w-full rounded-t-xl bg-gradient-to-t from-indigo-600 to-indigo-300" style={{ height: `${entry.value}%` }} />
              <span className="text-xs text-slate-500">{entry.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
        <h3 className="text-lg font-semibold text-slate-800">Completion Rate</h3>
        <p className="mb-4 text-sm text-slate-500">Task completion and project health overview.</p>

        <div className="mb-6 rounded-2xl bg-slate-900 p-5 text-white">
          <p className="text-sm text-slate-300">Task completion</p>
          <p className="mt-2 text-4xl font-semibold">{completionRate}%</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-indigo-400" style={{ width: `${completionRate}%` }} />
          </div>
        </div>

        <div className="space-y-3">
          {projectCompletion.map((project) => (
            <div key={project.id}>
              <div className="mb-1 flex justify-between text-sm text-slate-600">
                <span>{project.name}</span>
                <span>{project.progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 via-indigo-500 to-emerald-400"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AnalyticsPage
