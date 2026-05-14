const express = require('express');
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const validationMiddleware = require('../middlewares/validation.middleware');
const {
  registerValidator,
  loginValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
  emailTokenValidator
} = require('../validators/auth.validator');

const router = express.Router();

router.post('/register', registerValidator, validationMiddleware, authController.register);
router.post('/login', loginValidator, validationMiddleware, authController.login);
router.post('/logout', authMiddleware, authController.logout);
router.post('/refresh', authController.refresh);
router.post('/forgot-password', forgotPasswordValidator, validationMiddleware, authController.forgotPassword);
router.post('/reset-password', resetPasswordValidator, validationMiddleware, authController.resetPassword);
router.post('/verify-email', emailTokenValidator, validationMiddleware, authController.verifyEmail);
router.get('/profile', authMiddleware, authController.profile);

module.exports = router;
