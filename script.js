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

  /* ---------------- Theme ---------------- */
  /* Dark mode removed — light theme only. Previously:
  var root = document.documentElement;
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
  */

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

  /* ---------------- Footer wordmark reveal ---------------- */
  var footerWords = document.querySelectorAll(".footer-word");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var footerIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            footerIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    footerWords.forEach(function (el) {
      footerIO.observe(el);
    });
  } else {
    footerWords.forEach(function (el) {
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
      tile.style.setProperty("--d", Math.min(i, 14) * 0.035 + "s");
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
      tile.style.setProperty("--d", Math.min(i, 14) * 0.035 + "s");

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

  /* ---------------- Motion & polish ---------------- */
  var motionOK =
    !window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;

  if (motionOK) {
    function scrollRatio() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    }

    function syncScrollChrome() {
      var p = scrollRatio();
      document.documentElement.style.setProperty("--scroll-p", p.toFixed(4));
      document.documentElement.style.setProperty(
        "--scroll-deg",
        Math.round(p * 360) + "deg"
      );
    }

    var progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    progress.appendChild(document.createElement("span"));
    document.body.appendChild(progress);

    var toTop = document.createElement("button");
    toTop.className = "to-top";
    toTop.type = "button";
    toTop.setAttribute("aria-label", "Back to top");
    toTop.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
    document.body.appendChild(toTop);
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function onPolishScroll() {
      syncScrollChrome();
      toTop.classList.toggle("is-visible", window.scrollY > 600);
    }
    window.addEventListener("scroll", onPolishScroll, { passive: true });
    window.addEventListener("resize", onPolishScroll, { passive: true });
    onPolishScroll();

    /* Count up the stat figures when they enter view */
    function numberNode(el) {
      var found = null;
      Array.prototype.forEach.call(el.childNodes, function (node) {
        if (node.nodeType === 3 && /\d/.test(node.nodeValue)) found = node;
      });
      return found;
    }

    var stats = document.querySelectorAll(".stats .num");
    if ("IntersectionObserver" in window && stats.length) {
      stats.forEach(function (el) {
        var node = numberNode(el);
        if (!node) return;
        var value = parseInt(node.nodeValue.replace(/\D/g, ""), 10);
        if (isNaN(value)) return;
        el.setAttribute("data-count", String(value));
        node.nodeValue = "0";
      });

      var statObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            statObserver.unobserve(entry.target);
            var node = numberNode(entry.target);
            if (!node) return;
            var target = parseInt(entry.target.getAttribute("data-count"), 10);
            if (isNaN(target)) return;
            var start = performance.now();
            var duration = 1200;

            function tick(now) {
              var t = Math.min(1, (now - start) / duration);
              var eased = 1 - Math.pow(1 - t, 3);
              node.nodeValue = String(Math.round(target * eased));
              if (t < 1) requestAnimationFrame(tick);
              else node.nodeValue = String(target);
            }
            requestAnimationFrame(tick);
          });
        },
        { threshold: 0.6 }
      );
      stats.forEach(function (el) {
        statObserver.observe(el);
      });
    }

    if (canHover) {
      document.querySelectorAll(".btn-primary").forEach(function (btn) {
        btn.addEventListener("pointermove", function (e) {
          var r = btn.getBoundingClientRect();
          btn.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
          btn.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
        });
      });

      document.querySelectorAll(".supply-card, .value-card").forEach(function (card) {
        card.addEventListener("pointermove", function (e) {
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
          card.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
          card.style.setProperty("--mx", ((x + 0.5) * 100).toFixed(1) + "%");
          card.style.setProperty("--my", ((y + 0.5) * 100).toFixed(1) + "%");
        });
        card.addEventListener("pointerleave", function () {
          card.style.removeProperty("--rx");
          card.style.removeProperty("--ry");
        });
      });
    }
  }

  document.querySelectorAll(".cta").forEach(function (cta) {
    if (cta.querySelector(".cta-orb")) return;
    ["a", "b"].forEach(function (side) {
      var orb = document.createElement("span");
      orb.className = "cta-orb cta-orb--" + side;
      orb.setAttribute("aria-hidden", "true");
      cta.appendChild(orb);
    });
  });
})();
