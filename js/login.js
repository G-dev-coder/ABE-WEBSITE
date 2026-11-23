/**
 * ============================================================================
 * ABE UNIUYO - DEPARTMENTAL PORTAL AUTHENTICATION CONTROLLER (login.js)
 * Production Integration for Sign In, Registration, Session Handling & Recovery
 * Department of Agricultural and Biosystems Engineering, University of Uyo
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ------------------------------------------------------------------------
    // 1. CONFIGURATION & ENDPOINTS
    // ------------------------------------------------------------------------
    const AUTH_CONFIG = {
        apiBaseUrl: '/api/auth',
        endpoints: {
            login: '/login',
            register: '/register',
            forgotPassword: '/forgot-password',
            resetPassword: '/reset-password',
            me: '/me',
            refreshToken: '/refresh-token'
        },
        timeoutMs: 12000
    };

    /**
     * Institutional Registration Number Pattern
     * Accommodates University of Uyo Faculty of Engineering formats:
     * - Standard Departmental: 000/EG/AE/000 (e.g. 123/EG/AE/024)
     * - Institutional Cohort:   YY/EG/AE/000 (e.g. 19/EG/AE/024, 21/EG/AE/105)
     * - Faculty Broad:          YY/ENG/02/000 (e.g. 19/ENG/02/099)
     * - Full Year:              YYYY/EG/AE/000 (e.g. 2021/EG/AE/045)
     */
    const REG_NUMBER_REGEX = /^(?:(?:\d{2,4}\/(?:EG|ENG|EA)\/(?:AE|\d{2})\/\d{3,4})|(?:\d{3}\/EG\/AE\/\d{3}))$/i;

    /**
     * Email Address Pattern (RFC 5322 compliant subset)
     */
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // ------------------------------------------------------------------------
    // 2. DOM ELEMENT REFERENCES
    // ------------------------------------------------------------------------
    const gatewaySplitHero = document.getElementById('gatewaySplitHero') || document.querySelector('.gateway-split-hero');
    const authCardBody = document.querySelector('.auth-card-body');

    // Tabs & Panels
    const tabSignIn = document.getElementById('tabSignIn');
    const tabSignUp = document.getElementById('tabSignUp');
    const panelSignIn = document.getElementById('panelSignIn');
    const panelSignUp = document.getElementById('panelSignUp');
    const linkToSignUp = document.getElementById('linkToSignUp');
    const linkToSignIn = document.getElementById('linkToSignIn');

    // Sign In Form Elements
    const loginForm = document.getElementById('loginForm');
    const studentEmailInput = document.getElementById('studentEmail');
    const regNumberInput = document.getElementById('regNumber');
    const signInPasswordInput = document.getElementById('signInPassword');
    const emailWrapper = document.getElementById('emailWrapper');
    const regWrapper = document.getElementById('regWrapper');
    const signInPasswordWrapper = document.getElementById('signInPasswordWrapper');
    const emailError = document.getElementById('emailError');
    const regError = document.getElementById('regError');
    const signInPasswordError = document.getElementById('signInPasswordError');
    const emailErrorText = document.getElementById('emailErrorText');
    const regErrorText = document.getElementById('regErrorText');
    const signInPasswordErrorText = document.getElementById('signInPasswordErrorText');
    const formAlert = document.getElementById('formAlert');
    const formAlertMessage = document.getElementById('formAlertMessage');
    const submitBtn = document.getElementById('submitBtn');

    // Sign Up Form Elements
    const signUpForm = document.getElementById('signUpForm');
    const signUpFullNameInput = document.getElementById('signUpFullName');
    const signUpEmailInput = document.getElementById('signUpEmail');
    const signUpRegInput = document.getElementById('signUpReg');
    const signUpPasswordInput = document.getElementById('signUpPassword');
    const signUpConfirmPasswordInput = document.getElementById('signUpConfirmPassword');
    const signUpFullNameWrapper = document.getElementById('signUpFullNameWrapper');
    const signUpEmailWrapper = document.getElementById('signUpEmailWrapper');
    const signUpRegWrapper = document.getElementById('signUpRegWrapper');
    const signUpPasswordWrapper = document.getElementById('signUpPasswordWrapper');
    const signUpConfirmPasswordWrapper = document.getElementById('signUpConfirmPasswordWrapper');
    const signUpFullNameError = document.getElementById('signUpFullNameError');
    const signUpEmailError = document.getElementById('signUpEmailError');
    const signUpRegError = document.getElementById('signUpRegError');
    const signUpPasswordError = document.getElementById('signUpPasswordError');
    const signUpConfirmPasswordError = document.getElementById('signUpConfirmPasswordError');
    const signUpFullNameErrorText = document.getElementById('signUpFullNameErrorText');
    const signUpEmailErrorText = document.getElementById('signUpEmailErrorText');
    const signUpRegErrorText = document.getElementById('signUpRegErrorText');
    const signUpPasswordErrorText = document.getElementById('signUpPasswordErrorText');
    const signUpConfirmPasswordErrorText = document.getElementById('signUpConfirmPasswordErrorText');
    const signUpAlert = document.getElementById('signUpAlert');
    const signUpAlertMessage = document.getElementById('signUpAlertMessage');
    const signUpSubmitBtn = document.getElementById('signUpSubmitBtn');

    // Modal Elements (Forgot & Reset Password)
    const btnOpenForgotModal = document.getElementById('btnOpenForgotModal');
    const btnCloseForgotModal = document.getElementById('btnCloseForgotModal');
    const forgotModalBackdrop = document.getElementById('forgotModalBackdrop');
    const forgotModalTitle = document.getElementById('forgotModalTitle');
    const forgotAlert = document.getElementById('forgotAlert');
    const forgotAlertMessage = document.getElementById('forgotAlertMessage');

    // 1. Forgot Request Form
    const forgotForm = document.getElementById('forgotForm');
    const forgotEmailInput = document.getElementById('forgotEmail');
    const forgotRegInput = document.getElementById('forgotReg');
    const forgotSubmitBtn = document.getElementById('forgotSubmitBtn');

    // 2. Reset Password Form (When clicking recovery link)
    const resetPasswordForm = document.getElementById('resetPasswordForm');
    const resetNewPasswordInput = document.getElementById('resetNewPassword');
    const resetConfirmPasswordInput = document.getElementById('resetConfirmPassword');
    const resetNewPasswordWrapper = document.getElementById('resetNewPasswordWrapper');
    const resetConfirmPasswordWrapper = document.getElementById('resetConfirmPasswordWrapper');
    const resetNewPasswordError = document.getElementById('resetNewPasswordError');
    const resetConfirmPasswordError = document.getElementById('resetConfirmPasswordError');
    const resetNewPasswordErrorText = document.getElementById('resetNewPasswordErrorText');
    const resetConfirmPasswordErrorText = document.getElementById('resetConfirmPasswordErrorText');
    const resetSubmitBtn = document.getElementById('resetSubmitBtn');

    // Active recovery token holder (extracted from URL hash)
    let activeRecoveryToken = null;

    // Password visibility toggle buttons
    const pwdToggleButtons = document.querySelectorAll('.pwd-toggle-btn');

    // ------------------------------------------------------------------------
    // 3. UI STATE HELPERS (ERRORS & ALERTS)
    // ------------------------------------------------------------------------
    function setFieldError(input, wrapper, errorContainer, errorTextEl, message) {
        if (!input) return;
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        if (wrapper) wrapper.classList.add('is-invalid');
        if (errorTextEl && message) errorTextEl.textContent = message;
        if (errorContainer) errorContainer.classList.remove('hidden');
    }

    function clearFieldError(input, wrapper, errorContainer) {
        if (!input) return;
        input.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
        if (wrapper) wrapper.classList.remove('is-invalid');
        if (errorContainer) errorContainer.classList.add('hidden');
    }

    function setGlobalAlert(alertEl, messageEl, message, type = 'error') {
        if (!alertEl || !messageEl) return;
        alertEl.classList.remove('hidden', 'error-alert', 'success-alert');
        if (type === 'success') {
            alertEl.classList.add('success-alert');
            const icon = alertEl.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = 'check_circle';
            const title = alertEl.querySelector('.alert-title');
            if (title) title.textContent = 'Success';
        } else {
            alertEl.classList.add('error-alert');
            const icon = alertEl.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = 'error';
            const title = alertEl.querySelector('.alert-title');
            if (title) title.textContent = 'Authentication Notice';
        }
        messageEl.textContent = message;
    }

    function clearGlobalAlert(alertEl) {
        if (alertEl) {
            alertEl.classList.add('hidden');
            alertEl.classList.remove('error-alert', 'success-alert');
        }
    }

    // ------------------------------------------------------------------------
    // 4. TAB SWITCHING LOGIC (SIGN IN <-> SIGN UP)
    // ------------------------------------------------------------------------
    let switchTimeout = null;
    let currentAuthTab = 'signin';

    function switchAuthTab(targetTab) {
        if (targetTab === currentAuthTab) return;
        currentAuthTab = targetTab;

        if (switchTimeout) {
            clearTimeout(switchTimeout);
            switchTimeout = null;
        }

        const isSignUp = targetTab === 'signup';

        if (tabSignUp) {
            tabSignUp.classList.toggle('active', isSignUp);
            tabSignUp.setAttribute('aria-selected', isSignUp ? 'true' : 'false');
        }
        if (tabSignIn) {
            tabSignIn.classList.toggle('active', !isSignUp);
            tabSignIn.setAttribute('aria-selected', !isSignUp ? 'true' : 'false');
        }

        if (gatewaySplitHero) {
            gatewaySplitHero.classList.toggle('slide-signup', isSignUp);
        }

        if (authCardBody) {
            authCardBody.classList.add('is-switching');
        }

        switchTimeout = setTimeout(() => {
            if (isSignUp) {
                if (panelSignIn) panelSignIn.classList.remove('active');
                if (panelSignUp) {
                    panelSignUp.classList.add('active');
                    if (signUpFullNameInput) {
                        setTimeout(() => signUpFullNameInput.focus(), 480);
                    }
                }
            } else {
                if (panelSignUp) panelSignUp.classList.remove('active');
                if (panelSignIn) {
                    panelSignIn.classList.add('active');
                    if (studentEmailInput) {
                        setTimeout(() => studentEmailInput.focus(), 480);
                    }
                }
            }

            if (authCardBody) {
                authCardBody.classList.remove('is-switching');
            }
            switchTimeout = null;
        }, 220);
    }

    if (tabSignIn) {
        tabSignIn.addEventListener('click', () => switchAuthTab('signin'));
    }
    if (tabSignUp) {
        tabSignUp.addEventListener('click', () => switchAuthTab('signup'));
    }
    if (linkToSignUp) {
        linkToSignUp.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthTab('signup');
        });
    }
    if (linkToSignIn) {
        linkToSignIn.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthTab('signin');
        });
    }

    // ------------------------------------------------------------------------
    // 5. PASSWORD VISIBILITY TOGGLE CONTROLLER
    // ------------------------------------------------------------------------
    function bindPasswordToggles() {
        document.querySelectorAll('.pwd-toggle-btn').forEach((btn) => {
            // Remove existing listener clone to avoid duplicate bindings
            btn.onclick = () => {
                const targetId = btn.getAttribute('data-target');
                if (!targetId) return;
                const targetInput = document.getElementById(targetId);
                if (!targetInput) return;

                const icon = btn.querySelector('.material-symbols-outlined');
                if (targetInput.type === 'password') {
                    targetInput.type = 'text';
                    btn.setAttribute('aria-label', 'Hide password');
                    if (icon) icon.textContent = 'visibility_off';
                } else {
                    targetInput.type = 'password';
                    btn.setAttribute('aria-label', 'Show password');
                    if (icon) icon.textContent = 'visibility';
                }
            };
        });
    }
    bindPasswordToggles();

    // ------------------------------------------------------------------------
    // 6. MODAL CONTROLLER (FORGOT PASSWORD & SET NEW PASSWORD)
    // ------------------------------------------------------------------------
    function openForgotModal(mode = 'request') {
        if (!forgotModalBackdrop) return;
        forgotModalBackdrop.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        clearGlobalAlert(forgotAlert);

        if (mode === 'reset') {
            if (forgotForm) forgotForm.classList.add('hidden');
            if (resetPasswordForm) resetPasswordForm.classList.remove('hidden');
            if (forgotModalTitle) forgotModalTitle.textContent = 'Set New Password';
            if (resetNewPasswordInput) setTimeout(() => resetNewPasswordInput.focus(), 150);
        } else {
            if (resetPasswordForm) resetPasswordForm.classList.add('hidden');
            if (forgotForm) forgotForm.classList.remove('hidden');
            if (forgotModalTitle) forgotModalTitle.textContent = 'Reset Library Password';
            if (forgotEmailInput) setTimeout(() => forgotEmailInput.focus(), 150);
        }
    }

    function closeForgotModal() {
        if (forgotModalBackdrop) {
            forgotModalBackdrop.classList.add('hidden');
            document.body.style.overflow = '';
            clearGlobalAlert(forgotAlert);
            if (forgotForm) forgotForm.reset();
            if (resetPasswordForm) resetPasswordForm.reset();
        }
    }

    if (btnOpenForgotModal) {
        btnOpenForgotModal.addEventListener('click', () => openForgotModal('request'));
    }
    if (btnCloseForgotModal) {
        btnCloseForgotModal.addEventListener('click', closeForgotModal);
    }
    if (forgotModalBackdrop) {
        forgotModalBackdrop.addEventListener('click', (e) => {
            if (e.target === forgotModalBackdrop) {
                closeForgotModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && forgotModalBackdrop && !forgotModalBackdrop.classList.contains('hidden')) {
            closeForgotModal();
        }
    });

    // ------------------------------------------------------------------------
    // 7. REAL-TIME INPUT EVENT LISTENERS (CLEAR ERRORS ON TYPE)
    // ------------------------------------------------------------------------
    const wireClearOnInput = (input, wrapper, errorEl, alertEl) => {
        if (!input) return;
        input.addEventListener('input', () => {
            clearFieldError(input, wrapper, errorEl);
            if (alertEl) clearGlobalAlert(alertEl);
        });
    };

    wireClearOnInput(studentEmailInput, emailWrapper, emailError, formAlert);
    wireClearOnInput(regNumberInput, regWrapper, regError, formAlert);
    wireClearOnInput(signInPasswordInput, signInPasswordWrapper, signInPasswordError, formAlert);

    wireClearOnInput(signUpFullNameInput, signUpFullNameWrapper, signUpFullNameError, signUpAlert);
    wireClearOnInput(signUpEmailInput, signUpEmailWrapper, signUpEmailError, signUpAlert);
    wireClearOnInput(signUpRegInput, signUpRegWrapper, signUpRegError, signUpAlert);
    wireClearOnInput(signUpPasswordInput, signUpPasswordWrapper, signUpPasswordError, signUpAlert);
    wireClearOnInput(signUpConfirmPasswordInput, signUpConfirmPasswordWrapper, signUpConfirmPasswordError, signUpAlert);

    wireClearOnInput(resetNewPasswordInput, resetNewPasswordWrapper, resetNewPasswordError, forgotAlert);
    wireClearOnInput(resetConfirmPasswordInput, resetConfirmPasswordWrapper, resetConfirmPasswordError, forgotAlert);

    // ------------------------------------------------------------------------
    // 8. ASYNCHRONOUS AUTHENTICATION API CLIENT
    // ------------------------------------------------------------------------
    async function postAuthRequest(endpoint, payload, extraHeaders = {}) {
        const url = `${AUTH_CONFIG.apiBaseUrl}${endpoint}`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), AUTH_CONFIG.timeoutMs);

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    ...extraHeaders
                },
                body: JSON.stringify(payload),
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            const data = await response.json().catch(() => null);

            return {
                ok: response.ok,
                status: response.status,
                data: data
            };
        } catch (err) {
            clearTimeout(timeoutId);
            return {
                ok: false,
                status: 0,
                networkError: true,
                message: err.name === 'AbortError'
                    ? 'Authentication request timed out. Please check your connection and try again.'
                    : 'Backend service unreachable. Please ensure the server is online.'
            };
        }
    }

    // ------------------------------------------------------------------------
    // 9. SIGN IN HANDLER (FORM SUBMISSION)
    // ------------------------------------------------------------------------
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            clearFieldError(studentEmailInput, emailWrapper, emailError);
            clearFieldError(regNumberInput, regWrapper, regError);
            clearFieldError(signInPasswordInput, signInPasswordWrapper, signInPasswordError);
            clearGlobalAlert(formAlert);

            const emailVal = studentEmailInput ? studentEmailInput.value.trim() : '';
            const regVal = regNumberInput ? regNumberInput.value.trim() : '';
            const passwordVal = signInPasswordInput ? signInPasswordInput.value : '';

            let isValid = true;
            let firstInvalid = null;

            // 1. Email validation
            if (!emailVal) {
                setFieldError(studentEmailInput, emailWrapper, emailError, emailErrorText, 'Institutional email address is required.');
                isValid = false;
                if (!firstInvalid) firstInvalid = studentEmailInput;
            } else if (!EMAIL_REGEX.test(emailVal)) {
                setFieldError(studentEmailInput, emailWrapper, emailError, emailErrorText, 'Please enter a valid institutional email address (e.g. name@uniuyo.edu.ng).');
                isValid = false;
                if (!firstInvalid) firstInvalid = studentEmailInput;
            }

            // 2. Registration number (if supplied, validate format)
            if (regVal && !REG_NUMBER_REGEX.test(regVal)) {
                setFieldError(regNumberInput, regWrapper, regError, regErrorText, 'Invalid format. Use 000/EG/AE/000 or 19/ENG/02/099.');
                isValid = false;
                if (!firstInvalid) firstInvalid = regNumberInput;
            }

            // 3. Password validation
            if (!passwordVal) {
                setFieldError(signInPasswordInput, signInPasswordWrapper, signInPasswordError, signInPasswordErrorText, 'Password is required to sign in.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signInPasswordInput;
            }

            if (!isValid) {
                setGlobalAlert(formAlert, formAlertMessage, 'Please correct the highlighted inputs before signing in.');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            // Enter loading state
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span class="btn-spinner" aria-hidden="true"></span>
                <span>Authenticating Credentials...</span>
            `;

            // Dispatch request to /api/auth/login
            const result = await postAuthRequest(AUTH_CONFIG.endpoints.login, {
                email: emailVal,
                password: passwordVal
            });

            // Handle Successful Login
            if (result.ok && result.data && result.data.session && result.data.session.access_token) {
                const session = result.data.session;
                const user = result.data.user || {};

                // Persist session tokens via AuthService
                if (window.AuthService) {
                    window.AuthService.setSession(session, user);
                } else {
                    localStorage.setItem('abe_access_token', session.access_token);
                    localStorage.setItem('abe_refresh_token', session.refresh_token);
                    localStorage.setItem('abe_user', JSON.stringify(user));
                    sessionStorage.setItem('abe_library_token', session.access_token);
                    sessionStorage.setItem('abe_student_auth', JSON.stringify({
                        email: user.email || emailVal,
                        regNumber: user.regNumber || regVal,
                        name: user.fullName || ''
                    }));
                }

                submitBtn.innerHTML = `
                    <span class="material-symbols-outlined">check_circle</span>
                    <span>Access Granted &mdash; Entering Portal...</span>
                `;

                // Redirect user to destination
                const urlParams = new URLSearchParams(window.location.search);
                const redirectParam = urlParams.get('redirect');
                let targetUrl = 'library.html';

                if (redirectParam && !redirectParam.startsWith('http') && !redirectParam.startsWith('//')) {
                    targetUrl = redirectParam;
                } else if (user.role === 'STUDENT') {
                    targetUrl = 'students.html';
                } else if (user.role === 'STAFF' || user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') {
                    targetUrl = 'staff.html';
                }

                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 400);

            } else {
                // Reset submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;

                // Handle Specific Error States
                if (result.status === 403 && result.data?.error === 'EmailNotConfirmed') {
                    setGlobalAlert(
                        formAlert,
                        formAlertMessage,
                        'Email Not Verified: Please check your institutional email and click the confirmation link before signing in.'
                    );
                } else if (result.status === 403) {
                    setGlobalAlert(
                        formAlert,
                        formAlertMessage,
                        result.data?.message || 'Access Denied: Your account is inactive. Please contact the departmental administration.'
                    );
                } else if (result.status === 429) {
                    setGlobalAlert(
                        formAlert,
                        formAlertMessage,
                        result.data?.message || 'Too many sign-in attempts. Please wait 15 minutes before trying again.'
                    );
                } else if (result.status === 401) {
                    setGlobalAlert(
                        formAlert,
                        formAlertMessage,
                        result.data?.message || 'Invalid email or password credentials. Please verify your details.'
                    );
                } else if (result.networkError) {
                    setGlobalAlert(formAlert, formAlertMessage, result.message);
                } else {
                    setGlobalAlert(
                        formAlert,
                        formAlertMessage,
                        result.data?.message || 'Authentication failed. Please verify your institutional email and password.'
                    );
                }
            }
        });
    }

    // ------------------------------------------------------------------------
    // 10. SIGN UP HANDLER (FORM SUBMISSION)
    // ------------------------------------------------------------------------
    if (signUpForm) {
        signUpForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            clearFieldError(signUpFullNameInput, signUpFullNameWrapper, signUpFullNameError);
            clearFieldError(signUpEmailInput, signUpEmailWrapper, signUpEmailError);
            clearFieldError(signUpRegInput, signUpRegWrapper, signUpRegError);
            clearFieldError(signUpPasswordInput, signUpPasswordWrapper, signUpPasswordError);
            clearFieldError(signUpConfirmPasswordInput, signUpConfirmPasswordWrapper, signUpConfirmPasswordError);
            clearGlobalAlert(signUpAlert);

            const fullNameVal = signUpFullNameInput ? signUpFullNameInput.value.trim() : '';
            const emailVal = signUpEmailInput ? signUpEmailInput.value.trim() : '';
            const regVal = signUpRegInput ? signUpRegInput.value.trim() : '';
            const passwordVal = signUpPasswordInput ? signUpPasswordInput.value : '';
            const confirmPasswordVal = signUpConfirmPasswordInput ? signUpConfirmPasswordInput.value : '';

            let isValid = true;
            let firstInvalid = null;

            // 1. Full name validation
            if (!fullNameVal) {
                setFieldError(signUpFullNameInput, signUpFullNameWrapper, signUpFullNameError, signUpFullNameErrorText, 'Full name (surname first) is required.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpFullNameInput;
            } else if (fullNameVal.length < 3) {
                setFieldError(signUpFullNameInput, signUpFullNameWrapper, signUpFullNameError, signUpFullNameErrorText, 'Please enter your complete full name (at least 3 characters).');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpFullNameInput;
            }

            // 2. Email validation
            if (!emailVal) {
                setFieldError(signUpEmailInput, signUpEmailWrapper, signUpEmailError, signUpEmailErrorText, 'Institutional student email address is required.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpEmailInput;
            } else if (!EMAIL_REGEX.test(emailVal)) {
                setFieldError(signUpEmailInput, signUpEmailWrapper, signUpEmailError, signUpEmailErrorText, 'Please enter a valid institutional email address (e.g. name@uniuyo.edu.ng).');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpEmailInput;
            }

            // 3. Registration number validation
            if (!regVal) {
                setFieldError(signUpRegInput, signUpRegWrapper, signUpRegError, signUpRegErrorText, 'Student Registration Number is required.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpRegInput;
            } else if (!REG_NUMBER_REGEX.test(regVal)) {
                setFieldError(signUpRegInput, signUpRegWrapper, signUpRegError, signUpRegErrorText, 'Registration number must match 000/EG/AE/000 or 19/ENG/02/099.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpRegInput;
            }

            // 4. Password validation
            if (!passwordVal) {
                setFieldError(signUpPasswordInput, signUpPasswordWrapper, signUpPasswordError, signUpPasswordErrorText, 'Password is required.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpPasswordInput;
            } else if (passwordVal.length < 6) {
                setFieldError(signUpPasswordInput, signUpPasswordWrapper, signUpPasswordError, signUpPasswordErrorText, 'Password must be at least 6 characters long.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpPasswordInput;
            }

            // 5. Confirm password validation
            if (!confirmPasswordVal) {
                setFieldError(signUpConfirmPasswordInput, signUpConfirmPasswordWrapper, signUpConfirmPasswordError, signUpConfirmPasswordErrorText, 'Please confirm your chosen password.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpConfirmPasswordInput;
            } else if (passwordVal !== confirmPasswordVal) {
                setFieldError(signUpConfirmPasswordInput, signUpConfirmPasswordWrapper, signUpConfirmPasswordError, signUpConfirmPasswordErrorText, 'Passwords do not match. Please verify.');
                isValid = false;
                if (!firstInvalid) firstInvalid = signUpConfirmPasswordInput;
            }

            if (!isValid) {
                setGlobalAlert(signUpAlert, signUpAlertMessage, 'Please complete all required fields correctly before registering.');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            // Enter loading state
            const originalBtnHtml = signUpSubmitBtn.innerHTML;
            signUpSubmitBtn.disabled = true;
            signUpSubmitBtn.innerHTML = `
                <span class="btn-spinner" aria-hidden="true"></span>
                <span>Registering Account...</span>
            `;

            const normalizedReg = regVal.toUpperCase();

            // Dispatch to /api/auth/register
            const result = await postAuthRequest(AUTH_CONFIG.endpoints.register, {
                fullName: fullNameVal,
                email: emailVal,
                regNumber: normalizedReg,
                password: passwordVal
            });

            signUpSubmitBtn.disabled = false;
            signUpSubmitBtn.innerHTML = originalBtnHtml;

            // Handle Registration Response
            if (result.ok && (result.status === 200 || result.status === 201)) {
                setGlobalAlert(
                    signUpAlert,
                    signUpAlertMessage,
                    result.data?.message || 'Registration successful! An institutional verification link has been dispatched to your email. Please verify your email and sign in.',
                    'success'
                );
                signUpForm.reset();

                // Switch back to sign in tab after 3.5 seconds
                setTimeout(() => {
                    switchAuthTab('signin');
                    if (studentEmailInput) {
                        studentEmailInput.value = emailVal;
                    }
                    setGlobalAlert(
                        formAlert,
                        formAlertMessage,
                        'Registration successful! Please check your email inbox and verify your account before logging in.',
                        'success'
                    );
                }, 3500);

            } else {
                if (result.status === 409) {
                    setGlobalAlert(
                        signUpAlert,
                        signUpAlertMessage,
                        result.data?.message || 'An account with this email address or registration number already exists.'
                    );
                } else if (result.status === 429) {
                    setGlobalAlert(
                        signUpAlert,
                        signUpAlertMessage,
                        result.data?.message || 'Too many registration requests. Please wait a few moments before trying again.'
                    );
                } else if (result.networkError) {
                    setGlobalAlert(signUpAlert, signUpAlertMessage, result.message);
                } else {
                    setGlobalAlert(
                        signUpAlert,
                        signUpAlertMessage,
                        result.data?.message || 'Unable to complete registration. Please check the supplied details.'
                    );
                }
            }
        });
    }

    // ------------------------------------------------------------------------
    // 11. FORGOT PASSWORD HANDLER (MODAL FORM SUBMISSION)
    // ------------------------------------------------------------------------
    if (forgotForm) {
        forgotForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearGlobalAlert(forgotAlert);

            const forgotEmail = forgotEmailInput ? forgotEmailInput.value.trim() : '';

            if (!forgotEmail || !EMAIL_REGEX.test(forgotEmail)) {
                setGlobalAlert(forgotAlert, forgotAlertMessage, 'Please enter a valid institutional student email address.');
                if (forgotEmailInput) forgotEmailInput.focus();
                return;
            }

            const originalBtnHtml = forgotSubmitBtn.innerHTML;
            forgotSubmitBtn.disabled = true;
            forgotSubmitBtn.innerHTML = `
                <span class="btn-spinner" aria-hidden="true"></span>
                <span>Dispatching Recovery Link...</span>
            `;

            const result = await postAuthRequest(AUTH_CONFIG.endpoints.forgotPassword, {
                email: forgotEmail
            });

            forgotSubmitBtn.disabled = false;
            forgotSubmitBtn.innerHTML = originalBtnHtml;

            if (result.ok) {
                setGlobalAlert(
                    forgotAlert,
                    forgotAlertMessage,
                    result.data?.message || 'If an account exists with this email address, password recovery instructions have been dispatched.',
                    'success'
                );
                forgotForm.reset();
            } else {
                if (result.networkError) {
                    setGlobalAlert(forgotAlert, forgotAlertMessage, result.message);
                } else {
                    setGlobalAlert(
                        forgotAlert,
                        forgotAlertMessage,
                        result.data?.message || 'Failed to dispatch recovery link. Please try again shortly.'
                    );
                }
            }
        });
    }

    // ------------------------------------------------------------------------
    // 12. RESET PASSWORD HANDLER (COMPLETES RECOVERY LINK FLOW)
    // ------------------------------------------------------------------------
    if (resetPasswordForm) {
        resetPasswordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearFieldError(resetNewPasswordInput, resetNewPasswordWrapper, resetNewPasswordError);
            clearFieldError(resetConfirmPasswordInput, resetConfirmPasswordWrapper, resetConfirmPasswordError);
            clearGlobalAlert(forgotAlert);

            const newPassword = resetNewPasswordInput ? resetNewPasswordInput.value : '';
            const confirmPassword = resetConfirmPasswordInput ? resetConfirmPasswordInput.value : '';

            let isValid = true;

            if (!newPassword || newPassword.length < 6) {
                setFieldError(resetNewPasswordInput, resetNewPasswordWrapper, resetNewPasswordError, resetNewPasswordErrorText, 'New password must be at least 6 characters long.');
                isValid = false;
            }

            if (!confirmPassword) {
                setFieldError(resetConfirmPasswordInput, resetConfirmPasswordWrapper, resetConfirmPasswordError, resetConfirmPasswordErrorText, 'Please confirm your new password.');
                isValid = false;
            } else if (newPassword !== confirmPassword) {
                setFieldError(resetConfirmPasswordInput, resetConfirmPasswordWrapper, resetConfirmPasswordError, resetConfirmPasswordErrorText, 'Passwords do not match.');
                isValid = false;
            }

            if (!isValid) return;

            // Ensure recovery token is present
            if (!activeRecoveryToken) {
                setGlobalAlert(forgotAlert, forgotAlertMessage, 'Recovery session token is missing or expired. Please request a new password recovery link.');
                return;
            }

            const originalBtnHtml = resetSubmitBtn.innerHTML;
            resetSubmitBtn.disabled = true;
            resetSubmitBtn.innerHTML = `
                <span class="btn-spinner" aria-hidden="true"></span>
                <span>Updating Password...</span>
            `;

            // Call POST /api/auth/reset-password with Bearer token
            const result = await postAuthRequest(
                AUTH_CONFIG.endpoints.resetPassword,
                { newPassword: newPassword },
                { 'Authorization': `Bearer ${activeRecoveryToken}` }
            );

            resetSubmitBtn.disabled = false;
            resetSubmitBtn.innerHTML = originalBtnHtml;

            if (result.ok && result.data && result.data.success) {
                setGlobalAlert(
                    forgotAlert,
                    forgotAlertMessage,
                    'Password updated successfully! Redirecting to sign in...',
                    'success'
                );
                resetPasswordForm.reset();

                // Clear URL hash
                history.replaceState(null, '', window.location.pathname);

                setTimeout(() => {
                    closeForgotModal();
                    setGlobalAlert(
                        formAlert,
                        formAlertMessage,
                        'Password has been reset successfully! Please sign in with your new password.',
                        'success'
                    );
                    if (signInPasswordInput) signInPasswordInput.focus();
                }, 1800);

            } else {
                setGlobalAlert(
                    forgotAlert,
                    forgotAlertMessage,
                    result.data?.message || 'Unable to update password. Your recovery link may have expired.'
                );
            }
        });
    }

    // ------------------------------------------------------------------------
    // 13. URL PARAMETERS & DEEP-LINKING CONTROLLER
    // ------------------------------------------------------------------------
    function handleIncomingUrlState() {
        const urlParams = new URLSearchParams(window.location.search);

        // A. Email Verification Return Flow
        if (urlParams.get('verified') === 'true') {
            switchAuthTab('signin');
            setGlobalAlert(
                formAlert,
                formAlertMessage,
                'Email verified successfully! Your account is active. You may now sign in.',
                'success'
            );
        }

        // B. Password Recovery Token Return Flow
        let tokenFromHash = null;
        if (window.location.hash) {
            const hashParams = new URLSearchParams(window.location.hash.substring(1));
            tokenFromHash = hashParams.get('access_token');
            const flowType = hashParams.get('type');

            if (flowType === 'recovery' || tokenFromHash) {
                activeRecoveryToken = tokenFromHash;
                openForgotModal('reset');
                setGlobalAlert(
                    forgotAlert,
                    forgotAlertMessage,
                    'Recovery session verified. Please enter and confirm your new password below.',
                    'success'
                );
            }
        }

        if (!tokenFromHash && urlParams.get('type') === 'recovery') {
            openForgotModal('reset');
        }

        // C. Direct Sign-up Hash
        if (window.location.hash === '#signup') {
            switchAuthTab('signup');
        }
    }

    handleIncomingUrlState();

    // ------------------------------------------------------------------------
    // 14. FULLSCREEN BACKGROUND VIDEO CONTROLLER
    // ------------------------------------------------------------------------
    function initBackgroundVideo() {
        const video = document.getElementById('gatewayBgVideo');
        if (!video) return;

        video.muted = true;
        video.defaultMuted = true;
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        function applyMotionPreference(e) {
            if (e.matches) {
                video.pause();
                video.style.display = 'none';
            } else {
                video.style.display = 'block';
                video.play().catch(() => {});
            }
        }

        if (prefersReducedMotion.matches) {
            video.pause();
            video.style.display = 'none';
        } else {
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {});
            }
        }

        if (prefersReducedMotion.addEventListener) {
            prefersReducedMotion.addEventListener('change', applyMotionPreference);
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                video.pause();
            } else if (!prefersReducedMotion.matches) {
                video.play().catch(() => {});
            }
        });

        video.addEventListener('error', () => {
            video.style.display = 'none';
        });
    }

    // 15. ASSET LOADING SHIMMER CONTROLLER
    function initAssetLoadingStates() {
        const visualCard = document.querySelector('.department-visual-card');
        const visualImg = visualCard ? visualCard.querySelector('.visual-bg-image') : null;
        if (visualCard && visualImg) {
            visualCard.classList.add('asset-loading-shimmer');
            if (visualImg.complete && visualImg.naturalHeight !== 0) {
                visualCard.classList.add('asset-loaded');
            } else {
                visualImg.addEventListener('load', () => visualCard.classList.add('asset-loaded'));
                visualImg.addEventListener('error', () => visualCard.classList.add('asset-loaded'));
            }
        }

        const videoFallback = document.querySelector('.video-static-fallback');
        const bgVideo = document.getElementById('gatewayBgVideo');
        if (videoFallback && bgVideo) {
            videoFallback.classList.add('asset-loading-shimmer');
            const onVideoReady = () => videoFallback.classList.add('asset-loaded');
            if (bgVideo.readyState >= 3) {
                onVideoReady();
            } else {
                bgVideo.addEventListener('loadeddata', onVideoReady, { once: true });
                bgVideo.addEventListener('canplay', onVideoReady, { once: true });
                bgVideo.addEventListener('error', onVideoReady, { once: true });
            }
        }
    }

    initBackgroundVideo();
    initAssetLoadingStates();
});
