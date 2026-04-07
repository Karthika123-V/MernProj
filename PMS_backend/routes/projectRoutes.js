const express = require('express');
const validateObjectId = require('../middleware/validateObjectId');
const validateRequest = require('../middleware/validateRequest');
const {
  projectCreateSchema,
  projectUpdateSchema,
} = require('../validations/projectValidation');
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');

const router = express.Router();

router
  .route('/')
  .get(getProjects)
  .post(validateRequest(projectCreateSchema), createProject);
router.route('/:id').get(validateObjectId, getProjectById);
router
  .route('/:id')
  .put(validateObjectId, validateRequest(projectUpdateSchema), updateProject);
router.route('/:id').delete(validateObjectId, deleteProject);

module.exports = router;
