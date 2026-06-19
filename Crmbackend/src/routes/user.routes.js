const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const { createUserSchema, updateUserSchema } = require('../validations/user.validation');
const ROLES = require('../constants/roles');

router.use(protect);

// Viewing users is allowed for Admin and Manager roles (matches frontend USERS_VIEW).
const canView = authorize(ROLES.ADMIN, ROLES.ADMIN_UPPER, ROLES.MANAGER, ROLES.MANAGER_UPPER);
// Creating/updating/deleting users is restricted to Admin roles (USERS_MANAGE).
const canManage = authorize(ROLES.ADMIN, ROLES.ADMIN_UPPER);

router.route('/')
  .get(canView, userController.getUsers)
  .post(canManage, validate(createUserSchema), userController.createUser);

router.route('/:id')
  .get(canView, userController.getUserById)
  .put(canManage, validate(updateUserSchema), userController.updateUser)
  .delete(canManage, userController.deleteUser);

module.exports = router;
