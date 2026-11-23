/**
 * ==============================================================================
 * ABE UNIUYO - DATABASE CLIENT CONFIGURATION (src/config/db.js)
 * Prisma ORM Singleton Client for Supabase PostgreSQL
 * ==============================================================================
 */

const { PrismaClient } = require('@prisma/client');

let prisma;

/**
 * Singleton instance pattern to prevent multiple open connections
 * in development environments during live code reloading.
 */
function getPrismaClient() {
    if (!process.env.DATABASE_URL) {
        console.warn('⚠️  [Prisma Config] DATABASE_URL is not defined in .env. Database operations will be disabled until credentials are configured.');
    }

    if (process.env.NODE_ENV === 'production') {
        prisma = new PrismaClient({
            log: ['error', 'warn']
        });
    } else {
        if (!global.__prisma) {
            global.__prisma = new PrismaClient({
                log: ['query', 'info', 'warn', 'error']
            });
        }
        prisma = global.__prisma;
    }

    return prisma;
}

module.exports = {
    getPrismaClient
};
