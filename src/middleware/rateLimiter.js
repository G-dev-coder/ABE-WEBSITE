/**
 * ==============================================================================
 * ABE UNIUYO - EXPRESS RATE LIMITERS (src/middleware/rateLimiter.js)
 * Protects authentication endpoints against brute-force and resource abuse
 * ==============================================================================
 */

const rateLimit = require('express-rate-limit');

/**
 * Standard JSON payload returned upon rate limit violation
 */
function createRateLimitHandler(message) {
    return (req, res) => {
        res.status(429).json({
            success: false,
            error: 'TooManyRequests',
            message: message || 'Too many attempts from this IP address. Please try again later.'
        });
    };
}

/**
 * Login Rate Limiter: 10 attempts per 15 minutes per IP
 */
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    handler: createRateLimitHandler('Too many login attempts. Please wait 15 minutes before trying again.')
});

/**
 * Registration Rate Limiter: 5 account creations per hour per IP
 */
const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    handler: createRateLimitHandler('Too many account registration attempts. Please wait an hour before trying again.')
});

/**
 * Password Recovery Request Limiter: 5 email dispatches per hour per IP
 * Protects outbound email delivery from flooding and resource exhaustion
 */
const passwordResetLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    handler: createRateLimitHandler('Too many password recovery requests. Please wait an hour before trying again.')
});

/**
 * Password Reset Submission Limiter: 10 attempts per 15 minutes per IP
 * Protects password change submission against automated token or password attempts
 */
const passwordResetConfirmLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    handler: createRateLimitHandler('Too many password reset submission attempts. Please wait 15 minutes before trying again.')
});

/**
 * Token Refresh Rate Limiter: 30 refresh requests per 15 minutes per IP
 */
const refreshTokenLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
    handler: createRateLimitHandler('Too many token refresh attempts. Please try again shortly.')
});

module.exports = {
    loginLimiter,
    registerLimiter,
    passwordResetLimiter,
    passwordResetConfirmLimiter,
    refreshTokenLimiter
};
