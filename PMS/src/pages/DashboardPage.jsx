import { CheckCircle2, FolderKanban, ListTodo, Users } from 'lucide-react'
import { useState } from 'react'
import MiniCalendar from '../components/MiniCalendar'
import RecentActivity from '../components/RecentActivity'
import StatCard from '../components/StatCard'
import TaskList from '../components/TaskList'
import { useAppContext } from '../context/AppContext'

function DashboardPage() {
  const {
    role,
    users,
    visibleProjects,
    visibleTasks,
    tasks,
    activities,
    workload,
    userMap,
    projectMap,
    selectedDate,
    setSelectedDate,
    toggleTaskCompletion,
    addTask,
    editTask,
    deleteTask,
  } = useAppContext()

  const [taskModal, setTaskModal] = useState({ open: false, mode: 'create', task: null })
  const [taskForm, setTaskForm] = useState({
    title: '',
    userId: users[0]?.id ?? '',
    projectId: visibleProjects[0]?.id ?? '',
    deadline: '',
    status: 'pending',
  })

  const openCreateTask = () => {
    setTaskForm({
      title: '',
      userId: users[0]?.id ?? '',
      projectId: visibleProjects[0]?.id ?? '',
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

  const completedTasks = visibleTasks.filter((task) => task.status === 'completed').length

  const selectedDateTasks = visibleTasks.filter((task) => {
    const taskDate = new Date(task.deadline)
    return taskDate.toDateString() === selectedDate.toDateString()
  })

  const overallCompleted = tasks.filter((task) => task.status === 'completed').length
  const userProgress = visibleTasks.length ? Math.round((completedTasks / visibleTasks.length) * 100) : 0

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={role === 'admin' ? tasks.length : visibleTasks.length}
          trend={role === 'admin' ? '+8% this week' : 'Your assigned work'}
          icon={ListTodo}
          gradient="bg-gradient-to-br from-indigo-500 to-indigo-700"
        />
        <StatCard
          title="Completed"
          value={role === 'admin' ? overallCompleted : completedTasks}
          trend={role === 'admin' ? 'Team completion' : 'Your completion'}
          icon={CheckCircle2}
          gradient="bg-gradient-to-br from-emerald-500 to-emerald-700"
        />
        <StatCard
          title="Active Projects"
          value={visibleProjects.length}
          trend="Current delivery scope"
          icon={FolderKanban}
          gradient="bg-gradient-to-br from-amber-400 to-amber-600"
        />
        <StatCard
          title="Total Users"
          value={users.length}
          trend={role === 'admin' ? 'Manage team access' : 'Collaborators'}
          icon={Users}
          gradient="bg-gradient-to-br from-slate-700 to-slate-900"
        />
      </div>

      {role === 'admin' ? (
        <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800">Team Workload Breakdown</h3>
            <button
              type="button"
              onClick={openCreateTask}
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
            >
              Add Task
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {workload.map((entry) => (
              <article key={entry.user.id} className="rounded-xl border border-slate-200 bg-white/90 p-3">
                <p className="font-semibold text-slate-800">{entry.user.name}</p>
                <p className="text-xs text-slate-500">Total: {entry.total}</p>
                <p className="text-xs text-emerald-600">Completed: {entry.completed}</p>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-lg">
          <h3 className="text-lg font-semibold text-slate-800">Your Progress</h3>
          <p className="mb-3 text-sm text-slate-500">Completion based on assigned tasks.</p>
          <div className="h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500"
              style={{ width: `${userProgress}%` }}
            />
          </div>
          <p className="mt-2 text-sm font-medium text-slate-700">{userProgress}% complete</p>
        </section>
      )}

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <TaskList
          role={role}
          tasks={(selectedDateTasks.length ? selectedDateTasks : visibleTasks.slice(0, 6)).map((task) => ({
            ...task,
            assigneeName: userMap[task.userId]?.name ?? 'Unknown',
            projectName: projectMap[task.projectId]?.name ?? 'Unknown project',
          }))}
          onToggleCompletion={toggleTaskCompletion}
          onEditTask={role === 'admin' ? openEditTask : undefined}
          onDeleteTask={
            role === 'admin'
              ? (task) => {
                  if (window.confirm(`Delete task "${task.title}"?`)) {
                    deleteTask(task.id)
                  }
                }
              : undefined
          }
          title={selectedDateTasks.length ? 'Tasks for selected date' : 'Task Board'}
        />

        <div className="space-y-4">
          <MiniCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          <RecentActivity items={activities} />
        </div>
      </div>

      {taskModal.open ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitTask}
            className="w-full max-w-lg rounded-2xl border border-white/30 bg-white/90 p-5 shadow-2xl backdrop-blur-lg"
          >
            <h4 className="text-lg font-semibold text-slate-800">
              {taskModal.mode === 'create' ? 'Create Task' : 'Edit Task'}
            </h4>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={taskForm.title}
                onChange={(event) => setTaskForm((previous) => ({ ...previous, title: event.target.value }))}
                placeholder="Task title"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
              />

              <div className="grid gap-3 md:grid-cols-2">
                <select
                  value={taskForm.userId}
                  onChange={(event) => setTaskForm((previous) => ({ ...previous, userId: event.target.value }))}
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
                  onChange={(event) => setTaskForm((previous) => ({ ...previous, projectId: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
                >
                  {visibleProjects.map((project) => (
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
                  onChange={(event) => setTaskForm((previous) => ({ ...previous, deadline: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-400"
                />

                <select
                  value={taskForm.status}
                  onChange={(event) => setTaskForm((previous) => ({ ...previous, status: event.target.value }))}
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
                Save Task
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  )
}

export default DashboardPage
