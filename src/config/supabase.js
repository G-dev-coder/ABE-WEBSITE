/**
 * ==============================================================================
 * ABE UNIUYO - SUPABASE CLIENT CONFIGURATION (src/config/supabase.js)
 * Official Supabase Client SDK for Authentication & Administration
 * ==============================================================================
 */

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;
const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

let supabaseAdmin = null;
let supabaseClient = null;

/**
 * Returns the Supabase Admin client (using the backend-only Secret / Service-Role Key).
 * Used by Express backend for privileged operations, token verification, and user management.
 * WARNING: Never import or expose this client to frontend code.
 */
function getSupabaseAdmin() {
    if (!supabaseUrl || !supabaseSecretKey) {
        console.warn('⚠️  [Supabase Config] SUPABASE_URL or SUPABASE_SECRET_KEY is missing. Supabase backend admin operations will be disabled.');
        return null;
    }

    if (!supabaseAdmin) {
        supabaseAdmin = createClient(supabaseUrl, supabaseSecretKey, {
            auth: {
                autoRefreshToken: false,
                persistSession: false
            }
        });
    }

    return supabaseAdmin;
}

/**
 * Returns a Supabase client using the Publishable / Anon Key.
 * Used for standard authenticated or unprivileged Supabase requests.
 */
function getSupabaseClient() {
    if (!supabaseUrl || !supabasePublishableKey) {
        console.warn('⚠️  [Supabase Config] SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY is missing.');
        return null;
    }

    if (!supabaseClient) {
        supabaseClient = createClient(supabaseUrl, supabasePublishableKey, {
            auth: {
                autoRefreshToken: false,
                persistSession: false
            }
        });
    }

    return supabaseClient;
}

/**
 * Creates an isolated, stateless Supabase client for a single request.
 * Completely eliminates shared in-memory session state between concurrent users.
 */
function createStatelessClient() {
    if (!supabaseUrl || !supabasePublishableKey) return null;
    return createClient(supabaseUrl, supabasePublishableKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    });
}

module.exports = {
    getSupabaseAdmin,
    getSupabaseClient,
    createStatelessClient
};
