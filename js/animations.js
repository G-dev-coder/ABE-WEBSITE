/**
 * ============================================================================
 * ABE UNIUYO - CENTRAL REUSABLE ANIMATION CONTROLLER (js/animations.js)
 * High-performance, accessible, coordinated CSS + GSAP animation system
 * powering all pages across the website.
 * ============================================================================
 */

(function () {
    "use strict";

    // Prevent duplicate initializations
    if (window.__ABE_ANIMATIONS_INITIALIZED__) {
        return;
    }
    window.__ABE_ANIMATIONS_INITIALIZED__ = true;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    /**
     * Core Animation Controller for the current page
     */
    function initPageAnimations() {
        const isReducedMotion = motionQuery.matches;

        // 1. Hero Entrance Animations
        initHeroSequence(isReducedMotion);

        // 2. Statistics Bar & Counter Animations (if present on the page)
        const statsNextSection = initStatsSection(isReducedMotion);

        // 3. Scroll-Triggered Content Sections (GSAP ScrollTrigger)
        initScrollSections(statsNextSection, isReducedMotion);
    }

    /**
     * 1. Hero Entrance Sequence
     * - Hero H1: Fade-In-Left (.fh-intro)
     * - Hero Buttons: Bounce-In (.fh-button-one, .fh-button-two)
     * - Hero Description: Typewriter (if .typewriter-text present) or smooth text reveal (.fh-hero-desc)
     * - Side Card / Hero Media: Fade-In-Right (.fh-fade-in-right)
     */
    function initHeroSequence(isReducedMotion) {
        const heroSection = document.querySelector(
            "main > section:first-of-type, .hero-section, .about-intro-section, .programmes-hero, .research-hero, .students-hero, .artera-hero, .gallery-intro-section, .library-hero, .news-hero-banner, .staff-section, .department-visual-card"
        );
        if (!heroSection) return;

        // Heading: Fade-In-Left
        const heading = heroSection.querySelector(
            "h1, .hero-title, .page-headline, .artera-hero-title, .gallery-main-title, .library-hero-title, .visual-main-heading, .news-hero-title, .research-hero-title, .staff-page-title, .students-hero-title"
        );
        if (heading && !heading.classList.contains("fh-intro")) {
            heading.classList.add("fh-intro");
        }

        // Hero Buttons: Bounce-In (staggered buttons 1 & 2)
        const heroButtons = heroSection.querySelectorAll(
            ".fh-button-one, .fh-button-two, .hero-actions a, .intro-actions a, .hero-buttons a, .artera-hero-buttons a, .hero-btn-primary, .hero-btn-secondary, .btn-secondary-solid, .btn-translucent-outline, .hero-btn-dark, .hero-btn-light"
        );
        if (heroButtons.length > 0) {
            heroButtons.forEach((btn, idx) => {
                if (idx === 0 && !btn.classList.contains("fh-button-one")) {
                    btn.classList.add("fh-button-one");
                } else if (idx === 1 && !btn.classList.contains("fh-button-two")) {
                    btn.classList.add("fh-button-two");
                } else if (idx > 1 && !btn.classList.contains("fh-bounce-in")) {
                    btn.classList.add("fh-bounce-in");
                }
            });
        }

        // Hero Description: Typewriter or Text Reveal
        const typewriterText = heroSection.querySelector(".typewriter-text");
        const typewriterCursor = heroSection.querySelector(".typewriter-cursor");

        if (typewriterText) {
            initTypewriter(typewriterText, typewriterCursor, isReducedMotion);
        } else {
            const heroDesc = heroSection.querySelector(
                ".hero-description, .lead-paragraph, .hero-lead, .research-hero-lead, .students-hero-lead, .artera-hero-subtitle, .gallery-main-desc, .library-hero-lead, .news-hero-desc, .staff-header-lead, .visual-supporting-desc"
            );
            if (heroDesc && !heroDesc.classList.contains("fh-hero-desc")) {
                heroDesc.classList.add("fh-hero-desc");
            }
        }

        // Hero Side Visual / Quick Index / Image: Fade-In-Right
        const sideVisual = heroSection.querySelector(
            ".hero-quick-index, .about-hero-image-wrapper"
        );
        if (sideVisual && !sideVisual.classList.contains("fh-fade-in-right")) {
            sideVisual.classList.add("fh-fade-in-right");
        }
    }

    /**
     * Hero Rotating Typewriter Controller (used when .typewriter-text exists)
     */
    function initTypewriter(textEl, cursorEl, isReducedMotion) {
        const phrases = [
            "Connecting engineering knowledge with innovative agricultural solutions.",
            "Advancing sustainable agriculture through technology and research.",
            "Building smarter solutions for tomorrow's agricultural challenges."
        ];

        if (isReducedMotion) {
            textEl.textContent = phrases[0];
            if (cursorEl) cursorEl.style.display = "none";
            return;
        }

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let timeoutId = null;

        const typeSpeed = 45;
        const deleteSpeed = 22;
        const holdFullPause = 2400;
        const holdEmptyPause = 450;
        const entranceDelay = 1950; // Starts simultaneously with Statistics Card Fade-In-Up

        function tick() {
            if (motionQuery.matches) {
                textEl.textContent = phrases[0];
                if (cursorEl) cursorEl.style.display = "none";
                return;
            }

            if (cursorEl) cursorEl.style.display = "";

            const currentPhrase = phrases[phraseIndex];

            if (!isDeleting) {
                charIndex++;
                textEl.textContent = currentPhrase.slice(0, charIndex);

                if (charIndex === currentPhrase.length) {
                    isDeleting = true;
                    timeoutId = setTimeout(tick, holdFullPause);
                    return;
                }
                timeoutId = setTimeout(tick, typeSpeed);
            } else {
                charIndex--;
                textEl.textContent = currentPhrase.slice(0, charIndex);

                if (charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    timeoutId = setTimeout(tick, holdEmptyPause);
                    return;
                }
                timeoutId = setTimeout(tick, deleteSpeed);
            }
        }

        timeoutId = setTimeout(tick, entranceDelay);

        motionQuery.addEventListener("change", (e) => {
            if (timeoutId) clearTimeout(timeoutId);
            if (e.matches) {
                textEl.textContent = phrases[0];
                if (cursorEl) cursorEl.style.display = "none";
            } else {
                if (cursorEl) cursorEl.style.display = "";
                phraseIndex = 0;
                charIndex = 0;
                isDeleting = false;
                textEl.textContent = "";
                timeoutId = setTimeout(tick, 200);
            }
        });
    }

    /**
     * 2. Statistics Section & Number Counter Animation
     * Where statistics exist:
     * - Animates Fade-In-Up (.fh-fade-in-up)
     * - Counts numbers smoothly
     * - Handshakes with the immediately following section on animationend
     * Returns the immediately following section (so scroll trigger avoids double-animating it)
     */
    function initStatsSection(isReducedMotion) {
        const statsGrid = document.querySelector(
            ".stats-grid, .stats-bar-grid, .metrics-stats-grid, [data-stats-grid]"
        );
        if (!statsGrid) {
            // Gracefully skip if no statistics bar exists on this page
            return null;
        }

        if (!statsGrid.classList.contains("fh-fade-in-up")) {
            statsGrid.classList.add("fh-fade-in-up");
        }

        // Identify all stat number elements
        const statElements = statsGrid.querySelectorAll(
            ".stat-number, .stat-value, .metric-number, .dash-stat-number, [data-stat-counter]"
        );

        const parsedStats = [];
        statElements.forEach((el) => {
            const rawText = el.textContent.trim();
            // Match optional prefix, digits, optional suffix
            const match = rawText.match(/^([^\d]*)(\d+)([^\d]*)$/);
            if (match) {
                parsedStats.push({
                    el: el,
                    prefix: match[1],
                    target: parseInt(match[2], 10),
                    suffix: match[3],
                    original: rawText
                });
            }
        });

        let countersStarted = false;
        function startStatsCounters() {
            if (countersStarted) return;
            countersStarted = true;

            if (motionQuery.matches) {
                parsedStats.forEach((stat) => {
                    stat.el.textContent = stat.original;
                });
                return;
            }

            parsedStats.forEach((stat) => {
                if (typeof gsap !== "undefined") {
                    const counterObj = { val: 0 };
                    stat.el.textContent = stat.prefix + "0" + stat.suffix;
                    gsap.to(counterObj, {
                        val: stat.target,
                        duration: 1.4,
                        ease: "power2.out",
                        onUpdate: function () {
                            stat.el.textContent = stat.prefix + Math.round(counterObj.val) + stat.suffix;
                        },
                        onComplete: function () {
                            stat.el.textContent = stat.original;
                        }
                    });
                } else {
                    // Vanilla JS fallback
                    const startTime = performance.now();
                    const duration = 1400;
                    function step(now) {
                        const progress = Math.min((now - startTime) / duration, 1);
                        const ease = 1 - Math.pow(1 - progress, 2);
                        stat.el.textContent = stat.prefix + Math.round(stat.target * ease) + stat.suffix;
                        if (progress < 1) {
                            requestAnimationFrame(step);
                        } else {
                            stat.el.textContent = stat.original;
                        }
                    }
                    requestAnimationFrame(step);
                }
            });
        }

        statsGrid.addEventListener("animationstart", function (e) {
            if (!e.animationName || e.animationName === "fh-fadeInUp") {
                startStatsCounters();
            }
        });
        // Backup timeout aligned with 1.95s CSS delay
        setTimeout(startStatsCounters, 1950);

        // Sequence Handshake: Immediately following section triggers on animationend
        const statsParentSection = statsGrid.closest("section");
        const nextSection = statsParentSection ? statsParentSection.nextElementSibling : null;

        if (nextSection && nextSection.tagName === "SECTION") {
            if (isReducedMotion) {
                nextSection.classList.add("fh-fade-in-down");
                nextSection.style.opacity = "1";
                nextSection.style.transform = "none";
                nextSection.style.animation = "none";
                return nextSection;
            }

            nextSection.classList.add("fh-scroll-section");
            nextSection.style.opacity = "0";

            let triggered = false;
            function triggerNextSection() {
                if (triggered) return;
                triggered = true;

                statsGrid.removeEventListener("animationend", onStatsAnimationEnd);
                nextSection.style.opacity = "";
                nextSection.classList.add("fh-fade-in-down");

                if (!motionQuery.matches && typeof gsap !== "undefined") {
                    const innerItems = nextSection.querySelectorAll(
                        ".hod-image-wrapper, .section-label, .section-title, .hod-text, .hod-subtext, .hod-signoff, .programme-card, .thrust-card"
                    );
                    if (innerItems.length) {
                        gsap.from(innerItems, {
                            opacity: 0,
                            y: 16,
                            duration: 0.55,
                            stagger: 0.08,
                            ease: "power2.out",
                            clearProps: "all"
                        });
                    }
                }
            }

            function onStatsAnimationEnd(e) {
                if (!e || !e.animationName || e.animationName === "fh-fadeInUp") {
                    triggerNextSection();
                }
            }

            statsGrid.addEventListener("animationend", onStatsAnimationEnd);
            // Safety timeout: 1.95s + 0.7s = 2.65s -> 2.70s fallback
            setTimeout(triggerNextSection, 2700);

            return nextSection;
        }

        return null;
    }

    /**
     * 3. Scroll-Triggered Content Sections (GSAP ScrollTrigger)
     * For all remaining main sections:
     * - Kept at opacity: 0 before entering
     * - Triggered once at ~15% viewport visibility (start: "top 85%")
     * - Adds .fh-fade-in-down
     * - Adds subtle progressive GSAP staggers on inner cards & content
     */
    function initScrollSections(excludedSection, isReducedMotion) {
        const mainSections = Array.from(document.querySelectorAll("main > section"));
        if (!mainSections.length) return;

        // Candidate sections: omit the hero section (first section) and stats section
        const scrollSections = mainSections.filter((sec, idx) => {
            if (idx === 0) return false; // Skip hero section
            if (sec.matches(".stats-section, .stats-bar-section, .metrics-stats-bar")) return false; // Skip stats bar
            if (excludedSection && sec === excludedSection) return false; // Handled by stats completion
            return true;
        });

        if (!scrollSections.length) return;

        if (isReducedMotion) {
            scrollSections.forEach((sec) => {
                sec.classList.add("fh-fade-in-down");
                sec.style.opacity = "1";
                sec.style.transform = "none";
                sec.style.animation = "none";
            });
            return;
        }

        // Apply initial hidden class for zero layout shift
        scrollSections.forEach((sec) => {
            sec.classList.add("fh-scroll-section");
        });

        // Setup GSAP ScrollTrigger
        if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
            gsap.registerPlugin(ScrollTrigger);

            scrollSections.forEach((sec) => {
                ScrollTrigger.create({
                    trigger: sec,
                    start: "top 85%",
                    once: true,
                    onEnter: () => {
                        sec.classList.add("fh-fade-in-down");

                        // Subtle progressive GSAP child staggers
                        const innerCards = sec.querySelectorAll(
                            ".programme-card, .feature-box, .research-showcase, .news-card, .history-card, .vision-card, .facility-card, .leader-card, .staff-card, .gallery-item, .resource-card, .dashboard-card, .advising-card, .pub-card, .level-card, .arrival-card, .artera-touch-card, .artera-map-box, .contact-card, .handbook-card, .thrust-card, .publication-card, .showcase-card, .niaesb-content > div, .about-card"
                        );

                        if (innerCards.length) {
                            gsap.from(innerCards, {
                                opacity: 0,
                                y: 20,
                                duration: 0.6,
                                delay: 0.1,
                                stagger: 0.1,
                                ease: "power2.out",
                                clearProps: "all" // Preserves natural CSS hover transforms & layout
                            });
                        }
                    }
                });
            });
        } else if ("IntersectionObserver" in window) {
            // High-fidelity fallback for when GSAP is unavailable
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("fh-fade-in-down");
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.15 }
            );

            scrollSections.forEach((sec) => observer.observe(sec));
        } else {
            // Direct reveal fallback
            scrollSections.forEach((sec) => sec.classList.add("fh-fade-in-down"));
        }

        // Dynamic reduced-motion preference updates
        motionQuery.addEventListener("change", (e) => {
            if (e.matches) {
                if (typeof ScrollTrigger !== "undefined") {
                    ScrollTrigger.getAll().forEach((st) => st.kill());
                }
                scrollSections.forEach((sec) => {
                    sec.classList.add("fh-fade-in-down");
                    sec.style.opacity = "1";
                    sec.style.transform = "none";
                    sec.style.animation = "none";
                });
            }
        });
    }

    // Auto-initialize when DOM is ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPageAnimations);
    } else {
        initPageAnimations();
    }

    // Support browser back/forward cache (bfcache)
    window.addEventListener("pageshow", () => {
        if (typeof ScrollTrigger !== "undefined") {
            ScrollTrigger.refresh();
        }
    });

})();
