const express = require('express');
const router = express.Router();
const commentController = require('../controllers/comment.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const ROLES = require('../constants/roles');

router.use(protect);

// Delete comment (restricted to Admin roles)
router.delete('/:id', authorize(ROLES.ADMIN, ROLES.ADMIN_UPPER), commentController.deleteComment);

module.exports = router;
