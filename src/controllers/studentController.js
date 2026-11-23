/**
 * ==============================================================================
 * ABE UNIUYO - STUDENT CONTROLLER (src/controllers/studentController.js)
 * Department of Agricultural and Biosystems Engineering, University of Uyo
 * 
 * Manages student portal biodata and profile records:
 * - GET /api/students/profile (Authenticated student's own profile)
 * - PUT /api/students/profile (Update permitted biodata)
 * - GET /api/students/profile/:id (Role-authorized student profile lookup)
 * ==============================================================================
 */

const { getPrismaClient } = require('../config/db');

/**
 * Standard UUID v4 regex validator
 */
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Permitted full name character set: Letters, spaces, dots, hyphens, apostrophes (3 - 100 chars)
 */
const FULL_NAME_REGEX = /^[a-zA-Z\s.\-']{3,100}$/;

/**
 * Strictly prohibited fields for student update requests.
 * Attempts to modify these fields are rejected to prevent mass-assignment
 * and privilege escalation attacks.
 */
const PROTECTED_FIELDS = Object.freeze([
    'id',
    'userId',
    'user_id',
    'role',
    'email',
    'regNumber',
    'reg_number',
    'isActive',
    'is_active',
    'level',
    'registeredCredits',
    'registered_credits',
    'siwesStage',
    'siwes_stage',
    'libraryClearance',
    'library_clearance',
    'activeStanding',
    'active_standing',
    'password',
    'passwordHash',
    'password_hash',
    'createdAt',
    'created_at',
    'updatedAt',
    'updated_at'
]);

/**
 * Structured Security Audit Logger for Profile Access
 * Records administrative and staff inspection of student profiles.
 * Captures non-sensitive metadata only (actor ID, target ID, role, timestamp).
 * Never exposes passwords, tokens, or private biodata.
 */
function logProfileAccessAudit({ actorId, actorRole, targetStudentId, action = 'VIEW_STUDENT_PROFILE' }) {
    try {
        const auditEntry = {
            timestamp: new Date().toISOString(),
            action,
            actorId,
            actorRole,
            targetStudentId
        };
        console.info(`[AUDIT_LOG] ${JSON.stringify(auditEntry)}`);
    } catch (logErr) {
        // Safe fail: Logging failure must never expose data or disrupt profile retrieval
        console.warn('[studentController] Audit logging notice:', logErr.message);
    }
}

/**
 * Safe projection for student profiles.
 * Excludes sensitive authentication credentials (passwordHash).
 */
const STUDENT_SELECT_PROJECTION = Object.freeze({
    id: true,
    fullName: true,
    email: true,
    regNumber: true,
    role: true,
    isActive: true,
    createdAt: true,
    updatedAt: true,
    profile: {
        select: {
            id: true,
            level: true,
            registeredCredits: true,
            siwesStage: true,
            libraryClearance: true,
            activeStanding: true,
            createdAt: true,
            updatedAt: true
        }
    }
});

/**
 * GET /api/students/profile
 * Retrieves the complete departmental profile of the currently authenticated student.
 * Identity is derived exclusively from trusted req.user (established by authenticateUser).
 */
async function getOwnProfile(req, res) {
    try {
        const studentId = req.user.id;
        const prisma = getPrismaClient();

        const student = await prisma.user.findUnique({
            where: { id: studentId },
            select: STUDENT_SELECT_PROJECTION
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                error: 'NotFound',
                message: 'Student profile record could not be found.'
            });
        }

        // Return student profile details (safe against null profile)
        return res.status(200).json({
            success: true,
            student: {
                id: student.id,
                fullName: student.fullName,
                email: student.email,
                regNumber: student.regNumber,
                role: student.role,
                isActive: student.isActive,
                createdAt: student.createdAt,
                updatedAt: student.updatedAt,
                profile: student.profile || null
            }
        });

    } catch (err) {
        console.error('[studentController] Error fetching student profile:', err.message);
        return res.status(500).json({
            success: false,
            error: 'InternalServerError',
            message: 'An error occurred while retrieving student profile.'
        });
    }
}

/**
 * PUT /api/students/profile
 * Updates permitted student biodata (e.g., fullName, siwesStage).
 * Strictly rejects modifications to protected fields (role, regNumber, isActive, academic level, credits, clearance).
 */
async function updateOwnProfile(req, res) {
    try {
        const studentId = req.user.id;
        const bodyKeys = Object.keys(req.body || {});

        if (bodyKeys.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'BadRequest',
                message: 'Update payload cannot be empty. Please provide permitted fields to update.'
            });
        }

        // 1. Strict protection check: Reject attempts to modify protected administrative fields
        const forbiddenAttempt = bodyKeys.find(key => PROTECTED_FIELDS.includes(key));
        if (forbiddenAttempt) {
            if (forbiddenAttempt === 'siwesStage' || forbiddenAttempt === 'siwes_stage') {
                return res.status(400).json({
                    success: false,
                    error: 'BadRequest',
                    message: "Modifying SIWES progression is not permitted. SIWES stage is managed by the departmental SIWES coordinator."
                });
            }
            return res.status(400).json({
                success: false,
                error: 'BadRequest',
                message: `Modifying protected field '${forbiddenAttempt}' is not permitted. Role, registration number, account status, and academic standing cannot be modified by students.`
            });
        }

        // 2. Validate permitted fields (Only personal biodata, e.g. fullName)
        const { fullName } = req.body;
        const updates = {};

        if (fullName !== undefined) {
            if (typeof fullName !== 'string' || !FULL_NAME_REGEX.test(fullName.trim())) {
                return res.status(400).json({
                    success: false,
                    error: 'BadRequest',
                    message: 'Invalid full name format. Full name must be between 3 and 100 characters long and contain only letters, spaces, hyphens, dots, or apostrophes.'
                });
            }
            updates.fullName = fullName.trim();
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                error: 'BadRequest',
                message: 'No valid permitted fields provided for update. Permitted field: fullName.'
            });
        }

        const prisma = getPrismaClient();

        // 3. Execute biodata update
        await prisma.user.update({
            where: { id: studentId },
            data: updates
        });

        // 4. Retrieve refreshed profile
        const updatedStudent = await prisma.user.findUnique({
            where: { id: studentId },
            select: STUDENT_SELECT_PROJECTION
        });

        return res.status(200).json({
            success: true,
            message: 'Student profile updated successfully.',
            student: {
                id: updatedStudent.id,
                fullName: updatedStudent.fullName,
                email: updatedStudent.email,
                regNumber: updatedStudent.regNumber,
                role: updatedStudent.role,
                isActive: updatedStudent.isActive,
                createdAt: updatedStudent.createdAt,
                updatedAt: updatedStudent.updatedAt,
                profile: updatedStudent.profile || null
            }
        });

    } catch (err) {
        console.error('[studentController] Error updating student profile:', err.message);
        return res.status(500).json({
            success: false,
            error: 'InternalServerError',
            message: 'An error occurred while updating student profile.'
        });
    }
}

/**
 * GET /api/students/profile/:id
 * Retrieves a specific student's profile.
 * - Ordinary students are strictly forbidden from viewing other students' profiles (403 Forbidden).
 * - Students can view their own profile.
 * - Authorized administrative roles (STAFF, ADMIN, SUPER_ADMIN) are permitted to inspect student records.
 */
async function getProfileById(req, res) {
    try {
        const targetId = req.params.id;

        // 1. Validate UUID parameter format
        if (!targetId || !UUID_REGEX.test(targetId)) {
            return res.status(400).json({
                success: false,
                error: 'BadRequest',
                message: 'Invalid student ID format. Expected a valid UUID.'
            });
        }

        const requestingUser = req.user;

        // 2. Enforce strict privacy and role boundaries
        const isSelf = requestingUser.id === targetId;
        const isStaffOrAdmin = ['STAFF', 'ADMIN', 'SUPER_ADMIN'].includes(requestingUser.role);

        if (!isSelf && !isStaffOrAdmin) {
            return res.status(403).json({
                success: false,
                error: 'Forbidden',
                message: 'Access denied. You do not possess the required permissions to view another student\'s profile.'
            });
        }

        // 2b. Audit log when STAFF, ADMIN, or SUPER_ADMIN accesses another student's profile
        if (!isSelf && isStaffOrAdmin) {
            logProfileAccessAudit({
                actorId: requestingUser.id,
                actorRole: requestingUser.role,
                targetStudentId: targetId,
                action: 'VIEW_STUDENT_PROFILE'
            });
        }

        const prisma = getPrismaClient();

        // 3. Locate target student record
        const student = await prisma.user.findFirst({
            where: {
                id: targetId,
                role: 'STUDENT'
            },
            select: STUDENT_SELECT_PROJECTION
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                error: 'NotFound',
                message: 'Student profile not found.'
            });
        }

        return res.status(200).json({
            success: true,
            student: {
                id: student.id,
                fullName: student.fullName,
                email: student.email,
                regNumber: student.regNumber,
                role: student.role,
                isActive: student.isActive,
                createdAt: student.createdAt,
                updatedAt: student.updatedAt,
                profile: student.profile || null
            }
        });

    } catch (err) {
        console.error('[studentController] Error retrieving student by ID:', err.message);
        return res.status(500).json({
            success: false,
            error: 'InternalServerError',
            message: 'An error occurred while retrieving student profile.'
        });
    }
}

module.exports = {
    getOwnProfile,
    updateOwnProfile,
    getProfileById
};
