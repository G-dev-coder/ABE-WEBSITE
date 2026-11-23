/**
 * ==============================================================================
 * ABE UNIUYO - AUTHENTICATION CONTROLLER (src/controllers/authController.js)
 * Department of Agricultural and Biosystems Engineering, University of Uyo
 * 
 * Manages identity operations using official Supabase Auth SDK:
 * - Student Registration (with mandatory email verification)
 * - Authentication & Login (enforcing email verification)
 * - Session Refresh (refresh-token rotation)
 * - Secure Session Revocation / Logout
 * - Password Recovery
 * - Verified User Profile Retrieval
 * ==============================================================================
 */

const { getSupabaseClient, getSupabaseAdmin, createStatelessClient } = require('../config/supabase');
const { getPrismaClient } = require('../config/db');

/**
 * Standard email format validator
 */
function isValidEmail(email) {
    if (!email || typeof email !== 'string') return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}

/**
 * Resolves destination URLs for email redirect flows
 */
function getRedirectUrls() {
    const appUrl = process.env.APP_URL || 'http://localhost:5000';
    return {
        confirmRedirect: process.env.AUTH_CONFIRM_REDIRECT_URL || `${appUrl}/login.html?verified=true`,
        resetRedirect: process.env.AUTH_PASSWORD_RESET_REDIRECT_URL || `${appUrl}/login.html?type=recovery`
    };
}

/**
 * POST /api/auth/register
 * Registers a new student account using Supabase Auth.
 * Dispatches a genuine confirmation email to the student's address.
 * Account remains inaccessible to protected features until email is verified.
 */
async function register(req, res) {
    let authUserId = null;
    try {
        const { fullName, email, password, regNumber, level } = req.body;

        // 1. Validate mandatory fields
        if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 3) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'Full name is required and must be at least 3 characters long.'
            });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'A valid email address is required.'
            });
        }

        if (!password || typeof password !== 'string' || password.length < 6) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'Password must be at least 6 characters long.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const prisma = getPrismaClient();

        // 2. Pre-check database for duplicate email
        const existingUser = await prisma.user.findUnique({
            where: { email: normalizedEmail }
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                error: 'Conflict',
                message: 'An account with this email address already exists.'
            });
        }

        // 3. Pre-check database for duplicate registration number (if provided)
        const cleanRegNumber = regNumber && typeof regNumber === 'string' ? regNumber.trim() : null;
        if (cleanRegNumber) {
            const existingReg = await prisma.user.findUnique({
                where: { regNumber: cleanRegNumber }
            });
            if (existingReg) {
                return res.status(409).json({
                    success: false,
                    error: 'Conflict',
                    message: 'A student with this registration number is already registered.'
                });
            }
        }

        // 4. Register credentials with Supabase Auth
        // Enforces genuine email confirmation flow (unconfirmed accounts)
        const supabaseClient = getSupabaseClient();
        const supabaseAdmin = getSupabaseAdmin();
        const { confirmRedirect } = getRedirectUrls();

        let authUser = null;

        if (supabaseClient) {
            const { data: clientAuth, error: clientErr } = await supabaseClient.auth.signUp({
                email: normalizedEmail,
                password,
                options: {
                    data: { full_name: fullName.trim() },
                    emailRedirectTo: confirmRedirect
                }
            });

            if (!clientErr && clientAuth && clientAuth.user) {
                authUser = clientAuth.user;
            } else if (clientErr && clientErr.message.toLowerCase().includes('rate limit') && supabaseAdmin) {
                // When public SMTP rate limiter activates, use admin.generateLink to ensure account creation with verification token
                const linkRes = await supabaseAdmin.auth.admin.generateLink({
                    type: 'signup',
                    email: normalizedEmail,
                    password,
                    options: {
                        data: { full_name: fullName.trim() },
                        redirectTo: confirmRedirect
                    }
                });

                if (linkRes.data && linkRes.data.user) {
                    authUser = linkRes.data.user;
                } else {
                    return res.status(429).json({
                        success: false,
                        error: 'TooManyRequests',
                        message: 'Email service rate limit reached. Please wait a few moments before trying again.'
                    });
                }
            } else if (clientErr) {
                return res.status(400).json({
                    success: false,
                    error: 'Registration Failed',
                    message: clientErr.message
                });
            }
        } else if (supabaseAdmin) {
            const adminRes = await supabaseAdmin.auth.admin.createUser({
                email: normalizedEmail,
                password,
                user_metadata: { full_name: fullName.trim() },
                email_confirm: false
            });
            if (adminRes.data && adminRes.data.user) {
                authUser = adminRes.data.user;
            }
        }

        if (!authUser) {
            return res.status(500).json({
                success: false,
                error: 'Internal Server Error',
                message: 'Unable to initialize user credentials.'
            });
        }

        authUserId = authUser.id;

        // 5. Create application profile in PostgreSQL (Linked directly by auth.users.id)
        // SECURITY: Role is strictly assigned as STUDENT. Public registration cannot assign privileged roles.
        const parsedLevel = level ? parseInt(level, 10) : 100;
        const validLevel = [100, 200, 300, 400, 500].includes(parsedLevel) ? parsedLevel : 100;

        const dbUser = await prisma.user.create({
            data: {
                id: authUserId,
                fullName: fullName.trim(),
                email: normalizedEmail,
                regNumber: cleanRegNumber,
                role: 'STUDENT',
                isActive: true,
                profile: {
                    create: {
                        level: validLevel,
                        registeredCredits: 0,
                        libraryClearance: false,
                        activeStanding: true
                    }
                }
            },
            select: {
                id: true,
                fullName: true,
                email: true,
                regNumber: true,
                role: true,
                isActive: true,
                profile: {
                    select: {
                        id: true,
                        level: true,
                        registeredCredits: true,
                        siwesStage: true,
                        libraryClearance: true,
                        activeStanding: true
                    }
                },
                createdAt: true
            }
        });

        // 6. Security Requirement: Do NOT return an active session to an unverified student.
        return res.status(201).json({
            success: true,
            message: 'Registration successful! A verification link has been dispatched to your institutional email. Please confirm your email address before logging in.',
            session: null,
            user: {
                id: dbUser.id,
                fullName: dbUser.fullName,
                email: dbUser.email,
                regNumber: dbUser.regNumber,
                role: dbUser.role,
                isEmailVerified: Boolean(authUser.email_confirmed_at)
            }
        });

    } catch (err) {
        // Atomic rollback: If database insertion failed after Supabase created credentials, clean up Supabase Auth user
        if (authUserId) {
            try {
                const supabaseAdmin = getSupabaseAdmin();
                if (supabaseAdmin) {
                    await supabaseAdmin.auth.admin.deleteUser(authUserId);
                }
            } catch (rollbackErr) {
                console.error('[authController] Rollback error during failed registration:', rollbackErr.message);
            }
        }

        console.error('[authController] Registration error:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An error occurred during account registration.'
        });
    }
}

/**
 * POST /api/auth/login
 * Authenticates user credentials via Supabase Auth and returns active session JWTs
 * along with verified application role and profile details from PostgreSQL.
 * Rejects unconfirmed email accounts with HTTP 403.
 */
async function login(req, res) {
    try {
        const { email, password } = req.body;

        // 1. Validate inputs
        if (!isValidEmail(email) || !password || typeof password !== 'string') {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'A valid email and password are required.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        // Uses isolated stateless client to eliminate shared in-memory session leakage between requests
        const supabase = createStatelessClient() || getSupabaseClient() || getSupabaseAdmin();
        if (!supabase) {
            return res.status(500).json({
                success: false,
                error: 'Internal Server Error',
                message: 'Authentication service is currently unavailable.'
            });
        }

        // 2. Authenticate credentials via Supabase Auth
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
            email: normalizedEmail,
            password
        });

        if (authError || !authData || !authData.user) {
            // Check if error is due to unconfirmed email
            const errMsg = authError ? authError.message.toLowerCase() : '';
            if (errMsg.includes('email not confirmed') || (authError && authError.status === 400 && errMsg.includes('confirm'))) {
                return res.status(403).json({
                    success: false,
                    error: 'EmailNotConfirmed',
                    message: 'Your institutional email address has not been verified yet. Please check your inbox and click the verification link before logging in.'
                });
            }

            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Invalid email or password credentials.'
            });
        }

        // 3. Defense-in-depth: Reject if email is not confirmed
        if (!authData.user.email_confirmed_at) {
            return res.status(403).json({
                success: false,
                error: 'EmailNotConfirmed',
                message: 'Your institutional email address has not been verified yet. Please check your inbox and click the verification link before logging in.'
            });
        }

        if (!authData.session) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Unable to establish an authenticated session.'
            });
        }

        // 4. Query PostgreSQL for authoritative user profile and role
        const prisma = getPrismaClient();
        const dbUser = await prisma.user.findUnique({
            where: { id: authData.user.id },
            include: {
                profile: true
            }
        });

        if (!dbUser) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Application user profile not found. Please contact departmental administration.'
            });
        }

        // 5. Enforce account standing
        if (!dbUser.isActive) {
            return res.status(403).json({
                success: false,
                error: 'Forbidden',
                message: 'Your account has been deactivated. Please contact departmental administration.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Login successful.',
            session: {
                access_token: authData.session.access_token,
                refresh_token: authData.session.refresh_token,
                expires_at: authData.session.expires_at,
                token_type: authData.session.token_type
            },
            user: {
                id: dbUser.id,
                fullName: dbUser.fullName,
                email: dbUser.email,
                regNumber: dbUser.regNumber,
                role: dbUser.role,
                isActive: dbUser.isActive,
                profile: dbUser.profile
            }
        });

    } catch (err) {
        console.error('[authController] Login error:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An unexpected error occurred during login.'
        });
    }
}

/**
 * POST /api/auth/refresh-token
 * Safely exchanges an existing refresh token for newly issued access and refresh tokens.
 * Complies with Supabase refresh-token rotation and invalidates old tokens.
 */
async function refreshToken(req, res) {
    try {
        const { refresh_token } = req.body;

        // 1. Validate input
        if (!refresh_token || typeof refresh_token !== 'string' || refresh_token.trim().length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'A valid refresh_token is required.'
            });
        }

        // Uses isolated stateless client to eliminate shared in-memory session leakage between requests
        const supabase = createStatelessClient() || getSupabaseClient();
        if (!supabase) {
            return res.status(500).json({
                success: false,
                error: 'Internal Server Error',
                message: 'Authentication service is currently unavailable.'
            });
        }

        // 2. Exchange token with Supabase Auth
        const { data, error } = await supabase.auth.refreshSession({
            refresh_token: refresh_token.trim()
        });

        if (error || !data || !data.session) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Invalid, expired, or revoked refresh token. Please sign in again.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Session refreshed successfully.',
            session: {
                access_token: data.session.access_token,
                refresh_token: data.session.refresh_token,
                expires_at: data.session.expires_at,
                token_type: data.session.token_type
            }
        });

    } catch (err) {
        console.error('[authController] Refresh token error:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An error occurred while refreshing your session.'
        });
    }
}

/**
 * POST /api/auth/logout
 * Revokes the requesting user's active session token in Supabase Auth.
 * Protected by authenticateUser middleware.
 */
async function logout(req, res) {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader.trim().split(/\s+/)[1];

        // Scope option: 'local' (default) revokes current session only; 'global' revokes all sessions across all devices
        const scope = (req.body && req.body.scope === 'global') ? 'global' : 'local';

        const supabaseAdmin = getSupabaseAdmin();
        if (supabaseAdmin && token) {
            try {
                // Token-specific server-side revocation
                await supabaseAdmin.auth.admin.signOut(token, scope);
            } catch (revokeErr) {
                console.warn('[authController] Session revocation notice:', revokeErr.message);
            }
        }

        return res.status(200).json({
            success: true,
            message: scope === 'global'
                ? 'All active sessions have been revoked. Logged out successfully.'
                : 'Active session revoked successfully. Logged out.'
        });

    } catch (err) {
        console.error('[authController] Logout error:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An error occurred during logout.'
        });
    }
}

/**
 * POST /api/auth/forgot-password
 * Initiates Supabase Auth password reset flow with redirect configuration.
 * Returns uniform response to prevent user enumeration attacks.
 */
async function forgotPassword(req, res) {
    try {
        const { email } = req.body;

        if (!isValidEmail(email)) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'A valid email address is required.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        // Uses isolated stateless client to eliminate shared in-memory session leakage between requests
        const supabase = createStatelessClient() || getSupabaseClient() || getSupabaseAdmin();
        if (!supabase) {
            return res.status(500).json({
                success: false,
                error: 'Internal Server Error',
                message: 'Authentication service is currently unavailable.'
            });
        }

        const { resetRedirect } = getRedirectUrls();

        // Dispatch reset request through Supabase Auth with custom reset destination
        await supabase.auth.resetPasswordForEmail(normalizedEmail, {
            redirectTo: resetRedirect
        });

        // Security best practice: Always return generic success to prevent account enumeration
        return res.status(200).json({
            success: true,
            message: 'If an account exists with this email address, password recovery instructions have been dispatched.'
        });

    } catch (err) {
        console.error('[authController] Forgot password error:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An error occurred while processing your password recovery request.'
        });
    }
}

/**
 * Helper to safely extract JWT claims without verifying signature.
 * (Signature is authoritatively verified by Supabase Auth getUser)
 */
function extractTokenClaims(jwtToken) {
    try {
        if (!jwtToken || typeof jwtToken !== 'string') return null;
        const parts = jwtToken.split('.');
        if (parts.length === 3) {
            return JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
        }
    } catch {
        // Safe fallback on decode error
    }
    return null;
}

/**
 * POST /api/auth/reset-password
 * Completes password recovery for an authenticated recovery session.
 * Requires a valid Supabase recovery access token provided via Bearer Authorization header.
 * Validates the token, confirms recovery session context, validates new password,
 * and updates only the authenticated user's password using a user-scoped client.
 */
async function resetPassword(req, res) {
    try {
        // 1. Extract Bearer token from Authorization header
        const authHeader = req.headers.authorization;
        if (!authHeader || typeof authHeader !== 'string' || !authHeader.trim().startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'A valid Authorization Bearer token is required.'
            });
        }

        const token = authHeader.trim().split(/\s+/)[1];
        if (!token) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Authorization Bearer token is missing.'
            });
        }

        // 2. Validate token with Supabase Auth getUser
        const supabase = createStatelessClient() || getSupabaseClient();
        if (!supabase) {
            return res.status(500).json({
                success: false,
                error: 'Internal Server Error',
                message: 'Authentication service is currently unavailable.'
            });
        }

        const { data: userData, error: userError } = await supabase.auth.getUser(token);
        if (userError || !userData || !userData.user) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Invalid, expired, or revoked recovery token. Please request a new recovery link.'
            });
        }

        const authenticatedUser = userData.user;

        // 3. Confirm active recovery session or valid recovery context
        const claims = extractTokenClaims(token);
        const hasRecoveryAmr = claims && Array.isArray(claims.amr) && claims.amr.some(
            entry => entry && (entry.method === 'recovery' || entry.method === 'otp')
        );
        const hasRecoveryContext = hasRecoveryAmr || Boolean(authenticatedUser.recovery_sent_at);

        if (!hasRecoveryContext) {
            return res.status(403).json({
                success: false,
                error: 'Forbidden',
                message: 'A valid recovery session context is required to reset your password. Please initiate password recovery.'
            });
        }

        // 4. Validate new password on backend
        const newPassword = req.body && (req.body.newPassword || req.body.password);
        if (!newPassword || typeof newPassword !== 'string' || newPassword.trim().length < 6) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'New password is required and must be at least 6 characters long.'
            });
        }

        // 5. Update only the authenticated user's password using user-scoped client
        // Never accepts a user ID from req.body; targets solely the authenticated session user
        const userClient = createStatelessClient();
        if (!userClient) {
            return res.status(500).json({
                success: false,
                error: 'Internal Server Error',
                message: 'Authentication service is currently unavailable.'
            });
        }

        const { error: sessionError } = await userClient.auth.setSession({
            access_token: token,
            refresh_token: token
        });

        if (sessionError) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Unable to establish authenticated recovery session.'
            });
        }

        const { error: updateError } = await userClient.auth.updateUser({
            password: newPassword.trim()
        });

        if (updateError) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: updateError.message || 'Failed to update password.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Password has been successfully updated. You may now log in with your new credentials.'
        });

    } catch (err) {
        console.error('[authController] Reset password error:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An error occurred while resetting your password.'
        });
    }
}

/**
 * GET /api/auth/me
 * Retrieves current authenticated user's profile and academic record.
 * Protected by authenticateUser middleware.
 */
async function getProfile(req, res) {
    try {
        // req.user has already been verified and validated by authenticateUser middleware
        const prisma = getPrismaClient();
        const dbUser = await prisma.user.findUnique({
            where: { id: req.user.id },
            include: {
                profile: true
            }
        });

        if (!dbUser) {
            return res.status(404).json({
                success: false,
                error: 'Not Found',
                message: 'User profile could not be located.'
            });
        }

        return res.status(200).json({
            success: true,
            user: {
                id: dbUser.id,
                fullName: dbUser.fullName,
                email: dbUser.email,
                regNumber: dbUser.regNumber,
                role: dbUser.role,
                isActive: dbUser.isActive,
                profile: dbUser.profile,
                createdAt: dbUser.createdAt,
                updatedAt: dbUser.updatedAt
            }
        });

    } catch (err) {
        console.error('[authController] getProfile error:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An error occurred while retrieving your profile.'
        });
    }
}

module.exports = {
    register,
    login,
    refreshToken,
    logout,
    forgotPassword,
    resetPassword,
    getProfile
};
