/**
 * ============================================================================
 * ABE UNIUYO - WEBSITE SEARCH INTERFACE CONTROLLER (js/search.js)
 * Live Quick-Search Modal matching Stitch Academic Editorial Design System
 * ============================================================================
 */

(() => {
  // Website searchable directory
  const SEARCH_INDEX = [
    {
      title: "Home & Department Overview",
      url: "index.html",
      category: "Overview",
      keywords: "home main landing engineering agriculture biosystems highlights welcome uniuyo",
      desc: "Agricultural & Biosystems Engineering department portal, news & strategic priorities."
    },
    {
      title: "About the Department",
      url: "about.html",
      category: "Department",
      keywords: "about history mission vision coren nuc accreditation leadership philosophy",
      desc: "Department history, vision, mission, leadership, and COREN/NUC full accreditation status."
    },
    {
      title: "Academic Programmes (B.Eng, PGD, M.Eng, Ph.D)",
      url: "programmes.html",
      category: "Academics",
      keywords: "programmes courses curriculum degrees b.eng pgd m.eng ph.d undergraduate postgraduate admissions",
      desc: "Undergraduate B.Eng, Post-Graduate Diploma (PGD), Masters, and Doctoral engineering pathways."
    },
    {
      title: "Faculty & Staff Directory",
      url: "staff.html",
      category: "Faculty",
      keywords: "staff lecturers professors faculty hod technologists engineers directory office hours",
      desc: "Academic faculty members, lecturers, laboratory technologists, and academic profiles."
    },
    {
      title: "Research Laboratories & Innovations",
      url: "research.html",
      category: "Research",
      keywords: "research laboratories grants projects publications soil water farm power machinery food processing",
      desc: "Soil & Water, Farm Power, Post-Harvest processing labs, and departmental publications."
    },
    {
      title: "NIAESB Student Branch & Activities",
      url: "students.html",
      category: "Students",
      keywords: "students niaesb branch association executive council mentorship events leadership activities",
      desc: "Student chapter activities, executive council, mentorship, and engineering competitions."
    },
    {
      title: "Department Digital Library & Archives",
      url: "library.html",
      category: "Library",
      keywords: "library books textbooks journals theses dissertations past questions exam papers e-books archive",
      desc: "Textbooks, e-books, journals, dissertations, and past examination archive."
    },
    {
      title: "Department News & Announcements",
      url: "news.html",
      category: "News",
      keywords: "news events calendar seminars bulletins workshops conferences notices updates",
      desc: "Department updates, academic calendars, technical workshops, and public lectures."
    },
    {
      title: "Photo & Video Gallery",
      url: "gallery.html",
      category: "Media",
      keywords: "gallery photos pictures media documentary video fieldwork laboratories campus life",
      desc: "Visual records of field engineering, laboratory experiments, and student life."
    },
    {
      title: "Contact & Location Inquiries",
      url: "contact.html",
      category: "Contact",
      keywords: "contact address location email phone map town campus inquiry office reach us",
      desc: "Department office locations, email, phone lines, map, and inquiry form."
    },
    {
      title: "Student Portal Login",
      url: "login.html",
      category: "Portal",
      keywords: "login authenticate sign in portal student account library registration number matric",
      desc: "Student authentication gateway for library access and departmental services."
    },
    {
      title: "Uniuyo Official Student Portal",
      url: "https://students.uniuyo.edu.ng/",
      category: "External Portal",
      keywords: "student portal uniuyo official university courses fees registration results payments",
      desc: "University of Uyo official portal for semester course registration and results."
    },
    {
      title: "Soil & Water Conservation Engineering",
      url: "research.html",
      category: "Specialization",
      keywords: "soil water irrigation hydrology erosion drainage climate dams conservation",
      desc: "Drainage, hydrology, irrigation systems, and erosion mitigation research studies."
    },
    {
      title: "Farm Power & Machinery Engineering",
      url: "research.html",
      category: "Specialization",
      keywords: "farm power machinery tractors mechanization tillage automation equipment robotics",
      desc: "Tractors, tillage equipment, precision agriculture, and field automation technologies."
    },
    {
      title: "Post-Harvest Technology & Food Process",
      url: "research.html",
      category: "Specialization",
      keywords: "post-harvest food storage processing solar drying preservation silos refrigeration cassava",
      desc: "Solar drying, storage silos, cassava processing, and refrigeration engineering."
    },
    {
      title: "COREN & NUC Accreditation Status",
      url: "about.html#accreditation",
      category: "Accreditation",
      keywords: "coren nuc accreditation certified engineer standards compliance regulation",
      desc: "Full accreditation certificates and regulatory compliance details for all programmes."
    }
  ];

  let modalEl = null;
  let inputEl = null;
  let resultsListEl = null;
  let noResultsEl = null;
  let lastActiveTrigger = null;
  let selectedIndex = -1;

  // Ensure modal DOM elements exist
  function ensureModal() {
    if (document.getElementById("siteSearchModal")) {
      modalEl = document.getElementById("siteSearchModal");
      inputEl = document.getElementById("siteSearchInput");
      resultsListEl = document.getElementById("searchResultsList");
      noResultsEl = document.getElementById("searchNoResults");
      return;
    }

    const modalMarkup = `
      <div id="siteSearchModal" class="site-search-modal" role="dialog" aria-modal="true" aria-label="Website Search" hidden>
        <div class="search-modal-backdrop" id="searchModalBackdrop"></div>
        <div class="search-modal-dialog">
          <div class="search-modal-header">
            <span class="material-symbols-outlined search-modal-icon">search</span>
            <input type="search" id="siteSearchInput" class="search-modal-input" placeholder="Search pages, programmes, staff, research..." autocomplete="off" spellcheck="false" aria-label="Search query">
            <button type="button" class="search-modal-close" id="searchModalClose" aria-label="Close search (Esc)">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          <div class="search-modal-body">
            <div class="search-hints-row">
              <span class="search-hint-badge" id="searchResultCount">Quick Directory</span>
              <span class="search-shortcut-hint">Press <strong>ESC</strong> to close</span>
            </div>
            <div class="search-results-list" id="searchResultsList" role="listbox"></div>
            <div class="search-no-results hidden" id="searchNoResults">
              <span class="material-symbols-outlined">search_off</span>
              <p>No matching pages or resources found. Try another search term.</p>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalMarkup);

    modalEl = document.getElementById("siteSearchModal");
    inputEl = document.getElementById("siteSearchInput");
    resultsListEl = document.getElementById("searchResultsList");
    noResultsEl = document.getElementById("searchNoResults");

    // Close handlers
    const closeBtn = document.getElementById("searchModalClose");
    const backdrop = document.getElementById("searchModalBackdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeSearch);
    if (backdrop) backdrop.addEventListener("click", closeSearch);

    // Live filtering listener
    inputEl.addEventListener("input", () => {
      renderResults(inputEl.value.trim());
    });

    // Keyboard navigation within modal
    inputEl.addEventListener("keydown", handleKeyNavigation);
  }

  // Render search results matching query
  function renderResults(query) {
    if (!resultsListEl) return;

    selectedIndex = -1;
    const lowerQuery = query.toLowerCase();

    let matches = [];
    if (!lowerQuery) {
      // Default: show popular destinations
      matches = SEARCH_INDEX.slice(0, 7);
    } else {
      matches = SEARCH_INDEX.filter((item) => {
        return (
          item.title.toLowerCase().includes(lowerQuery) ||
          item.keywords.toLowerCase().includes(lowerQuery) ||
          item.desc.toLowerCase().includes(lowerQuery) ||
          item.category.toLowerCase().includes(lowerQuery)
        );
      });
    }

    const countLabel = document.getElementById("searchResultCount");
    if (countLabel) {
      countLabel.textContent = lowerQuery
        ? `${matches.length} Result${matches.length === 1 ? "" : "s"}`
        : "Quick Directory";
    }

    if (matches.length === 0) {
      resultsListEl.innerHTML = "";
      if (noResultsEl) noResultsEl.classList.remove("hidden");
      return;
    }

    if (noResultsEl) noResultsEl.classList.add("hidden");

    resultsListEl.innerHTML = matches
      .map((item, index) => {
        const isExternal = item.url.startsWith("http");
        const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
          <a href="${item.url}" class="search-result-item" role="option" data-index="${index}" ${targetAttr}>
            <div class="search-result-info">
              <span class="search-result-title">${escapeHtml(item.title)}</span>
              <span class="search-result-desc">${escapeHtml(item.desc)}</span>
            </div>
            <span class="search-result-badge">${escapeHtml(item.category)}</span>
          </a>
        `;
      })
      .join("");
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Keyboard navigation
  function handleKeyNavigation(e) {
    const items = resultsListEl ? resultsListEl.querySelectorAll(".search-result-item") : [];
    if (!items.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % items.length;
      updateSelection(items);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + items.length) % items.length;
      updateSelection(items);
    } else if (e.key === "Enter") {
      if (selectedIndex >= 0 && items[selectedIndex]) {
        e.preventDefault();
        items[selectedIndex].click();
      }
    }
  }

  function updateSelection(items) {
    items.forEach((item, idx) => {
      if (idx === selectedIndex) {
        item.classList.add("is-selected");
        item.scrollIntoView({ block: "nearest" });
      } else {
        item.classList.remove("is-selected");
      }
    });
  }

  // Open Search Modal
  function openSearch(e) {
    if (e && e.preventDefault) e.preventDefault();
    lastActiveTrigger = document.activeElement;

    ensureModal();

    modalEl.removeAttribute("hidden");
    // Trigger CSS animation frame
    requestAnimationFrame(() => {
      modalEl.classList.add("is-open");
      document.body.style.overflow = "hidden";
      if (inputEl) {
        inputEl.value = "";
        renderResults("");
        inputEl.focus();
      }
    });
  }

  // Close Search Modal
  function closeSearch() {
    if (!modalEl) return;

    modalEl.classList.remove("is-open");
    document.body.style.overflow = "";

    setTimeout(() => {
      modalEl.setAttribute("hidden", "true");
      if (lastActiveTrigger && typeof lastActiveTrigger.focus === "function") {
        lastActiveTrigger.focus();
      }
    }, 200);
  }

  // Global keydown (Esc to close, / or Ctrl+K to open)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalEl && modalEl.classList.contains("is-open")) {
      closeSearch();
      return;
    }

    // Ctrl+K / Cmd+K or Slash to open search when not typing in an input
    const isEditing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "/" && !isEditing) {
      e.preventDefault();
      openSearch();
    }
  });

  // Attach click listener to search triggers across the document
  function bindTriggers() {
    ensureModal();
    const triggers = document.querySelectorAll(
      ".header-actions .search-btn, #siteSearchBtn, [data-open-search]"
    );
    triggers.forEach((btn) => {
      btn.addEventListener("click", openSearch);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindTriggers);
  } else {
    bindTriggers();
  }

  // Expose to window for external script calls if needed
  window.abeSiteSearch = {
    open: openSearch,
    close: closeSearch
  };
})();

