/**
 * ==============================================================================
 * ABE UNIUYO - PRIMARY API ROUTER (src/routes/apiRoutes.js)
 * Base router for health checks, system status, and modular endpoint mounts
 * ==============================================================================
 */

const express = require('express');
const router = express.Router();
const { getPrismaClient } = require('../config/db');
const authRoutes = require('./authRoutes');
const studentRoutes = require('./studentRoutes');

/**
 * Modular Sub-Routers
 */
router.use('/auth', authRoutes);
router.use('/students', studentRoutes);

/**
 * Health Check Endpoint
 * GET /api/health
 * Verifies server status and live PostgreSQL connectivity
 */
router.get('/health', async (req, res) => {
    let dbStatus = 'disconnected';
    let dbPingMs = null;
    let dbError = null;

    if (process.env.DATABASE_URL) {
        const start = Date.now();
        try {
            const prisma = getPrismaClient();
            await prisma.$queryRaw`SELECT 1 as ping`;
            dbStatus = 'connected';
            dbPingMs = Date.now() - start;
        } catch (err) {
            dbStatus = 'error';
            dbError = err.message;
        }
    }

    res.status(200).json({
        status: 'online',
        service: 'Department of Agricultural & Biosystems Engineering API',
        institution: 'University of Uyo',
        environment: process.env.NODE_ENV || 'development',
        database: {
            provider: 'Supabase PostgreSQL',
            status: dbStatus,
            latencyMs: dbPingMs,
            error: dbError
        },
        timestamp: new Date().toISOString()
    });
});

module.exports = router;
