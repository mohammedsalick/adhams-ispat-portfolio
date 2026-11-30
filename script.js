/* Adhams Ispat — shared interactions */
(function () {
  "use strict";

  /* Keep URLs extension-free (e.g. /about/index.html → /about/) */
  if (/^https?:$/.test(location.protocol) && /\/index\.html$/.test(location.pathname)) {
    try {
      history.replaceState(
        null,
        "",
        location.pathname.replace(/index\.html$/, "") + location.search + location.hash
      );
    } catch (e) {
      /* history not available — leave the URL untouched */
    }
  }

  var root = document.documentElement;

  /* ---------------- Theme ---------------- */
  var savedTheme = localStorage.getItem("theme") || "dark";
  root.setAttribute("data-theme", savedTheme);

  var themeToggles = document.querySelectorAll("[data-theme-toggle]");

  function syncTheme() {
    var isDark = root.getAttribute("data-theme") !== "light";
    themeToggles.forEach(function (btn) {
      var icon = btn.querySelector("i");
      if (icon) {
        icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
      }
      btn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    });
  }

  themeToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next =
        root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      syncTheme();
    });
  });
  syncTheme();

  /* ---------------- Year ---------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------------- Header scroll state ---------------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------------- Mobile navigation ---------------- */
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  if (menuBtn && mobileNav) {
    var closeBtn = mobileNav.querySelector("[data-menu-close]");

    function setNav(open) {
      document.body.classList.toggle("nav-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      var icon = menuBtn.querySelector("i");
      if (icon) {
        icon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
      }
    }

    menuBtn.addEventListener("click", function () {
      setNav(!document.body.classList.contains("nav-open"));
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setNav(false);
      });
    }

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = document.querySelectorAll("[data-reveal]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------------- Brand marquee ---------------- */
  document.querySelectorAll("[data-brand-marquee]").forEach(function (el) {
    var count = parseInt(el.getAttribute("data-brand-marquee"), 10) || 21;
    var base = el.getAttribute("data-base") || "images/brands";

    function buildGroup() {
      var group = document.createElement("div");
      group.className = "marquee-group";
      for (var i = 1; i <= count; i++) {
        var pill = document.createElement("div");
        pill.className = "logo-pill";
        var img = document.createElement("img");
        img.src = base + "/brand" + i + ".jpeg";
        img.alt = "Partner brand " + i;
        img.loading = "lazy";
        img.decoding = "async";
        pill.appendChild(img);
        group.appendChild(pill);
      }
      return group;
    }

    var track = document.createElement("div");
    track.className = "marquee-track";
    var clone = buildGroup();
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(buildGroup());
    track.appendChild(clone);
    el.appendChild(track);
  });

  /* ---------------- Brand grid (products page) ---------------- */
  document.querySelectorAll("[data-brand-grid]").forEach(function (grid) {
    var count = parseInt(grid.getAttribute("data-render"), 10) || 21;
    var base = grid.getAttribute("data-base") || "../images/brands";
    for (var i = 1; i <= count; i++) {
      var tile = document.createElement("div");
      tile.className = "logo-tile";
      var img = document.createElement("img");
      img.src = base + "/brand" + i + ".jpeg";
      img.alt = "Partner TMT steel and cement brand " + i;
      img.loading = "lazy";
      img.decoding = "async";
      tile.appendChild(img);
      grid.appendChild(tile);
    }
  });

  /* ---------------- Product grid (products page) ---------------- */
  document.querySelectorAll("[data-product-grid]").forEach(function (grid) {
    var count = parseInt(grid.getAttribute("data-render"), 10) || 14;
    var base = grid.getAttribute("data-base") || "../images/products";
    for (var i = 1; i <= count; i++) {
      var tile = document.createElement("article");
      tile.className = "product-tile";

      var ph = document.createElement("div");
      ph.className = "ph";
      var img = document.createElement("img");
      img.src = base + "/product" + i + ".jpeg";
      img.alt = "Cement and construction material product " + i;
      img.loading = "lazy";
      img.decoding = "async";
      ph.appendChild(img);

      var meta = document.createElement("div");
      meta.className = "meta";
      var name = document.createElement("b");
      name.textContent = "Product " + String(i).padStart(2, "0");
      var tag = document.createElement("span");
      tag.textContent = "In stock";
      meta.appendChild(name);
      meta.appendChild(tag);

      tile.appendChild(ph);
      tile.appendChild(meta);
      grid.appendChild(tile);
    }
  });

  /* ---------------- Contact form → WhatsApp ---------------- */
  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    var status = document.getElementById("formStatus");

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      var name = (document.getElementById("name") || {}).value || "";
      var phone = (document.getElementById("phone") || {}).value || "";
      var email = (document.getElementById("email") || {}).value || "";
      var interest =
        (document.getElementById("interest") || {}).value || "General inquiry";
      var message = (document.getElementById("message") || {}).value || "";

      var text = "*New inquiry from adhams-ispat.infyzen.in*\n\n";
      text += "*Name:* " + name + "\n";
      text += "*Phone:* " + phone + "\n";
      if (email) text += "*Email:* " + email + "\n";
      text += "*Interest:* " + interest + "\n\n";
      text += "*Message:* " + message;

      var url =
        "https://wa.me/919686309211?text=" + encodeURIComponent(text);
      var opened = window.open(url, "_blank", "noopener");

      if (status) {
        status.classList.add("is-visible");
        status.innerHTML =
          '<i class="fa-solid fa-circle-check" aria-hidden="true"></i>' +
          "<span>Opening WhatsApp with your inquiry. If nothing happens, " +
          '<a class="text-link" href="' +
          url +
          '" target="_blank" rel="noopener">tap here</a>.</span>';
      }

      if (!opened) {
        window.location.href = url;
      }
    });
  }
})();
