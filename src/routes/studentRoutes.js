/**
 * ==============================================================================
 * ABE UNIUYO - STUDENT ROUTER (src/routes/studentRoutes.js)
 * Department of Agricultural and Biosystems Engineering, University of Uyo
 * 
 * Endpoints for student profile management:
 * - GET /api/students/profile
 * - PUT /api/students/profile
 * - GET /api/students/profile/:id
 * ==============================================================================
 */

const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');
const { authenticateUser } = require('../middleware/authMiddleware');

/**
 * All student profile endpoints require an authenticated user session
 */
router.use(authenticateUser);

/**
 * Student Biodata & Profile Routes
 */
router.get('/profile', studentController.getOwnProfile);
router.put('/profile', studentController.updateOwnProfile);
router.get('/profile/:id', studentController.getProfileById);

module.exports = router;
