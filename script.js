/* ---------------------------------------------------------
   Gaurav Bhattarai — portfolio interactions
   --------------------------------------------------------- */

(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.getElementById("site-header");
  var navToggle = document.getElementById("nav-toggle");
  var navList = document.getElementById("nav-list");
  var themeToggle = document.getElementById("theme-toggle");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.length > 1 ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  /* ----- Theme toggle ----- */

  function setTheme(theme, persist) {
    root.dataset.theme = theme;

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }

    if (persist) {
      try {
        localStorage.setItem("theme", theme);
      } catch (e) {
        /* localStorage can be unavailable in private mode; ignore. */
      }
    }
  }

  setTheme(root.dataset.theme === "light" ? "light" : "dark", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next, true);
    });
  }

  /* ----- Mobile menu ----- */

  function closeMenu() {
    if (!header || !navToggle) return;
    header.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  if (header && navToggle && navList) {
    navToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navList.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* ----- Header shadow after scrolling ----- */

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ----- Active navigation link ----- */

  if ("IntersectionObserver" in window && sections.length) {
    var linkById = {};
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href");
      if (id && id.length > 1) linkById[id.slice(1)] = link;
    });

    var activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          navLinks.forEach(function (link) {
            link.classList.remove("is-active");
          });

          var current = linkById[entry.target.id];
          if (current) current.classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      activeObserver.observe(section);
    });
  }

  /* ----- Reveal on scroll ----- */

  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if ("IntersectionObserver" in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ----- Footer year ----- */

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
