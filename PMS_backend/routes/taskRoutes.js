const express = require('express');
const validateObjectId = require('../middleware/validateObjectId');
const validateRequest = require('../middleware/validateRequest');
const {
  taskCreateSchema,
  taskUpdateSchema,
} = require('../validations/taskValidation');
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

router.route('/').get(getTasks).post(validateRequest(taskCreateSchema), createTask);
router.route('/:id').get(validateObjectId, getTaskById);
router.route('/:id').put(validateObjectId, validateRequest(taskUpdateSchema), updateTask);
router.route('/:id').delete(validateObjectId, deleteTask);

module.exports = router;
