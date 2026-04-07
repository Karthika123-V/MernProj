const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');

dotenv.config();

const frontendMockDataPath = path.join(
  __dirname,
  '..',
  '..',
  'PMS',
  'src',
  'data',
  'mockData.js'
);

const loadFrontendMockData = () => {
  if (!fs.existsSync(frontendMockDataPath)) {
    throw new Error(`Frontend mock data file not found at ${frontendMockDataPath}`);
  }

  const source = fs.readFileSync(frontendMockDataPath, 'utf8');
  const transpiled = source.replace(/export\s+const\s+/g, 'const ');

  const factory = new Function(
    `${transpiled}\nreturn { initialUsers, initialProjects, initialTasks };`
  );

  return factory();
};

const seedDatabase = async () => {
  try {
    await connectDB();

    const { initialUsers, initialProjects, initialTasks } = loadFrontendMockData();

    await Promise.all([
      Task.deleteMany({}),
      Project.deleteMany({}),
      User.deleteMany({}),
    ]);

    const createdUsers = await User.insertMany(
      initialUsers.map((user) => ({ name: user.name, role: user.role }))
    );

    const userIdMap = new Map(
      initialUsers.map((user, index) => [user.id, createdUsers[index]._id])
    );

    const createdProjects = await Project.insertMany(
      initialProjects.map((project) => ({
        name: project.name,
        description: project.description,
        status: project.status,
        assignedUsers: (project.assignedUsers || [])
          .map((frontendUserId) => userIdMap.get(frontendUserId))
          .filter(Boolean),
      }))
    );

    const projectIdMap = new Map(
      initialProjects.map((project, index) => [project.id, createdProjects[index]._id])
    );

    await Task.insertMany(
      initialTasks.map((task) => ({
        title: task.title,
        userId: userIdMap.get(task.userId),
        projectId: projectIdMap.get(task.projectId),
        status: task.status,
        deadline: new Date(task.deadline),
      }))
    );

    console.log('Database seeded successfully.');
    console.log(`Users: ${createdUsers.length}`);
    console.log(`Projects: ${createdProjects.length}`);
    console.log(`Tasks: ${initialTasks.length}`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();
