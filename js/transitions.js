/**
 * ============================================================================
 * ABE UNIUYO - SMOOTH PAGE TRANSITIONS CONTROLLER (js/transitions.js)
 * Seamless, non-jarring transitions between pages and on load
 * ============================================================================
 */

(() => {
  // Mark page as loaded once DOM is ready
  function markPageLoaded() {
    document.body.classList.remove('is-page-leaving');
    document.body.classList.add('page-loaded');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', markPageLoaded);
  } else {
    markPageLoaded();
  }

  // Handle browser back/forward cache restore (bfcache)
  window.addEventListener('pageshow', (event) => {
    document.body.classList.remove('is-page-leaving');
    document.body.classList.add('page-loaded');
  });

  // Intercept internal page link clicks for smooth fade-out exit
  document.addEventListener('click', (event) => {
    // Only handle primary click without modifier keys
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    const anchor = event.target.closest('a');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href) return;

    // Ignore anchors, JS links, protocols, downloads, or target="_blank"
    if (
      href.startsWith('#') ||
      href.startsWith('javascript:') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      anchor.getAttribute('target') === '_blank' ||
      anchor.hasAttribute('download')
    ) {
      return;
    }

    // Determine target URL
    const targetUrl = new URL(anchor.href, window.location.href);

    // Ignore external domains
    if (targetUrl.origin !== window.location.origin) {
      return;
    }

    // If navigating to the same path + search, only hash differs -> let default smooth scroll happen
    if (
      targetUrl.pathname === window.location.pathname &&
      targetUrl.search === window.location.search &&
      targetUrl.hash
    ) {
      return;
    }

    // Don't transition if navigating to identical exact URL
    if (targetUrl.href === window.location.href) {
      return;
    }

    // If browser supports native View Transition for document navigations, let it handle smoothly
    if ('startViewTransition' in document && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      // Modern browsers with @view-transition handle it automatically.
      // We still add a subtle exit class for perfect visual consistency.
      event.preventDefault();
      document.body.classList.add('is-page-leaving');

      setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 180);
      return;
    }

    // Universal fallback: smooth fade exit, then navigate
    event.preventDefault();
    document.body.classList.add('is-page-leaving');

    setTimeout(() => {
      window.location.href = targetUrl.href;
    }, 180);
  });
})();

