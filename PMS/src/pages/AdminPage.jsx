import { useState } from 'react'
import { useAppContext } from '../context/AppContext'

function AdminPage() {
  const {
    users,
    tasks,
    projects,
    userMap,
    projectMap,
    addUser,
    editUser,
    deleteUser,
    addTask,
    editTask,
    deleteTask,
  } = useAppContext()

  const [userModal, setUserModal] = useState({ open: false, mode: 'create', user: null })
  const [taskModal, setTaskModal] = useState({ open: false, mode: 'create', task: null })

  const [userForm, setUserForm] = useState({ name: '', role: 'user' })
  const [taskForm, setTaskForm] = useState({
    title: '',
    userId: users[0]?.id ?? '',
    projectId: projects[0]?.id ?? '',
    deadline: '',
    status: 'pending',
  })

  const openCreateUser = () => {
    setUserForm({ name: '', role: 'user' })
    setUserModal({ open: true, mode: 'create', user: null })
  }

  const openEditUser = (user) => {
    setUserForm({ name: user.name, role: user.role })
    setUserModal({ open: true, mode: 'edit', user })
  }

  const submitUser = (event) => {
    event.preventDefault()
    if (!userForm.name.trim()) {
      return
    }
    if (userModal.mode === 'create') {
      addUser({ name: userForm.name.trim(), role: userForm.role })
    } else if (userModal.user) {
      editUser(userModal.user.id, { name: userForm.name.trim(), role: userForm.role })
    }
    setUserModal({ open: false, mode: 'create', user: null })
  }

  const openCreateTask = () => {
    setTaskForm({
      title: '',
      userId: users[0]?.id ?? '',
      projectId: projects[0]?.id ?? '',
      deadline: '',
      status: 'pending',
    })
    setTaskModal({ open: true, mode: 'create', task: null })
  }

  const openEditTask = (task) => {
    setTaskForm({
      title: task.title,
      userId: task.userId,
      projectId: task.projectId,
      deadline: task.deadline,
      status: task.status,
    })
    setTaskModal({ open: true, mode: 'edit', task })
  }

  const submitTask = (event) => {
    event.preventDefault()
    if (!taskForm.title.trim() || !taskForm.userId || !taskForm.projectId || !taskForm.deadline) {
      return
    }

    if (taskModal.mode === 'create') {
      addTask({
        title: taskForm.title.trim(),
        userId: taskForm.userId,
        projectId: taskForm.projectId,
        deadline: taskForm.deadline,
        status: taskForm.status,
      })
    } else if (taskModal.task) {
      editTask(taskModal.task.id, {
        title: taskForm.title.trim(),
        userId: taskForm.userId,
        projectId: taskForm.projectId,
        deadline: taskForm.deadline,
        status: taskForm.status,
      })
    }

    setTaskModal({ open: false, mode: 'create', task: null })
  }

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">Users Management</h3>
          <button
            type="button"
            onClick={openCreateUser}
            className="rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Add User
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2">Name</th>
                <th className="py-2">Role</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-slate-100">
                  <td className="py-2 font-medium text-slate-700">{user.name}</td>
                  <td className="py-2 text-slate-600">{user.role}</td>
                  <td className="py-2">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEditUser(user)}
                        className="rounded-lg bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete user "${user.name}"?`)) {
                            deleteUser(user.id)
                          }
                        }}
                        className="rounded-lg bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">Tasks Management</h3>
          <button
            type="button"
            onClick={openCreateTask}
            className="rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white"
          >
            Add Task
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2">Task</th>
                <th className="py-2">User</th>
                <th className="py-2">Project</th>
                <th className="py-2">Deadline</th>
                <th className="py-2">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b border-slate-100">
                  <td className="py-2 font-medium text-slate-700">{task.title}</td>
                  <td className="py-2 text-slate-600">{userMap[task.userId]?.name ?? 'Unknown'}</td>
                  <td className="py-2 text-slate-600">{projectMap[task.projectId]?.name ?? 'Unknown'}</td>
                  <td className="py-2 text-slate-600">{task.deadline}</td>
                  <td className="py-2 text-slate-600">{task.status}</td>
                  <td className="py-2">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEditTask(task)}
                        className="rounded-lg bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete task "${task.title}"?`)) {
                            deleteTask(task.id)
                          }
                        }}
                        className="rounded-lg bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {userModal.open ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitUser}
            className="w-full max-w-md rounded-2xl border border-white/30 bg-white/90 p-5 shadow-2xl backdrop-blur-lg"
          >
            <h4 className="text-lg font-semibold text-slate-800">
              {userModal.mode === 'create' ? 'Add User' : 'Edit User'}
            </h4>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={userForm.name}
                onChange={(event) => setUserForm((prev) => ({ ...prev, name: event.target.value }))}
                placeholder="Full name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
              />
              <select
                value={userForm.role}
                onChange={(event) => setUserForm((prev) => ({ ...prev, role: event.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setUserModal({ open: false, mode: 'create', user: null })}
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

      {taskModal.open ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitTask}
            className="w-full max-w-lg rounded-2xl border border-white/30 bg-white/90 p-5 shadow-2xl backdrop-blur-lg"
          >
            <h4 className="text-lg font-semibold text-slate-800">
              {taskModal.mode === 'create' ? 'Add Task' : 'Edit Task'}
            </h4>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={taskForm.title}
                onChange={(event) => setTaskForm((prev) => ({ ...prev, title: event.target.value }))}
                placeholder="Task title"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
              />
              <div className="grid gap-3 md:grid-cols-2">
                <select
                  value={taskForm.userId}
                  onChange={(event) => setTaskForm((prev) => ({ ...prev, userId: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
                >
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
                <select
                  value={taskForm.projectId}
                  onChange={(event) => setTaskForm((prev) => ({ ...prev, projectId: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
                >
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  type="date"
                  value={taskForm.deadline}
                  onChange={(event) => setTaskForm((prev) => ({ ...prev, deadline: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
                />
                <select
                  value={taskForm.status}
                  onChange={(event) => setTaskForm((prev) => ({ ...prev, status: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setTaskModal({ open: false, mode: 'create', task: null })}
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

export default AdminPage
