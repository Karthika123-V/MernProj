const mongoose = require('mongoose');
const Project = require('../models/Project');
const User = require('../models/User');
const asyncHandler = require('../middleware/asyncHandler');
const AppError = require('../utils/AppError');

const hasOnlyValidObjectIds = (ids = []) =>
  ids.every((value) => mongoose.Types.ObjectId.isValid(value));

const ensureUsersExist = async (ids = []) => {
  if (ids.length === 0) {
    return true;
  }

  const usersCount = await User.countDocuments({ _id: { $in: ids } });
  return usersCount === ids.length;
};

const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find()
    .populate('assignedUsers', 'name role')
    .sort({ createdAt: -1 });

  return res.status(200).json({ success: true, data: projects });
});

const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id).populate(
    'assignedUsers',
    'name role'
  );

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  return res.status(200).json({ success: true, data: project });
});

const createProject = asyncHandler(async (req, res) => {
  const { assignedUsers = [] } = req.body;

  if (!Array.isArray(assignedUsers)) {
    throw new AppError('assignedUsers must be an array', 400);
  }

  if (!hasOnlyValidObjectIds(assignedUsers)) {
    throw new AppError('assignedUsers contains invalid id values', 400);
  }

  const usersExist = await ensureUsersExist(assignedUsers);

  if (!usersExist) {
    throw new AppError('One or more assigned users do not exist', 400);
  }

  const project = await Project.create(req.body);

  return res.status(201).json({ success: true, data: project });
});

const updateProject = asyncHandler(async (req, res) => {
  if (Object.prototype.hasOwnProperty.call(req.body, 'assignedUsers')) {
    if (!Array.isArray(req.body.assignedUsers)) {
      throw new AppError('assignedUsers must be an array', 400);
    }

    if (!hasOnlyValidObjectIds(req.body.assignedUsers)) {
      throw new AppError('assignedUsers contains invalid id values', 400);
    }

    const usersExist = await ensureUsersExist(req.body.assignedUsers);

    if (!usersExist) {
      throw new AppError('One or more assigned users do not exist', 400);
    }
  }

  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('assignedUsers', 'name role');

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  return res.status(200).json({ success: true, data: project });
});

const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  return res.status(200).json({
    success: true,
    message: 'Project deleted successfully',
  });
});

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
