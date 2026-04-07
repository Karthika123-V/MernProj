export const initialUsers = [
  { id: 'user-1', name: 'Ranjith', role: 'user' },
  { id: 'user-2', name: 'Anaya', role: 'user' },
  { id: 'user-3', name: 'Mira', role: 'user' },
  { id: 'user-4', name: 'Devon', role: 'user' },
]

export const initialProjects = [
  {
    id: 'project-1',
    name: 'PMS Core Revamp',
    description: 'Upgrade dashboard UX and workflow engine',
    assignedUsers: ['user-1', 'user-2', 'user-3'],
    status: 'active',
  },
  {
    id: 'project-2',
    name: 'Client Portal V2',
    description: 'Deliver role-safe customer collaboration workspace',
    assignedUsers: ['user-2', 'user-4'],
    status: 'active',
  },
  {
    id: 'project-3',
    name: 'Automation Kit',
    description: 'Integrate automation rules for recurring operations',
    assignedUsers: ['user-1', 'user-4'],
    status: 'on-hold',
  },
]

export const initialTasks = [
  {
    id: 'task-1',
    title: 'Design onboarding flow',
    userId: 'user-1',
    projectId: 'project-1',
    deadline: '2026-04-06',
    status: 'pending',
  },
  {
    id: 'task-2',
    title: 'Build API integration layer',
    userId: 'user-2',
    projectId: 'project-2',
    deadline: '2026-04-08',
    status: 'pending',
  },
  {
    id: 'task-3',
    title: 'Fix sprint analytics bug',
    userId: 'user-1',
    projectId: 'project-1',
    deadline: '2026-04-10',
    status: 'completed',
  },
  {
    id: 'task-4',
    title: 'Prepare stakeholder report',
    userId: 'user-3',
    projectId: 'project-1',
    deadline: '2026-04-12',
    status: 'pending',
  },
  {
    id: 'task-5',
    title: 'QA regression round',
    userId: 'user-4',
    projectId: 'project-3',
    deadline: '2026-04-15',
    status: 'pending',
  },
]

export const recentActivities = [
  {
    id: 'activity-1',
    actor: 'Anaya',
    action: 'moved API integration layer to review',
    time: '10 min ago',
  },
  {
    id: 'activity-2',
    actor: 'Ranjith',
    action: 'completed sprint analytics bug fix',
    time: '34 min ago',
  },
  {
    id: 'activity-3',
    actor: 'Mira',
    action: 'added notes on stakeholder report',
    time: '1 hr ago',
  },
]
