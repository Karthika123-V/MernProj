# 📄 Project Requirements Document (PRD)
## 🧩 Project: Project Management System (PMS)

---

# 1. Introduction

## 1.1 Purpose
The purpose of this project is to develop a **Project Management System (PMS)** that helps users efficiently manage projects, tasks, and team collaboration.

The system provides:
- Role-based dashboards (Admin & User)
- Task and project tracking
- Improved productivity and organization

---

## 1.2 Scope
The PMS will:
- Allow Admin to manage projects, tasks, and users
- Allow Users to view and update assigned tasks
- Provide a clean, user-friendly interface
- Use dummy data (initial phase)

---

## 1.3 Technology Stack
- Frontend: React (Vite)
- Styling: Tailwind CSS
- Routing: React Router
- (Future) Backend: Node.js, MongoDB

---

# 2. Objectives

- Build a dynamic dashboard system
- Implement role-based access (Admin/User)
- Enable CRUD operations for Admin
- Improve usability with modern UI
- Provide scalable architecture

---

# 3. Stakeholders

- **Admin (Manager)** → Controls system
- **Users (Employees/Students)** → Perform tasks
- **Developers** → Build & maintain system

---

# 4. Functional Requirements

## 4.1 Authentication (Basic Simulation)
- Role selection (Admin/User)
- No real login (dummy for now)

---

## 4.2 Admin Features

### Project Management
- Create project
- Edit project
- Delete project
- Assign users to project

### Task Management
- Create task
- Assign task to user
- Edit task
- Delete task
- Set deadline & status

### User Management
- Add user
- Edit user
- Delete user

### Dashboard Features
- View all projects
- View all tasks
- Team workload breakdown
- Summary cards:
  - Total tasks
  - Completed tasks
  - Active projects

---

## 4.3 User Features

- View assigned projects
- View assigned tasks
- Update task status (complete/pending)
- View progress

---

## 4.4 Navigation

- Sidebar navigation:
  - Dashboard
  - Calendar
  - Projects
  - Analytics
  - Settings

---

## 4.5 Calendar

- Monthly view
- Highlight current date
- Click date → filter tasks

---

## 4.6 Analytics

- Task completion stats
- Progress visualization

---

# 5. Non-Functional Requirements

## 5.1 Performance
- Fast UI rendering
- Smooth transitions

## 5.2 Usability
- Simple, intuitive UI
- Easy navigation

## 5.3 Scalability
- Modular architecture
- Easy to add backend

## 5.4 Security (Future Scope)
- Authentication system
- Role-based access control

---

# 6. System Architecture

## Frontend:
- React Components
- State Management (useState)

## Data:
- Dummy JSON data

## Future:
- REST API
- Database integration

---

# 7. Workflow

### Admin Flow:
Create Project → Assign Users → Create Tasks → Assign Tasks → Monitor Progress

### User Flow:
Login → View Tasks → Update Status → Track Progress

---

# 8. Data Model

## User
- id
- name
- role

## Project
- id
- name
- assignedUsers[]
- status

## Task
- id
- title
- userId
- projectId
- status
- deadline

---

# 9. UI/UX Requirements

- Modern SaaS dashboard design
- Responsive layout
- Clean typography
- Smooth animations
- Role-based UI difference

---

# 10. Future Enhancements

- Backend integration (Node.js + MongoDB)
- Authentication system
- AI assistant (task suggestions)
- Voice control
- Real-time collaboration

---

# 11. Limitations

- Uses dummy data (no persistence)
- No real authentication
- Limited scalability without backend

---

# 12. Conclusion

The Project Management System provides a structured and efficient way to manage projects and tasks with role-based access. It is designed to be scalable and can be enhanced with advanced features like AI, real-time updates, and backend integration.