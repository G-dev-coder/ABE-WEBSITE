/**
 * ==============================================================================
 * ABE UNIUYO - CLIENT AUTHENTICATION SERVICE (js/auth.js)
 * Department of Agricultural and Biosystems Engineering, University of Uyo
 * 
 * Provides centralized session management, token storage, automatic token
 * refresh, authenticated HTTP fetch wrapper, and navigation hydration.
 * ==============================================================================
 */

(function (window) {
    'use strict';

    const STORAGE_KEYS = {
        ACCESS_TOKEN: 'abe_access_token',
        REFRESH_TOKEN: 'abe_refresh_token',
        EXPIRES_AT: 'abe_token_expires_at',
        USER: 'abe_user',
        LEGACY_TOKEN: 'abe_library_token',
        LEGACY_AUTH: 'abe_student_auth'
    };

    const API_BASE = '/api/auth';

    const AuthService = {
        /**
         * Retrieves the stored JWT access token
         */
        getAccessToken() {
            try {
                return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) ||
                    sessionStorage.getItem(STORAGE_KEYS.LEGACY_TOKEN) ||
                    null;
            } catch (e) {
                return null;
            }
        },

        /**
         * Retrieves the stored refresh token
         */
        getRefreshToken() {
            try {
                return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN) || null;
            } catch (e) {
                return null;
            }
        },

        /**
         * Retrieves the stored user profile object
         */
        getUser() {
            try {
                const raw = localStorage.getItem(STORAGE_KEYS.USER);
                if (raw) return JSON.parse(raw);
                const legacy = sessionStorage.getItem(STORAGE_KEYS.LEGACY_AUTH);
                if (legacy) return JSON.parse(legacy);
                return null;
            } catch (e) {
                return null;
            }
        },

        /**
         * Checks whether an access token is stored and not expired
         */
        isAuthenticated() {
            const token = this.getAccessToken();
            if (!token) return false;

            const expiresAt = localStorage.getItem(STORAGE_KEYS.EXPIRES_AT);
            if (expiresAt) {
                const expiryEpoch = parseInt(expiresAt, 10);
                const nowEpoch = Math.floor(Date.now() / 1000);
                if (nowEpoch >= expiryEpoch) {
                    return false; // Token expired
                }
            }
            return true;
        },

        /**
         * Saves active session tokens and user identity
         */
        setSession(session, user) {
            try {
                if (session && session.access_token) {
                    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, session.access_token);
                    sessionStorage.setItem(STORAGE_KEYS.LEGACY_TOKEN, session.access_token);

                    if (session.refresh_token) {
                        localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, session.refresh_token);
                    }
                    if (session.expires_at) {
                        localStorage.setItem(STORAGE_KEYS.EXPIRES_AT, String(session.expires_at));
                    }
                }

                if (user) {
                    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
                    sessionStorage.setItem(STORAGE_KEYS.LEGACY_AUTH, JSON.stringify({
                        email: user.email || '',
                        regNumber: user.regNumber || '',
                        name: user.fullName || ''
                    }));
                }
            } catch (err) {
                console.warn('[AuthService] Unable to persist session to storage:', err);
            }
        },

        /**
         * Clears all session tokens from both localStorage and sessionStorage
         */
        clearSession() {
            try {
                localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
                localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
                localStorage.removeItem(STORAGE_KEYS.EXPIRES_AT);
                localStorage.removeItem(STORAGE_KEYS.USER);
                sessionStorage.removeItem(STORAGE_KEYS.LEGACY_TOKEN);
                sessionStorage.removeItem(STORAGE_KEYS.LEGACY_AUTH);
            } catch (err) {
                console.warn('[AuthService] Error clearing session storage:', err);
            }
        },

        /**
         * Exchanges stored refresh token for a fresh access token
         */
        async refreshSession() {
            const refreshToken = this.getRefreshToken();
            if (!refreshToken) {
                this.clearSession();
                return null;
            }

            try {
                const response = await fetch(`${API_BASE}/refresh-token`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ refresh_token: refreshToken })
                });

                if (!response.ok) {
                    this.clearSession();
                    return null;
                }

                const data = await response.json();
                if (data.success && data.session) {
                    this.setSession(data.session, data.user || this.getUser());
                    return data.session.access_token;
                }

                this.clearSession();
                return null;
            } catch (err) {
                console.error('[AuthService] Refresh token network error:', err);
                return null;
            }
        },

        /**
         * Authorizes and retrieves current user profile from /api/auth/me
         */
        async verifySession() {
            const token = this.getAccessToken();
            if (!token) return null;

            try {
                let response = await fetch(`${API_BASE}/me`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                // If token expired, attempt automatic refresh
                if (response.status === 401) {
                    const newToken = await this.refreshSession();
                    if (newToken) {
                        response = await fetch(`${API_BASE}/me`, {
                            headers: { 'Authorization': `Bearer ${newToken}` }
                        });
                    } else {
                        return null;
                    }
                }

                if (!response.ok) {
                    return null;
                }

                const data = await response.json();
                if (data.success && data.user) {
                    this.setSession(null, data.user);
                    return data.user;
                }
                return null;
            } catch (err) {
                console.warn('[AuthService] Session verification error:', err);
                return null;
            }
        },

        /**
         * Authenticated HTTP Fetch wrapper.
         * Automatically injects Bearer token and retries on 401 via refresh token.
         */
        async fetchWithAuth(url, options = {}) {
            let token = this.getAccessToken();
            const headers = new Headers(options.headers || {});

            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            if (!headers.has('Accept')) {
                headers.set('Accept', 'application/json');
            }

            let response = await fetch(url, { ...options, headers });

            // If unauthorized, attempt token refresh once
            if (response.status === 401 && this.getRefreshToken()) {
                const refreshedToken = await this.refreshSession();
                if (refreshedToken) {
                    headers.set('Authorization', `Bearer ${refreshedToken}`);
                    response = await fetch(url, { ...options, headers });
                }
            }

            return response;
        },

        /**
         * Logs out current user from backend and clears local storage
         */
        async logout(redirectUrl = 'login.html') {
            const token = this.getAccessToken();
            if (token) {
                try {
                    await fetch(`${API_BASE}/logout`, {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ scope: 'local' })
                    });
                } catch (e) {
                    console.warn('[AuthService] Logout API request notice:', e);
                }
            }
            this.clearSession();
            if (redirectUrl) {
                window.location.href = redirectUrl;
            }
        },

        /**
         * Updates navigation headers across pages:
         * Replaces "Login" link with "Logout (Name)" or user role when authenticated.
         */
        initNavigationAuth() {
            const user = this.getUser();
            const isAuth = this.isAuthenticated();

            const loginLinks = document.querySelectorAll('a.header-action-link[href="login.html"], a.nav-link[href="login.html"]');

            loginLinks.forEach((link) => {
                if (isAuth && user) {
                    const firstName = user.fullName ? user.fullName.trim().split(/\s+/)[0] : 'User';
                    link.innerHTML = `<span class="material-symbols-outlined" style="font-size: 1.1rem; vertical-align: middle; margin-right: 2px;">account_circle</span> Logout (${firstName})`;
                    link.title = `Signed in as ${user.fullName} (${user.role || 'STUDENT'}). Click to logout.`;
                    link.href = '#logout';
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        if (confirm(`Do you wish to log out, ${firstName}?`)) {
                            AuthService.logout('login.html');
                        }
                    });
                } else {
                    link.textContent = 'Login';
                    link.href = 'login.html';
                }
            });
        }
    };

    // Auto-run navigation hydration on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => AuthService.initNavigationAuth());
    } else {
        AuthService.initNavigationAuth();
    }

    window.AuthService = AuthService;

})(window);
