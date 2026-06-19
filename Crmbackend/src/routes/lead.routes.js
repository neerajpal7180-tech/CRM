const express = require('express');
const router = express.Router();
const leadController = require('../controllers/lead.controller');
const commentController = require('../controllers/comment.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const { 
  createLeadSchema, 
  updateLeadSchema, 
  changeStatusSchema, 
  addCommentSchema 
} = require('../validations/lead.validation');
const ROLES = require('../constants/roles');

router.use(protect);

router.route('/')
  .get(leadController.getLeads)
  .post(validate(createLeadSchema), leadController.createLead);

router.route('/:id')
  .get(leadController.getLeadById)
  .put(validate(updateLeadSchema), leadController.updateLead)
  .delete(authorize(ROLES.ADMIN, ROLES.ADMIN_UPPER, ROLES.MANAGER, ROLES.MANAGER_UPPER), leadController.deleteLead);

router.patch('/:id/status', validate(changeStatusSchema), leadController.changeStatus);

// Comments routes nested under leads
router.route('/:id/comments')
  .get(commentController.getComments)
  .post(validate(addCommentSchema), commentController.addComment);

module.exports = router;
