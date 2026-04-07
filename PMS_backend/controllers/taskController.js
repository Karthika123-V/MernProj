const mongoose = require('mongoose');
const Task = require('../models/Task');
const User = require('../models/User');
const Project = require('../models/Project');
const asyncHandler = require('../middleware/asyncHandler');
const AppError = require('../utils/AppError');

const isValidObjectId = (value) => mongoose.Types.ObjectId.isValid(value);

const ensureTaskReferencesExist = async ({ userId, projectId }) => {
  const checks = [];

  if (userId) {
    checks.push(User.exists({ _id: userId }));
  }

  if (projectId) {
    checks.push(Project.exists({ _id: projectId }));
  }

  const [userExists, projectExists] = await Promise.all(checks);

  if (userId && !userExists) {
    return { ok: false, message: 'Referenced user does not exist' };
  }

  if (projectId && !projectExists) {
    return { ok: false, message: 'Referenced project does not exist' };
  }

  return { ok: true };
};

const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find()
    .populate('userId', 'name role')
    .populate('projectId', 'name status')
    .sort({ createdAt: -1 });

  return res.status(200).json({ success: true, data: tasks });
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id)
    .populate('userId', 'name role')
    .populate('projectId', 'name status');

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  return res.status(200).json({ success: true, data: task });
});

const createTask = asyncHandler(async (req, res) => {
  const { userId, projectId } = req.body;

  if (!isValidObjectId(userId) || !isValidObjectId(projectId)) {
    throw new AppError('userId and projectId must be valid ids', 400);
  }

  const references = await ensureTaskReferencesExist({ userId, projectId });

  if (!references.ok) {
    throw new AppError(references.message, 400);
  }

  const task = await Task.create(req.body);

  return res.status(201).json({ success: true, data: task });
});

const updateTask = asyncHandler(async (req, res) => {
  if (Object.prototype.hasOwnProperty.call(req.body, 'userId')) {
    if (!isValidObjectId(req.body.userId)) {
      throw new AppError('userId must be a valid id', 400);
    }
  }

  if (Object.prototype.hasOwnProperty.call(req.body, 'projectId')) {
    if (!isValidObjectId(req.body.projectId)) {
      throw new AppError('projectId must be a valid id', 400);
    }
  }

  const references = await ensureTaskReferencesExist({
    userId: req.body.userId,
    projectId: req.body.projectId,
  });

  if (!references.ok) {
    throw new AppError(references.message, 400);
  }

  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
    .populate('userId', 'name role')
    .populate('projectId', 'name status');

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  return res.status(200).json({ success: true, data: task });
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  return res.status(200).json({
    success: true,
    message: 'Task deleted successfully',
  });
});

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
