import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppContext } from './context/AppContext'
import AppLayout from './components/AppLayout'
import DashboardPage from './pages/DashboardPage'
import CalendarPage from './pages/CalendarPage'
import ProjectsPage from './pages/ProjectsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import SettingsPage from './pages/SettingsPage'
import AdminPage from './pages/AdminPage'
import { initialProjects, initialTasks, initialUsers, recentActivities } from './data/mockData'

function RoleGuard({ role, allow, children }) {
  if (!allow.includes(role)) {
    return <Navigate to="/" replace />
  }
  return children
}

function App() {
  const [role, setRole] = useState('admin')
  const [users, setUsers] = useState(initialUsers)
  const [activeUserId, setActiveUserId] = useState(initialUsers[0]?.id ?? '')
  const [tasks, setTasks] = useState(initialTasks)
  const [projects, setProjects] = useState(initialProjects)
  const [activities] = useState(recentActivities)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [searchQuery, setSearchQuery] = useState('')
  const [alert, setAlert] = useState(null)
  const [settings, setSettings] = useState({
    darkMode: false,
    compactMode: false,
    emailNotifications: true,
    desktopAlerts: true,
  })

  const userMap = useMemo(() => {
    return users.reduce((accumulator, user) => {
      accumulator[user.id] = user
      return accumulator
    }, {})
  }, [users])

  const projectMap = useMemo(() => {
    return projects.reduce((accumulator, project) => {
      accumulator[project.id] = project
      return accumulator
    }, {})
  }, [projects])

  const pushAlert = (message, type = 'success') => {
    setAlert({ id: Date.now(), message, type })
  }

  useEffect(() => {
    if (!alert) {
      return undefined
    }
    const timer = window.setTimeout(() => {
      setAlert(null)
    }, 2400)
    return () => window.clearTimeout(timer)
  }, [alert])

  const safeActiveUserId = useMemo(() => {
    if (!users.length) {
      return ''
    }
    return users.some((user) => user.id === activeUserId) ? activeUserId : users[0].id
  }, [activeUserId, users])

  const visibleTasks = useMemo(() => {
    const scopedTasks = role === 'admin' ? tasks : tasks.filter((task) => task.userId === safeActiveUserId)
    if (!searchQuery.trim()) {
      return scopedTasks
    }
    const query = searchQuery.toLowerCase()
    return scopedTasks.filter((task) => {
      const projectName = projectMap[task.projectId]?.name ?? ''
      const assigneeName = userMap[task.userId]?.name ?? ''
      return (
        task.title.toLowerCase().includes(query) ||
        projectName.toLowerCase().includes(query) ||
        assigneeName.toLowerCase().includes(query)
      )
    })
  }, [projectMap, role, safeActiveUserId, searchQuery, tasks, userMap])

  const visibleProjects = useMemo(() => {
    return role === 'admin'
      ? projects
      : projects.filter((project) => project.assignedUsers.includes(safeActiveUserId))
  }, [projects, role, safeActiveUserId])

  const workload = useMemo(() => {
    return users.map((user) => {
      const userTasks = tasks.filter((task) => task.userId === user.id)
      const completed = userTasks.filter((task) => task.status === 'completed').length
      return {
        user,
        total: userTasks.length,
        completed,
      }
    })
  }, [tasks, users])

  const ensureAdmin = () => {
    if (role !== 'admin') {
      pushAlert('You do not have permission for that action.', 'error')
      return false
    }
    return true
  }

  const toggleTaskCompletion = (taskId) => {
    setTasks((previous) => {
      return previous.map((task) => {
        if (task.id !== taskId) {
          return task
        }
        if (role === 'user' && task.userId !== safeActiveUserId) {
          return task
        }
        const nextStatus = task.status === 'completed' ? 'pending' : 'completed'
        return {
          ...task,
          status: nextStatus,
        }
      })
    })
    pushAlert('Task status updated.')
  }

  const addProject = (payload) => {
    if (!ensureAdmin()) {
      return false
    }
    setProjects((previous) => {
      return [
        {
          id: `project-${Date.now()}`,
          status: 'active',
          ...payload,
        },
        ...previous,
      ]
    })
    pushAlert('Project created successfully.')
    return true
  }

  const editProject = (projectId, payload) => {
    if (!ensureAdmin()) {
      return false
    }
    setProjects((previous) => {
      return previous.map((project) => {
        if (project.id !== projectId) {
          return project
        }
        return { ...project, ...payload }
      })
    })
    pushAlert('Project updated successfully.')
    return true
  }

  const deleteProject = (projectId) => {
    if (!ensureAdmin()) {
      return false
    }
    setProjects((previous) => previous.filter((project) => project.id !== projectId))
    setTasks((previous) => previous.filter((task) => task.projectId !== projectId))
    pushAlert('Project deleted successfully.')
    return true
  }

  const addTask = (payload) => {
    if (!ensureAdmin()) {
      return false
    }
    setTasks((previous) => {
      return [
        {
          id: `task-${Date.now()}`,
          status: 'pending',
          ...payload,
        },
        ...previous,
      ]
    })
    pushAlert('Task added successfully.')
    return true
  }

  const editTask = (taskId, payload) => {
    const canEdit = role === 'admin'
    if (!canEdit) {
      pushAlert('Only admin can edit task details.', 'error')
      return false
    }
    setTasks((previous) => {
      return previous.map((task) => (task.id === taskId ? { ...task, ...payload } : task))
    })
    pushAlert('Task updated successfully.')
    return true
  }

  const deleteTask = (taskId) => {
    if (!ensureAdmin()) {
      return false
    }
    setTasks((previous) => previous.filter((task) => task.id !== taskId))
    pushAlert('Task deleted successfully.')
    return true
  }

  const addUser = (payload) => {
    if (!ensureAdmin()) {
      return false
    }
    setUsers((previous) => {
      return [
        {
          id: `user-${Date.now()}`,
          role: 'user',
          ...payload,
        },
        ...previous,
      ]
    })
    pushAlert('User created successfully.')
    return true
  }

  const editUser = (userId, payload) => {
    if (!ensureAdmin()) {
      return false
    }
    setUsers((previous) => {
      return previous.map((user) => (user.id === userId ? { ...user, ...payload } : user))
    })
    pushAlert('User updated successfully.')
    return true
  }

  const deleteUser = (userId) => {
    if (!ensureAdmin()) {
      return false
    }
    if (userId === safeActiveUserId && role === 'user') {
      pushAlert('Switch current user before deleting this account.', 'error')
      return false
    }
    setUsers((previous) => previous.filter((user) => user.id !== userId))
    setProjects((previous) => {
      return previous.map((project) => ({
        ...project,
        assignedUsers: project.assignedUsers.filter((assignedUserId) => assignedUserId !== userId),
      }))
    })
    setTasks((previous) => previous.filter((task) => task.userId !== userId))
    pushAlert('User deleted successfully.')
    return true
  }

  const value = {
    role,
    setRole,
    users,
    activeUserId: safeActiveUserId,
    setActiveUserId,
    tasks,
    visibleTasks,
    projects,
    visibleProjects,
    activities,
    selectedDate,
    setSelectedDate,
    searchQuery,
    setSearchQuery,
    userMap,
    projectMap,
    workload,
    alert,
    toggleTaskCompletion,
    addProject,
    editProject,
    deleteProject,
    addTask,
    editTask,
    deleteTask,
    addUser,
    editUser,
    deleteUser,
    settings,
    setSettings,
  }

  return (
    <AppContext.Provider value={value}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route
              path="/admin"
              element={(
                <RoleGuard role={role} allow={['admin']}>
                  <AdminPage />
                </RoleGuard>
              )}
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppContext.Provider>
  )
}

export default App
