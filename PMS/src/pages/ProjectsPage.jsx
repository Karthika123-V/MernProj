import { Plus } from 'lucide-react'
import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { useAppContext } from '../context/AppContext'

function ProjectsPage() {
  const {
    role,
    users,
    visibleProjects,
    addProject,
    editProject,
    deleteProject,
    userMap,
  } = useAppContext()

  const [modal, setModal] = useState({ open: false, mode: 'create', project: null })
  const [form, setForm] = useState({
    name: '',
    description: '',
    assignedUsers: [],
    status: 'active',
  })

  const openCreate = () => {
    setForm({ name: '', description: '', assignedUsers: [], status: 'active' })
    setModal({ open: true, mode: 'create', project: null })
  }

  const openEdit = (project) => {
    setForm({
      name: project.name,
      description: project.description,
      assignedUsers: project.assignedUsers,
      status: project.status,
    })
    setModal({ open: true, mode: 'edit', project })
  }

  const submitProject = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.description.trim()) {
      return
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      assignedUsers: form.assignedUsers,
      status: form.status,
    }

    if (modal.mode === 'create') {
      addProject(payload)
    } else if (modal.project) {
      editProject(modal.project.id, payload)
    }

    setModal({ open: false, mode: 'create', project: null })
  }

  const toggleUser = (userId) => {
    setForm((previous) => {
      const isSelected = previous.assignedUsers.includes(userId)
      return {
        ...previous,
        assignedUsers: isSelected
          ? previous.assignedUsers.filter((item) => item !== userId)
          : [...previous.assignedUsers, userId],
      }
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold text-slate-800">Projects</h3>
          <p className="text-sm text-slate-500">Track progress, teams, and delivery confidence.</p>
        </div>

        {role === 'admin' ? (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Plus size={16} />
            Add Project
          </button>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={{
              ...project,
              assignedUserNames: project.assignedUsers.map((userId) => userMap[userId]?.name ?? 'Unknown'),
            }}
            role={role}
            onEdit={openEdit}
            onDelete={(item) => {
              if (window.confirm(`Delete project "${item.name}"? This also removes related tasks.`)) {
                deleteProject(item.id)
              }
            }}
          />
        ))}
      </div>

      {modal.open ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitProject}
            className="w-full max-w-lg rounded-2xl border border-white/30 bg-white/80 p-5 shadow-2xl backdrop-blur-lg"
          >
            <h4 className="text-lg font-semibold text-slate-800">
              {modal.mode === 'create' ? 'Create Project' : 'Edit Project'}
            </h4>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                placeholder="Project title"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
              />
              <textarea
                value={form.description}
                onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                placeholder="Project description"
                rows={3}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
              />

              <select
                value={form.status}
                onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
              >
                <option value="active">Active</option>
                <option value="on-hold">On Hold</option>
                <option value="completed">Completed</option>
              </select>

              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="mb-2 text-sm font-medium text-slate-700">Assign users</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {users.map((user) => (
                    <label key={user.id} className="flex items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={form.assignedUsers.includes(user.id)}
                        onChange={() => toggleUser(user.id)}
                      />
                      {user.name}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModal({ open: false, mode: 'create', project: null })}
                className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 px-3 py-2 text-sm font-semibold text-white"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  )
}

export default ProjectsPage
