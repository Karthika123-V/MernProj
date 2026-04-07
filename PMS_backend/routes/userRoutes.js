const express = require('express');
const validateObjectId = require('../middleware/validateObjectId');
const validateRequest = require('../middleware/validateRequest');
const {
  userCreateSchema,
  userUpdateSchema,
} = require('../validations/userValidation');
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');

const router = express.Router();

router.route('/').get(getUsers).post(validateRequest(userCreateSchema), createUser);
router.route('/:id').get(validateObjectId, getUserById);
router.route('/:id').put(validateObjectId, validateRequest(userUpdateSchema), updateUser);
router.route('/:id').delete(validateObjectId, deleteUser);

module.exports = router;
