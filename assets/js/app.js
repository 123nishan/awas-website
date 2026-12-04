/**
 * AWAS Lettings and Property Management — Shared Interactive Script
 * Material Design 3 interactions, Hero Quick-Start Router,
 * UK (GBP) / Dubai (AED) market sync, and accessible form validation.
 */
(function () {
  "use strict";

  const AWAS_CONFIG = {
    markets: {
      uk: {
        label: "United Kingdom",
        currencyCode: "GBP",
        budgetPlaceholder: "e.g. £750 per month including bills",
        rentPlaceholder: "e.g. £1,800 pcm or £750 per room",
        areaPlaceholder: "e.g. Zone 3 London, Manchester, University of Leeds",
        whatsappHref: "https://wa.me/447549315735?text=Namaste%20AWAS%2C%20I%20have%20a%20UK%20enquiry",
        whatsappLabel: "WhatsApp UK team"
      },
      dubai: {
        label: "Dubai",
        currencyCode: "AED",
        budgetPlaceholder: "e.g. AED 3,500 per month",
        rentPlaceholder: "e.g. AED 6,500 per month",
        areaPlaceholder: "e.g. Business Bay, Bur Dubai, Dubai Marina",
        whatsappHref: "https://wa.me/447549315735?text=Namaste%20AWAS%2C%20I%20have%20a%20Dubai%20enquiry", /* Replace with Dubai WhatsApp number before launch */
        whatsappLabel: "WhatsApp Dubai team"
      }
    },
    confirmations: {
      tenant: {
        title: "Enquiry received",
        body: "Thanks for telling us what you’re looking for. Our accommodation team will contact you about your enquiry."
      },
      property: {
        title: "Property details received",
        body: "Thank you for the property details. Our team will contact you about the service you selected."
      },
      resident: {
        title: "Resident request received",
        body: "We’ve received your message about your home. We’ll use the contact details you provided to follow up."
      },
      business: {
        title: "Message received",
        body: "Thank you for getting in touch. The relevant AWAS contact will follow up using the details you provided."
      }
    }
  };

  /* 1. Material 3 Modal Navigation Drawer */
  const drawer = document.getElementById("navDrawer");
  const scrim = document.getElementById("drawerScrim");
  const openBtn = document.getElementById("menuOpenBtn");
  const closeBtn = document.getElementById("menuCloseBtn");

  function setDrawerState(isOpen) {
    if (!drawer || !scrim || !openBtn) return;
    drawer.classList.toggle("open", isOpen);
    scrim.classList.toggle("open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    openBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) {
      if (closeBtn) closeBtn.focus();
    } else {
      openBtn.focus();
    }
  }

  if (openBtn && drawer && scrim) {
    openBtn.addEventListener("click", () => setDrawerState(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawerState(false));
    scrim.addEventListener("click", () => setDrawerState(false));
    drawer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { setDrawerState(false); return; }
      if (e.key === "Tab" && drawer.classList.contains("open")) {
        const focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* 2. Desktop Locations Dropdown */
  document.querySelectorAll("[data-dropdown]").forEach((wrap) => {
    const trigger = wrap.querySelector("[data-dropdown-trigger]");
    const menu = wrap.querySelector("[data-dropdown-menu]");
    if (!trigger || !menu) return;
    const toggle = (force) => {
      const next = typeof force === "boolean" ? force : !menu.classList.contains("open");
      menu.classList.toggle("open", next);
      trigger.setAttribute("aria-expanded", String(next));
    };
    trigger.addEventListener("click", (e) => { e.stopPropagation(); toggle(); });
    wrap.addEventListener("keydown", (e) => { if (e.key === "Escape") { toggle(false); trigger.focus(); } });
    document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) toggle(false); });
  });

  /* 3. Homepage Hero Quick-Start Router */
  const heroRouter = document.getElementById("heroRouterForm");
  if (heroRouter) {
    const modeBtns = heroRouter.querySelectorAll("[data-router-mode]");
    const marketSelect = document.getElementById("routerMarket");
    const queryInput = document.getElementById("routerQuery");
    const submitBtn = document.getElementById("routerSubmit");
    let currentMode = "tenant";

    const modeMeta = {
      tenant: {
        ukPlaceholder: "City, university campus, workplace or station…",
        dubaiPlaceholder: "Work, study or Metro area in Dubai…",
        cta: "Start search"
      },
      landlord: {
        ukPlaceholder: "Property postcode or area (e.g. E14, Manchester)…",
        dubaiPlaceholder: "Dubai building or neighbourhood…",
        cta: "Discuss property"
      },
      agency: {
        ukPlaceholder: "Area of listing or agency name…",
        dubaiPlaceholder: "Dubai listing area or agency name…",
        cta: "Agency introductions"
      },
      resident: {
        ukPlaceholder: "Briefly: repair, rent query, or moving out…",
        dubaiPlaceholder: "Briefly: repair, rent query, or moving out…",
        cta: "Open support"
      }
    };

    function syncRouterCopy() {
      const m = marketSelect ? marketSelect.value : "uk";
      const cfg = modeMeta[currentMode] || modeMeta.tenant;
      if (queryInput) queryInput.placeholder = m === "dubai" ? cfg.dubaiPlaceholder : cfg.ukPlaceholder;
      if (submitBtn) submitBtn.textContent = cfg.cta;
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentMode = btn.dataset.routerMode;
        modeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        syncRouterCopy();
      });
    });

    if (marketSelect) marketSelect.addEventListener("change", syncRouterCopy);
    syncRouterCopy();

    heroRouter.addEventListener("submit", (e) => {
      e.preventDefault();
      const market = marketSelect ? marketSelect.value : "uk";
      const area = queryInput ? queryInput.value.trim() : "";
      const q = new URLSearchParams();
      q.set("market", market);
      if (area) q.set("area", area);

      if (currentMode === "tenant") {
        window.location.href = market === "dubai"
          ? `locations/dubai.html?${q.toString()}#dubai-enquiry`
          : `find-accommodation.html?${q.toString()}#search-form`;
      } else if (currentMode === "landlord") {
        window.location.href = `landlords.html?${q.toString()}#landlord-form`;
      } else if (currentMode === "agency") {
        window.location.href = `agencies.html?${q.toString()}#agency-form`;
      } else {
        window.location.href = "resident-support.html#resident-form";
      }
    });
  }

  /* 4. Market & URL Carry-Over (UK GBP / Dubai AED + Area) */
  const params = new URLSearchParams(window.location.search);
  const defaultMarket = document.body.dataset.defaultMarket || "uk";
  let activeMarket = (params.get("market") || defaultMarket).toLowerCase();
  if (!AWAS_CONFIG.markets[activeMarket]) activeMarket = "uk";

  function applyMarket(marketKey) {
    const cfg = AWAS_CONFIG.markets[marketKey] || AWAS_CONFIG.markets.uk;
    activeMarket = marketKey;
    document.querySelectorAll("[data-market-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.marketBtn === marketKey));
    });
    document.querySelectorAll("[data-market-input]").forEach((i) => { i.value = cfg.label; });
    document.querySelectorAll("[data-currency-label]").forEach((el) => { el.textContent = cfg.currencyCode; });
    document.querySelectorAll("[data-budget-input]").forEach((i) => { i.placeholder = cfg.budgetPlaceholder; });
    document.querySelectorAll("[data-rent-input]").forEach((i) => { i.placeholder = cfg.rentPlaceholder; });
    document.querySelectorAll("[data-area-input]").forEach((i) => { i.placeholder = cfg.areaPlaceholder; });
    document.querySelectorAll("[data-market-whatsapp]").forEach((link) => {
      link.href = cfg.whatsappHref;
      const t = link.querySelector("[data-wa-text]");
      if (t) t.textContent = cfg.whatsappLabel;
    });
    document.querySelectorAll("[data-uk-only]").forEach((el) => {
      el.classList.toggle("hidden", marketKey !== "uk");
    });
    document.querySelectorAll("[data-market-summary]").forEach((el) => {
      el.textContent = `${cfg.label} (${cfg.currencyCode})`;
    });
  }

  document.querySelectorAll("[data-market-btn]").forEach((btn) => {
    btn.addEventListener("click", () => applyMarket(btn.dataset.marketBtn));
  });
  applyMarket(activeMarket);

  // Pre-fill area field if carried from Hero Quick-Start Bar
  const carriedArea = params.get("area");
  if (carriedArea) {
    document.querySelectorAll("[data-area-input]").forEach((input) => {
      if (!input.value) input.value = carriedArea;
    });
  }

  /* 5. Choice Chips & Pre-selection */
  document.querySelectorAll("[data-chip-group]").forEach((group) => {
    const targetId = group.dataset.chipTarget;
    const hiddenInput = targetId ? document.getElementById(targetId) : null;
    const chips = group.querySelectorAll("[data-chip-value]");

    const selectChip = (val) => {
      chips.forEach((chip) => {
        const isMatch = chip.dataset.chipValue === val;
        chip.setAttribute("aria-pressed", String(isMatch));
        chip.classList.toggle("selected", isMatch);
      });
      if (hiddenInput) hiddenInput.value = val;
      if (group.dataset.chipGroup === "property-service") {
        const agencyFields = document.getElementById("agencyExtraFields");
        if (agencyFields) agencyFields.classList.toggle("hidden", val !== "Agency introductions");
      }
    };

    chips.forEach((chip) => chip.addEventListener("click", () => selectChip(chip.dataset.chipValue)));

    const paramKey = group.dataset.paramKey;
    if (paramKey && params.get(paramKey)) {
      const wanted = params.get(paramKey).toLowerCase();
      chips.forEach((chip) => {
        if (chip.dataset.chipSlug === wanted || chip.dataset.chipValue.toLowerCase() === wanted) {
          selectChip(chip.dataset.chipValue);
        }
      });
    }
  });

  document.querySelectorAll("[data-preselect-target]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const group = document.querySelector(`[data-chip-group="${trigger.dataset.preselectTarget}"]`);
      if (!group) return;
      const match = group.querySelector(`[data-chip-value="${trigger.dataset.preselectValue}"]`);
      if (match) match.click();
    });
  });

  /* 6. Accessible Tabs (Service Showcase + Forms) */
  document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    function activateTab(tab, shouldFocus) {
      tabs.forEach((t) => {
        const isCurrent = t === tab;
        t.setAttribute("aria-selected", String(isCurrent));
        t.setAttribute("tabindex", isCurrent ? "0" : "-1");
        const panelId = t.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.classList.toggle("hidden", !isCurrent);
      });
      if (shouldFocus) tab.focus();
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); activateTab(tabs[(idx + 1) % tabs.length], true); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true); }
        else if (e.key === "Home") { e.preventDefault(); activateTab(tabs[0], true); }
        else if (e.key === "End") { e.preventDefault(); activateTab(tabs[tabs.length - 1], true); }
      });
    });

    document.querySelectorAll("[data-activate-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        const target = document.getElementById(el.dataset.activateTab);
        if (target) activateTab(target, false);
      });
    });
  });

  /* 7. Accessible M3 Form Validation & Inline Confirmations */
  document.querySelectorAll("form[data-awas-form]").forEach((form) => {
    const formType = form.dataset.awasForm;
    const summaryBox = form.querySelector("[data-error-summary]");
    const summaryList = summaryBox ? summaryBox.querySelector("ul") : null;
    const successBox = form.parentElement.querySelector(`[data-form-success="${formType}"]`);
    const submitBtn = form.querySelector('button[type="submit"]');

    function validateField(field) {
      const errId = field.getAttribute("data-error-id");
      const errEl = errId ? document.getElementById(errId) : null;
      const val = field.value.trim();
      let msg = "";
      if (field.hasAttribute("required") && !val) {
        msg = field.dataset.errorRequired || "Please fill in this field.";
      } else if (field.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        msg = "Enter a valid email address.";
      }
      if (msg) {
        field.setAttribute("aria-invalid", "true");
        if (errEl) { errEl.textContent = msg; errEl.classList.add("visible"); }
        return msg;
      }
      field.removeAttribute("aria-invalid");
      if (errEl) { errEl.textContent = ""; errEl.classList.remove("visible"); }
      return "";
    }

    const fields = form.querySelectorAll("input, select, textarea");
    fields.forEach((field) => {
      field.addEventListener("blur", () => {
        if (field.value.trim() !== "" || field.getAttribute("aria-invalid") === "true") validateField(field);
      });
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errors = [];
      fields.forEach((field) => {
        if (field.closest(".hidden")) return;
        const msg = validateField(field);
        if (msg) errors.push({ field, msg });
      });

      if (errors.length) {
        if (summaryBox && summaryList) {
          summaryList.innerHTML = "";
          errors.forEach(({ field, msg }) => {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = `#${field.id}`;
            a.textContent = msg;
            a.addEventListener("click", (ev) => { ev.preventDefault(); field.focus(); });
            li.appendChild(a);
            summaryList.appendChild(li);
          });
          summaryBox.classList.add("visible");
          summaryBox.focus();
        } else {
          errors[0].field.focus();
        }
        return;
      }

      if (summaryBox) summaryBox.classList.remove("visible");
      const originalLabel = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending…"; }

      const endpoint = form.getAttribute("action");
      if (endpoint && endpoint !== "#" && endpoint.startsWith("https://")) {
        try {
          const formData = new FormData(form);
          formData.append("Submitted_From_Page", window.location.pathname);
          const res = await fetch(endpoint, { method: "POST", body: formData, headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error("Request failed");
        } catch {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = originalLabel; }
          if (summaryBox && summaryList) {
            summaryList.innerHTML = "<li>We could not send your enquiry right now. Your details are still here — please try again or message us on WhatsApp.</li>";
            summaryBox.classList.add("visible");
            summaryBox.focus();
          }
          return;
        }
      }

      const confirmation = AWAS_CONFIG.confirmations[formType] || AWAS_CONFIG.confirmations.business;
      if (successBox) {
        const titleEl = successBox.querySelector("h3");
        const bodyEl = successBox.querySelector("p");
        if (titleEl) titleEl.textContent = confirmation.title;
        if (bodyEl) bodyEl.textContent = confirmation.body;
        form.classList.add("hidden");
        successBox.classList.add("visible");
        successBox.focus();
      }
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = originalLabel; }
    });
  });
})();
