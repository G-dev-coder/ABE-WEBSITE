/**
 * ==============================================================================
 * ABE UNIUYO - PRIMARY SERVER ENTRY POINT (server.js)
 * Department of Agricultural and Biosystems Engineering | University of Uyo
 * ==============================================================================
 */

require('dotenv').config();
const app = require('./src/app');

const PORT = parseInt(process.env.PORT, 10) || 5000;

const server = app.listen(PORT, () => {
    console.log('\n==============================================================================');
    console.log('🏛️  DEPARTMENT OF AGRICULTURAL & BIOSYSTEMS ENGINEERING - WEB SERVER');
    console.log('   Faculty of Engineering | University of Uyo');
    console.log('==============================================================================');
    console.log(`🚀 Server running in [${process.env.NODE_ENV || 'development'}] mode`);
    console.log(`🌐 Website URL:  http://localhost:${PORT}`);
    console.log(`📡 API Health:   http://localhost:${PORT}/api/health`);
    console.log(`🔐 Login Portal: http://localhost:${PORT}/login.html`);
    console.log('==============================================================================\n');
});

// Graceful shutdown handling
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server...');
    server.close(() => {
        console.log('HTTP server closed cleanly.');
    });
});
