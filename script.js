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

    function onPolishScroll() {
      syncScrollChrome();
    }
    window.addEventListener("scroll", onPolishScroll, { passive: true });
    window.addEventListener("resize", onPolishScroll, { passive: true });
    onPolishScroll();

    /* Single semi-circle radial floating widget (replaces cluttered floating buttons) */
    var legacyFloat = document.querySelector(".floating-actions");
    if (legacyFloat) {
      var isRoot = !/\/(about|products|comparison|terms|estimator|contact)(\/|$)/.test(location.pathname);
      var estHref = isRoot ? "estimator/" : "../estimator/";

      var radial = document.createElement("div");
      radial.className = "fab-radial";
      radial.innerHTML =
        '<div class="fab-arc" id="fabArc" aria-hidden="true">' +
          '<a href="' + estHref + '" class="fab-item fab-item--est" aria-label="TMT Weight Estimator" style="transition-delay:0.04s">' +
            '<i class="fa-solid fa-calculator"></i><span class="fab-label">Weight estimator</span>' +
          '</a>' +
          '<a href="tel:+919686309211" class="fab-item fab-item--call" aria-label="Call +91 96863 09211" style="transition-delay:0.08s">' +
            '<i class="fa-solid fa-phone"></i><span class="fab-label">Call us</span>' +
          '</a>' +
          '<a href="https://wa.me/919686309211" target="_blank" rel="noopener" class="fab-item fab-item--wa" aria-label="Chat on WhatsApp" style="transition-delay:0.12s">' +
            '<i class="fa-brands fa-whatsapp"></i><span class="fab-label">WhatsApp</span>' +
          '</a>' +
        '</div>' +
        '<button type="button" class="fab-trigger" aria-expanded="false" aria-controls="fabArc" aria-label="Quick actions menu">' +
          '<i class="fa-solid fa-plus"></i>' +
        '</button>';

      legacyFloat.replaceWith(radial);

      var trigger = radial.querySelector(".fab-trigger");
      var arc = radial.querySelector(".fab-arc");

      function setRadial(open) {
        radial.classList.toggle("is-open", open);
        trigger.setAttribute("aria-expanded", String(open));
        arc.setAttribute("aria-hidden", String(!open));
      }

      trigger.addEventListener("click", function (e) {
        e.stopPropagation();
        setRadial(!radial.classList.contains("is-open"));
      });

      document.addEventListener("click", function (e) {
        if (!radial.contains(e.target)) setRadial(false);
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setRadial(false);
      });
    }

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

  /* ---------------- Steel Weight Estimator ---------------- */
  var estimator = document.querySelector("[data-steel-estimator]");
  if (estimator) {
    var brandSelect = estimator.querySelector("#estBrand");
    var diaSelect = estimator.querySelector("#estDia");
    var rodsInput = estimator.querySelector("#estRods");
    var perRodOut = estimator.querySelector("#estPerRod");
    var kgOut = estimator.querySelector("#estKg");
    var mtOut = estimator.querySelector("#estMt");

    var brandWeights = {
      standard: { 8: [4.74, 4.74], 10: [7.40, 7.40], 12: [10.66, 10.66], 16: [18.96, 18.96], 20: [29.63, 29.63], 25: [46.30, 46.30] },
      tata:     { 8: [4.70, 4.74], 10: [7.35, 7.40], 12: [10.50, 10.66], 16: [18.80, 18.96], 20: [29.40, 29.63], 25: [46.00, 46.30] },
      jsw:      { 8: [4.68, 4.74], 10: [7.32, 7.40], 12: [10.50, 10.66], 16: [18.78, 18.96], 20: [29.40, 29.63], 25: [45.95, 46.30] },
      sail:     { 8: [4.74, 4.82], 10: [7.40, 7.52], 12: [10.66, 10.80], 16: [18.96, 19.20], 20: [29.63, 29.95], 25: [46.30, 46.75] },
      vizag:    { 8: [4.72, 4.80], 10: [7.38, 7.48], 12: [10.60, 10.75], 16: [18.90, 19.10], 20: [29.55, 29.85], 25: [46.20, 46.60] },
      jindal:   { 8: [4.70, 4.75], 10: [7.35, 7.42], 12: [10.55, 10.68], 16: [18.85, 18.98], 20: [29.45, 29.65], 25: [46.05, 46.35] },
      kamdhenu: { 8: [4.55, 4.74], 10: [7.15, 7.40], 12: [10.35, 10.66], 16: [18.50, 18.96], 20: [29.05, 29.63], 25: [45.50, 46.30] }
    };

    function fmtKg(val) {
      return val.toLocaleString("en-IN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }

    function updateEstimate() {
      var brand = brandSelect ? brandSelect.value : "standard";
      var dia = diaSelect.value;
      var rods = Math.max(0, parseInt(rodsInput.value, 10) || 0);
      var range = (brandWeights[brand] && brandWeights[brand][dia]) || [0, 0];
      var minRod = range[0];
      var maxRod = range[1];
      var isExact = minRod === maxRod;

      if (perRodOut) {
        perRodOut.textContent = isExact
          ? minRod.toFixed(2) + " kg"
          : minRod.toFixed(2) + "–" + maxRod.toFixed(2) + " kg";
      }

      var minTotal = minRod * rods;
      var maxTotal = maxRod * rods;

      kgOut.textContent = isExact
        ? fmtKg(minTotal) + " kg"
        : fmtKg(minTotal) + "–" + fmtKg(maxTotal) + " kg";

      mtOut.textContent = isExact
        ? (minTotal / 1000).toFixed(3) + " MT"
        : (minTotal / 1000).toFixed(2) + "–" + (maxTotal / 1000).toFixed(2) + " MT";
    }

    if (brandSelect) brandSelect.addEventListener("change", updateEstimate);
    diaSelect.addEventListener("change", updateEstimate);
    rodsInput.addEventListener("input", updateEstimate);
    updateEstimate();
  }

  /* ---------------- Steel weight estimator page ---------------- */
  var consoleEl = document.querySelector("[data-estimator-console]");
  if (consoleEl) {
    var consoleBrandSelect = consoleEl.querySelector("#estConsoleBrand");
    var diaInput = consoleEl.querySelector("#estDiameter");
    var lengthInput = consoleEl.querySelector("#estLength");
    var qtyInput = consoleEl.querySelector("#estQty");
    var shareLink = consoleEl.querySelector("#estWhatsapp");
    var gauge = consoleEl.querySelector("#estGauge");
    var gaugeLabel = consoleEl.querySelector("#estGaugeLabel");
    var outputs = {
      kg: consoleEl.querySelector("#estTotalKg"),
      mt: consoleEl.querySelector("#estTotalMt"),
      perM: consoleEl.querySelector("#estPerM"),
      perRod: consoleEl.querySelector("#estPerRod"),
      rods: consoleEl.querySelector("#estRodsPerTonne")
    };
    var diaButtons = document.querySelectorAll("[data-dia]");

    var brandFactors = {
      standard: { label: "IS 1786 Standard (Nominal)", min: 1.0, max: 1.0 },
      tata:     { label: "Tata Tiscon (Fe 550D)", min: 0.990, max: 1.000 },
      jsw:      { label: "JSW Neosteel (Fe 550D)", min: 0.988, max: 1.000 },
      sail:     { label: "SAIL SeQR", min: 1.000, max: 1.015 },
      vizag:    { label: "Vizag Steel (RINL)", min: 0.996, max: 1.010 },
      jindal:   { label: "Jindal Panther (Fe 550D)", min: 0.992, max: 1.002 },
      kamdhenu: { label: "Kamdhenu NXT", min: 0.965, max: 1.000 }
    };

    function bounded(input, fallback, min, max) {
      var value = parseFloat(input.value);
      if (!isFinite(value)) return fallback;
      return Math.min(max, Math.max(min, value));
    }

    function number(value, digits) {
      return value.toLocaleString("en-IN", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      });
    }

    function fmtRange(minVal, maxVal, digits, suffix) {
      if (Math.abs(maxVal - minVal) < 0.0001) {
        return number(minVal, digits) + (suffix || "");
      }
      return number(minVal, digits) + "–" + number(maxVal, digits) + (suffix || "");
    }

    function updateWeight() {
      var dia = bounded(diaInput, 12, 6, 40);
      var length = bounded(lengthInput, 12, 1, 18);
      var rods = Math.round(bounded(qtyInput, 100, 1, 100000));
      var brandKey = consoleBrandSelect ? consoleBrandSelect.value : "standard";
      var brand = brandFactors[brandKey] || brandFactors.standard;

      var baseKgPerM = (dia * dia) / 162;
      var minPerM = baseKgPerM * brand.min;
      var maxPerM = baseKgPerM * brand.max;

      var minPerRod = minPerM * length;
      var maxPerRod = maxPerM * length;

      var minTotal = minPerRod * rods;
      var maxTotal = maxPerRod * rods;

      var minRodsTonne = Math.floor(1000 / maxPerRod);
      var maxRodsTonne = Math.floor(1000 / minPerRod);

      outputs.kg.textContent = fmtRange(minTotal, maxTotal, 1, " kg");
      outputs.mt.textContent = fmtRange(minTotal / 1000, maxTotal / 1000, 3, " MT");
      outputs.perM.textContent = fmtRange(minPerM, maxPerM, 3, " kg");
      outputs.perRod.textContent = fmtRange(minPerRod, maxPerRod, 2, " kg");
      outputs.rods.textContent = minRodsTonne === maxRodsTonne
        ? number(minRodsTonne, 0)
        : number(minRodsTonne, 0) + "–" + number(maxRodsTonne, 0);

      if (gauge) {
        gauge.style.width = Math.max(8, Math.min(100, ((dia - 6) / 34) * 100)).toFixed(1) + "%";
      }
      if (gaugeLabel) {
        gaugeLabel.setAttribute(
          "aria-label",
          "Selected diameter " + dia + " millimetres on a 6 to 40 millimetre scale"
        );
      }

      diaButtons.forEach(function (btn) {
        var active = parseFloat(btn.getAttribute("data-dia")) === dia;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (shareLink) {
        var text =
          "*TMT weight estimate from Adhams Ispat*\n\n" +
          "*Brand:* " + brand.label + "\n" +
          "*Diameter:* " + dia + " mm\n" +
          "*Rod length:* " + length + " m\n" +
          "*Rods:* " + rods + "\n\n" +
          "*Total:* " + outputs.kg.textContent + " (" + outputs.mt.textContent + ")\n" +
          "*Per rod:* " + outputs.perRod.textContent + "\n" +
          "*Rods per tonne:* " + outputs.rods.textContent;
        shareLink.href = "https://wa.me/919686309211?text=" + encodeURIComponent(text);
      }
    }

    if (consoleBrandSelect) {
      consoleBrandSelect.addEventListener("change", updateWeight);
    }

    [diaInput, lengthInput, qtyInput].forEach(function (input) {
      input.addEventListener("input", updateWeight);
      input.addEventListener("change", function () {
        var min = parseFloat(input.min);
        var max = parseFloat(input.max);
        var fallback = parseFloat(input.defaultValue);
        var value = bounded(input, fallback, min, max);
        if (input === qtyInput) value = Math.round(value);
        input.value = String(value);
        updateWeight();
      });
    });

    diaButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        diaInput.value = btn.getAttribute("data-dia");
        updateWeight();
        if (btn.classList.contains("est-table-btn")) {
          consoleEl.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "center"
          });
        }
      });
    });

    updateWeight();
  }
})();
