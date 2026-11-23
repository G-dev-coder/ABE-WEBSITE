/**
 * ==============================================================================
 * ABE UNIUYO - EXPRESS APPLICATION CONFIGURATION (src/app.js)
 * Mounts static frontend files, security headers, body parsers, and API routes
 * ==============================================================================
 */

const express = require('express');
const path = require('path');
const cors = require('cors');

const apiRoutes = require('./routes/apiRoutes');

const app = express();

// ------------------------------------------------------------------------------
// Reverse Proxy Trust Configuration
// Defaults to false in development to prevent X-Forwarded-For header spoofing.
// In production, trusts proxies based on explicit TRUST_PROXY environment variable:
// - number: number of trusted proxy hops (e.g. 1 for single reverse proxy / ALB / Render)
// - boolean: true (trust first proxy) or false (ignore proxy headers)
// - string: specific IP or subnet CIDRs (e.g. 'loopback, 10.0.0.0/8')
// ------------------------------------------------------------------------------
function resolveTrustProxy() {
    const envVal = process.env.TRUST_PROXY;
    if (envVal !== undefined && envVal.trim() !== '') {
        const trimmed = envVal.trim();
        if (trimmed.toLowerCase() === 'true') return true;
        if (trimmed.toLowerCase() === 'false') return false;
        const parsedNum = Number(trimmed);
        if (!Number.isNaN(parsedNum)) return parsedNum;
        return trimmed;
    }
    // Safe default: false in development or whenever TRUST_PROXY is unset
    return false;
}

app.set('trust proxy', resolveTrustProxy());

// ------------------------------------------------------------------------------
// 1. Core Middleware
// ------------------------------------------------------------------------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ------------------------------------------------------------------------------
// 2. API Routes
// ------------------------------------------------------------------------------
app.use('/api', apiRoutes);

// ------------------------------------------------------------------------------
// 3. Static Frontend File Serving
// Seamlessly serves all 11 HTML pages, CSS, JS, and Assets from root
// Supports clean URLs and direct .html navigation without rewriting
// ------------------------------------------------------------------------------
const rootDirectory = path.join(__dirname, '..');

app.use(express.static(rootDirectory, {
    extensions: ['html', 'htm'],
    index: 'index.html'
}));

// Fallback for API 404s
app.use('/api/*', (req, res) => {
    res.status(404).json({
        error: 'API Endpoint Not Found',
        message: `The requested endpoint ${req.originalUrl} does not exist.`
    });
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
    console.error('Unhandled Application Error:', err);
    res.status(err.status || 500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'production'
            ? 'An unexpected error occurred.'
            : err.message
    });
});

module.exports = app;
