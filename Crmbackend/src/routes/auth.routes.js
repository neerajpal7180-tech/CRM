const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { loginSchema, refreshTokenSchema } = require('../validations/auth.validation');

router.post('/login', validate(loginSchema), authController.login);
router.post('/refresh-token', validate(refreshTokenSchema), authController.refreshToken);
router.post('/logout', authController.logout); // Logout can be flexible with validate or optional token
router.get('/me', protect, authController.me);

module.exports = router;
