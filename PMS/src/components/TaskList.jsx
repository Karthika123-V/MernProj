function statusClasses(status) {
  if (status === 'completed') {
    return 'bg-emerald-100 text-emerald-700'
  }
  if (status === 'review') {
    return 'bg-amber-100 text-amber-700'
  }
  return 'bg-indigo-100 text-indigo-700'
}

function TaskList({
  tasks,
  title = 'Tasks',
  role,
  canToggle = true,
  onToggleCompletion,
  onEditTask,
  onDeleteTask,
}) {
  return (
    <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
        <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">{tasks.length} items</span>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => {
          return (
            <article
              key={task.id}
              className="flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-white/90 p-4 transition-all duration-300 hover:scale-[1.01] hover:shadow-md md:flex-row md:items-center md:justify-between"
            >
              <div className="space-y-1">
                <p className="font-medium text-slate-800">{task.title}</p>
                <p className="text-xs text-slate-500">
                  {task.projectName} • {task.assigneeName} • Due {task.deadline}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses(task.status)}`}>
                  {task.status === 'completed' ? 'Completed' : 'Pending'}
                </span>
                {canToggle ? (
                  <button
                    type="button"
                    onClick={() => onToggleCompletion(task.id)}
                    className={[
                      'rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-300',
                      task.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200',
                    ].join(' ')}
                  >
                    {task.status === 'completed' ? 'Mark Pending' : 'Mark Completed'}
                  </button>
                ) : null}
                {role === 'admin' && onEditTask ? (
                  <button
                    type="button"
                    onClick={() => onEditTask(task)}
                    className="rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-700 transition-all duration-300 hover:bg-amber-200"
                  >
                    Edit
                  </button>
                ) : null}
                {role === 'admin' && onDeleteTask ? (
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task)}
                    className="rounded-lg bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-all duration-300 hover:bg-rose-200"
                  >
                    Delete
                  </button>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default TaskList
