function ProjectCard({ project, role, onEdit, onDelete }) {
  const statusClass =
    project.status === 'completed'
      ? 'bg-emerald-100 text-emerald-700'
      : project.status === 'on-hold'
        ? 'bg-amber-100 text-amber-700'
        : 'bg-indigo-100 text-indigo-700'

  const totalMembers = project.assignedUsers?.length ?? 0

  return (
    <article className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">{project.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{project.description}</p>
        </div>
        <span className={['rounded-full px-2 py-1 text-xs font-semibold', statusClass].join(' ')}>
          {project.status}
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white/80 p-3">
        <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
          <span>Assigned members</span>
          <span>{totalMembers}</span>
        </div>
        <p className="text-xs text-slate-500">{project.assignedUserNames?.join(', ') || 'No users assigned'}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          {role === 'admin' && onEdit ? (
            <button
              type="button"
              onClick={() => onEdit(project)}
              className="rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-700 transition-all duration-300 hover:bg-amber-200"
            >
              Edit
            </button>
          ) : null}
          {role === 'admin' && onDelete ? (
            <button
              type="button"
              onClick={() => onDelete(project)}
              className="rounded-lg bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-all duration-300 hover:bg-rose-200"
            >
              Delete
            </button>
          ) : null}
        </div>
        <p className="text-xs text-slate-400">ID: {project.id}</p>
      </div>
    </article>
  )
}

export default ProjectCard
