/* =========================================================
   FrameForm Guest — interactie
   Vanilla JS, geen dependencies. Alles faalt stil als een
   element ontbreekt, zodat je secties kunt weghalen zonder
   dat de rest omvalt.
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Jaartal in de footer ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Header krijgt een rand zodra je scrollt ---------- */
  var header = document.getElementById("site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobiel menu ---------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Sluit na het kiezen van een link, en met Escape.
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    // Terug naar desktop: reset de staat zodat het menu niet verborgen blijft.
    window.matchMedia("(min-width: 861px)").addEventListener("change", function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ---------- Actieve link in de navigatie ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-current", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Elementen laten verschijnen bij het scrollen ---------- */
  var revealables = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        // Kleine trapsgewijze vertraging binnen één zichtbare groep.
        entry.target.style.transitionDelay = Math.min(i * 70, 280) + "ms";
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealables.forEach(function (el) { revealer.observe(el); });
  }

  /* ---------- Tellers in de balk met kerncijfers ---------- */
  var counters = document.querySelectorAll("[data-count]");
  var runCounter = function (el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1400;
    var start = null;

    if (reduceMotion) {
      el.textContent = prefix + target.toLocaleString("nl-NL") + suffix;
      return;
    }

    var tick = function (now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      el.textContent = prefix + Math.round(target * eased).toLocaleString("nl-NL") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (counters.length) {
    if ("IntersectionObserver" in window) {
      var countObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { countObserver.observe(el); });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* =========================================================
     Prijzen + rekentool
     Eén bron van waarheid voor de bedragen: pas ze hier en in
     de data-attributen van de prijskaarten samen aan.
     ========================================================= */
  var PLANS = {
    starter: { name: "Starter", monthly: 29, yearly: 24 },
    pro:     { name: "Pro",     monthly: 59, yearly: 49 },
    studio:  { name: "Studio",  monthly: 99, yearly: 82 }
  };

  var billing = "monthly"; // of "yearly"

  var euro = function (value) {
    return new Intl.NumberFormat("nl-NL", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0
    }).format(value);
  };

  /* ---------- Schakelaar maandelijks / jaarlijks ---------- */
  var billingSwitch = document.getElementById("billing-switch");
  var labelMonthly = document.getElementById("label-monthly");
  var labelYearly = document.getElementById("label-yearly");

  var paintPrices = function () {
    var yearly = billing === "yearly";

    document.querySelectorAll(".price-card").forEach(function (card) {
      var amount = card.querySelector(".amount");
      var note = card.querySelector("[data-note]");
      if (amount) {
        var value = parseInt(amount.getAttribute(yearly ? "data-yearly" : "data-monthly"), 10);
        if (!isNaN(value)) amount.textContent = euro(value);
      }
      if (note) {
        note.textContent = yearly
          ? "Per maand, jaarlijks gefactureerd"
          : "Maandelijks gefactureerd";
      }
    });

    if (labelMonthly) labelMonthly.classList.toggle("is-active", !yearly);
    if (labelYearly) labelYearly.classList.toggle("is-active", yearly);
    if (billingSwitch) {
      billingSwitch.setAttribute("aria-checked", String(yearly));
      billingSwitch.setAttribute(
        "aria-label",
        yearly ? "Schakel naar maandelijkse facturatie" : "Schakel naar jaarlijkse facturatie"
      );
    }
  };

  if (billingSwitch) {
    billingSwitch.addEventListener("click", function () {
      billing = billing === "yearly" ? "monthly" : "yearly";
      paintPrices();
      paintCalc();
    });
  }

  /* ---------- Rekentool ---------- */
  var calc = document.getElementById("calc");
  var weddings = document.getElementById("weddings");
  var price = document.getElementById("price");
  var attach = document.getElementById("attach");
  var plan = document.getElementById("plan");

  var out = {
    weddings: document.getElementById("weddings-out"),
    price: document.getElementById("price-out"),
    attach: document.getElementById("attach-out"),
    net: document.getElementById("net"),
    netSub: document.getElementById("net-sub"),
    gross: document.getElementById("gross"),
    cost: document.getElementById("cost"),
    breakeven: document.getElementById("breakeven")
  };

  function paintCalc() {
    if (!calc || !weddings || !price || !attach || !plan) return;

    var w = parseInt(weddings.value, 10);
    var p = parseInt(price.value, 10);
    var a = parseInt(attach.value, 10);
    var chosen = PLANS[plan.value] || PLANS.pro;
    var monthlyCost = billing === "yearly" ? chosen.yearly : chosen.monthly;

    var paidWeddings = Math.round((w * a) / 100);
    var gross = paidWeddings * p;
    var annualCost = monthlyCost * 12;
    var net = gross - annualCost;
    var breakeven = p > 0 ? Math.ceil(annualCost / p) : 0;

    if (out.weddings) out.weddings.textContent = String(w);
    if (out.price) out.price.textContent = euro(p);
    if (out.attach) out.attach.textContent = a + "%";

    if (out.net) out.net.textContent = euro(net);
    if (out.gross) out.gross.textContent = euro(gross) + " (" + paidWeddings + "×)";
    if (out.cost) out.cost.textContent = euro(annualCost) + " p/j";
    if (out.breakeven) {
      out.breakeven.textContent = breakeven === 1 ? "1 bruiloft" : breakeven + " bruiloften";
    }
    if (out.netSub) {
      out.netSub.textContent =
        "per jaar, na aftrek van " + chosen.name +
        (billing === "yearly" ? " (jaarlijks gefactureerd)" : " (maandelijks gefactureerd)");
    }
  }

  if (calc) {
    ["input", "change"].forEach(function (evt) {
      calc.addEventListener(evt, paintCalc);
    });
  }

  paintPrices();
  paintCalc();
})();
