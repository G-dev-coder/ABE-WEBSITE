/**
 * ==============================================================================
 * ABE UNIUYO - AUTHENTICATION ROUTER (src/routes/authRoutes.js)
 * Department of Agricultural and Biosystems Engineering, University of Uyo
 * ==============================================================================
 */

const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { authenticateUser } = require('../middleware/authMiddleware');
const {
    loginLimiter,
    registerLimiter,
    passwordResetLimiter,
    passwordResetConfirmLimiter,
    refreshTokenLimiter
} = require('../middleware/rateLimiter');

/**
 * Public Authentication Endpoints (Protected by Rate Limiters)
 */
router.post('/register', registerLimiter, authController.register);
router.post('/login', loginLimiter, authController.login);
router.post('/refresh-token', refreshTokenLimiter, authController.refreshToken);
router.post('/forgot-password', passwordResetLimiter, authController.forgotPassword);
router.post('/reset-password', passwordResetConfirmLimiter, authController.resetPassword);

/**
 * Protected Authentication Endpoints
 */
router.post('/logout', authenticateUser, authController.logout);
router.get('/me', authenticateUser, authController.getProfile);

module.exports = router;
