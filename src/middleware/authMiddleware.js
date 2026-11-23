/**
 * ==============================================================================
 * ABE UNIUYO - AUTHENTICATION & AUTHORIZATION MIDDLEWARE
 * File: src/middleware/authMiddleware.js
 * 
 * Verifies Supabase Auth JWTs server-side via official Supabase SDK
 * Enforces strict role-based access control (RBAC) across Express endpoints
 * ==============================================================================
 */

const { getSupabaseAdmin, getSupabaseClient } = require('../config/supabase');
const { getPrismaClient } = require('../config/db');

/**
 * Valid Application Roles defined in prisma/schema.prisma
 */
const VALID_ROLES = Object.freeze(['STUDENT', 'STAFF', 'ADMIN', 'SUPER_ADMIN']);

/**
 * Authenticates an incoming HTTP request using a Supabase Auth Bearer token.
 * 
 * Flow:
 * 1. Extracts the Bearer token from the HTTP Authorization header.
 * 2. Rejects requests with missing, malformed, or empty tokens with HTTP 401.
 * 3. Cryptographically verifies the token using Supabase Auth server-side auth.getUser(token).
 * 4. Rejects invalid, expired, or revoked sessions with HTTP 401.
 * 5. Queries the trusted application database for the verified user record.
 * 6. Validates account status (rejects deactivated accounts with HTTP 403).
 * 7. Attaches trusted, verified user claims to req.user (ignoring any frontend assertions).
 */
async function authenticateUser(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        // 1. Check for Authorization header existence
        if (!authHeader || typeof authHeader !== 'string') {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Authentication required. Authorization header is missing.'
            });
        }

        // 2. Parse Bearer token format
        const parts = authHeader.trim().split(/\s+/);
        if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer' || !parts[1]) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Authentication failed. Malformed Authorization header. Expected format: Bearer <token>'
            });
        }

        const token = parts[1];

        // 3. Acquire Supabase server-side client
        const supabase = getSupabaseAdmin() || getSupabaseClient();
        if (!supabase) {
            console.error('[authMiddleware] Supabase client is not configured.');
            return res.status(500).json({
                success: false,
                error: 'Internal Server Error',
                message: 'Authentication service is temporarily unavailable.'
            });
        }

        // 4. Verify token cryptographically with Supabase Auth
        const { data, error } = await supabase.auth.getUser(token);

        if (error || !data || !data.user) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Invalid, expired, or revoked authentication token.'
            });
        }

        const authUser = data.user;

        // 4b. Mandatory email confirmation defense-in-depth:
        // Ensure email is verified before permitting access to protected departmental features
        if (!authUser.email_confirmed_at) {
            return res.status(403).json({
                success: false,
                error: 'EmailNotConfirmed',
                message: 'Your institutional email has not been verified. Please check your inbox and verify your email to access protected portal features.'
            });
        }

        // 5. Query trusted database for application user profile
        const prisma = getPrismaClient();
        const dbUser = await prisma.user.findUnique({
            where: { id: authUser.id },
            select: {
                id: true,
                email: true,
                fullName: true,
                regNumber: true,
                role: true,
                isActive: true
            }
        });

        // 6. Handle missing database user records
        if (!dbUser) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Application user record not found. Please contact departmental administration.'
            });
        }

        // 7. Verify account active standing
        if (!dbUser.isActive) {
            return res.status(403).json({
                success: false,
                error: 'Forbidden',
                message: 'Your account has been deactivated. Please contact departmental administration.'
            });
        }

        // 8. Attach verified identity to req.user (Never trust client-supplied roles/IDs)
        req.user = {
            id: dbUser.id,
            email: dbUser.email,
            fullName: dbUser.fullName,
            regNumber: dbUser.regNumber,
            role: dbUser.role,
            isActive: dbUser.isActive
        };

        return next();
    } catch (err) {
        console.error('[authMiddleware] Error during authentication verification:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An error occurred during identity verification.'
        });
    }
}

/**
 * Role-Based Access Control (RBAC) Middleware Generator.
 * Enforces role boundaries on protected endpoints.
 * 
 * @param {...string|string[]} roles - One or more permitted application roles
 * @example requireRole('ADMIN', 'SUPER_ADMIN')
 * @example requireRole('STAFF')
 */
function requireRole(...roles) {
    const allowedRoles = roles.flat().map(r => String(r).toUpperCase());

    // Validate configuration
    for (const role of allowedRoles) {
        if (!VALID_ROLES.includes(role)) {
            console.warn(`[authMiddleware] Warning: '${role}' is not a recognized Role enum value.`);
        }
    }

    return (req, res, next) => {
        // Ensure authentication ran prior to authorization
        if (!req.user || !req.user.role) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Authentication required. No verified user session found.'
            });
        }

        const userRole = String(req.user.role).toUpperCase();

        // Check if user's verified role is permitted
        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                error: 'Forbidden',
                message: 'Access denied. You do not possess the required permissions to access this departmental resource.'
            });
        }

        return next();
    };
}

module.exports = {
    authenticateUser,
    requireRole,
    VALID_ROLES
};
