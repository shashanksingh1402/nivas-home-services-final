// Home Screen Unified Cart, Checkout & Smooth Explore Scroll
(function() {
  function getAllCartItems() {
    const sources = window.NIVAS_CART_SOURCES || [];
    const all = [];
    sources.forEach(src => {
      const items = src.getItems ? src.getItems() : [];
      items.forEach(it => {
        if (it.qty > 0) {
          all.push({ sourceId: src.id, categoryLabel: src.label, key: it.key, name: it.name, price: it.price, qty: it.qty, src });
        }
      });
    });
    return all;
  }

  window.updateHomeCartUI = function() {
    const all = getAllCartItems();
    const totalCount = all.reduce((s, i) => s + i.qty, 0);
    const totalAmount = all.reduce((s, i) => s + i.price * i.qty, 0);
    const formattedAmt = totalAmount.toLocaleString("en-IN");
    ["home", "eb", "ac", "pl", "cl", "gr", "cw", "bundle"].forEach(prefix => {
      const cEl = document.getElementById(prefix + "TopCartCount");
      const tEl = document.getElementById(prefix + "TopCartTotal");
      if (cEl) cEl.textContent = totalCount;
      if (tEl) tEl.textContent = formattedAmt;
    });
  };

  function renderHomeGlobalCartModal() {
    const body = document.getElementById("homeGlobalCartBody");
    const all = getAllCartItems();
    const totalAmount = all.reduce((s, i) => s + i.price * i.qty, 0);

    if (all.length === 0) {
      body.innerHTML = `
        <div class="eb-cart-empty" style="padding:26px 12px;">
          <div style="font-size:36px;margin-bottom:8px;">🛒</div>
          Your cart is empty right now.<br>Click any of the service cards in the <strong>About</strong> section to add Electrician, Plumbing, AC & Appliances, Cleaning, Wash, or Grooming services!
        </div>
        <button type="button" class="eb-checkout-btn" id="homeCartBrowseBtn" style="margin-top:8px;">Browse Services ↗</button>
      `;
      document.getElementById("homeCartBrowseBtn").addEventListener("click", () => {
        document.getElementById("homeGlobalCartModal").classList.remove("open");
        const about = document.getElementById("about");
        if (about) about.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }

    body.innerHTML = `
      <div style="max-height:240px;overflow-y:auto;padding-right:4px;margin-bottom:14px;">
        ${all.map((item, idx) => `
          <div class="eb-cart-item" style="align-items:center;">
            <div style="flex:1;min-width:0;">
              <div style="font-size:11px;font-weight:700;color:#244f91;text-transform:uppercase;letter-spacing:0.04em;">${item.categoryLabel}</div>
              <div class="eb-cart-item-name">${item.name}</div>
            </div>
            <div class="eb-stepper">
              <button type="button" data-hcart-dec="${idx}" aria-label="Decrease">−</button>
              <span>${item.qty}</span>
              <button type="button" data-hcart-inc="${idx}" aria-label="Increase">+</button>
            </div>
            <div class="eb-cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
          </div>
        `).join("")}
      </div>
      <div class="eb-cart-summary" style="margin-bottom:14px;">
        <div class="eb-cart-row"><span>Total Services</span><span>${all.reduce((s, i) => s + i.qty, 0)}</span></div>
        <div class="eb-cart-row total"><span>Total Payable</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
      </div>
      <form id="homeGlobalCheckoutForm">
        <div class="eb-form-group">
          <label>Your Name</label>
          <input type="text" id="homeCustName" required placeholder="e.g., Shashank Singh">
        </div>
        <div class="eb-form-group">
          <label>Phone Number</label>
          <input type="tel" id="homeCustPhone" required placeholder="e.g., 9876543210">
        </div>
        <div class="eb-form-group">
          <label>Jabalpur Address</label>
          <textarea id="homeCustAddr" rows="2" required placeholder="House/Flat No., Colony, Landmark (e.g., Sharda Colony, New Kanchanpur)"></textarea>
        </div>
        <div class="eb-form-group">
          <label>Preferred Date & Time Slot</label>
          <select id="homeCustSlot">
            <option>Today · Morning (9 AM – 12 PM)</option>
            <option>Today · Afternoon (12 PM – 4 PM)</option>
            <option>Today · Evening (4 PM – 7 PM)</option>
            <option>Tomorrow · Morning (9 AM – 12 PM)</option>
            <option>Tomorrow · Afternoon (12 PM – 4 PM)</option>
          </select>
        </div>
        <button type="submit" class="eb-checkout-btn">Checkout & Book on WhatsApp · ₹${totalAmount.toLocaleString("en-IN")} ↗</button>
      </form>
    `;

    body.querySelectorAll("[data-hcart-dec]").forEach(b => {
      b.addEventListener("click", () => {
        const it = all[Number(b.dataset.hcartDec)];
        if (it && it.src) it.src.dec(it.key);
        renderHomeGlobalCartModal();
      });
    });
    body.querySelectorAll("[data-hcart-inc]").forEach(b => {
      b.addEventListener("click", () => {
        const it = all[Number(b.dataset.hcartInc)];
        if (it && it.src) it.src.inc(it.key);
        renderHomeGlobalCartModal();
      });
    });

    document.getElementById("homeGlobalCheckoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("homeCustName").value.trim();
      const phone = document.getElementById("homeCustPhone").value.trim();
      const addr = document.getElementById("homeCustAddr").value.trim();
      const slot = document.getElementById("homeCustSlot").value;

      const itemsList = all.map(i => `- [${i.categoryLabel}] ${i.name} x ${i.qty} (₹${i.price * i.qty})`).join("\n");
      const msg = [
        "Hi Nivas Care, I want to book services in Jabalpur:",
        "",
        "*Services:*",
        itemsList,
        `*Estimated Total:* ₹${totalAmount}`,
        "",
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
        `*Address:* ${addr}`,
        `*Preferred Slot:* ${slot}`
      ].join("\n");
      const waUrl = "https://wa.me/918817367339?text=" + encodeURIComponent(msg);

      window.open(waUrl, "_blank", "noopener");
      body.innerHTML = `
        <div style="text-align:center;padding:18px 8px;">
          <div style="font-size:40px;margin-bottom:10px;">✅</div>
          <h3 style="font-size:19px;font-weight:800;margin:0 0 8px;">Booking Ready on WhatsApp!</h3>
          <p style="font-size:13.5px;color:#475569;margin:0 0 16px;">If WhatsApp didn't open automatically, click below to send your complete booking.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="eb-checkout-btn" style="display:block;text-decoration:none;text-align:center;margin-bottom:10px;">Open WhatsApp Again ↗</a>
          <button type="button" class="eb-back-btn" id="homeDoneClearBtn" style="width:100%;">Close & Clear Cart</button>
        </div>
      `;
      document.getElementById("homeDoneClearBtn").addEventListener("click", () => {
        (window.NIVAS_CART_SOURCES || []).forEach(src => { if (src.clear) src.clear(); });
        window.updateHomeCartUI();
        document.getElementById("homeGlobalCartModal").classList.remove("open");
      });
    });
  }

  document.getElementById("homeTopCartBtn").addEventListener("click", () => {
    renderHomeGlobalCartModal();
    document.getElementById("homeGlobalCartModal").classList.add("open");
  });
  document.getElementById("closeHomeGlobalCartModal").addEventListener("click", () => {
    document.getElementById("homeGlobalCartModal").classList.remove("open");
  });
  document.getElementById("homeGlobalCartModal").addEventListener("click", (e) => {
    if (e.target.id === "homeGlobalCartModal") {
      document.getElementById("homeGlobalCartModal").classList.remove("open");
    }
  });

  const heroExploreBtn = document.getElementById("heroExploreBtn");
  if (heroExploreBtn) {
    heroExploreBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById("about");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  const howExploreBtn = document.getElementById("howExploreBtn");
  if (howExploreBtn) {
    howExploreBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById("about");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  window.openHomeGlobalCartModal = function() {
    renderHomeGlobalCartModal();
    document.getElementById("homeGlobalCartModal").classList.add("open");
  };

  const bundleHubBtn = document.getElementById("bundleOpenHubFromViewBtn");
  if (bundleHubBtn) {
    bundleHubBtn.addEventListener("click", () => {
      const trigger = document.getElementById("headerSearchTrigger");
      if (trigger) trigger.click();
    });
  }

  window.addEventListener("popstate", () => {
    if (document.body.className.includes("booking-mode")) {
      document.body.classList.remove("booking-mode", "ac-booking-mode", "pl-booking-mode", "cl-booking-mode", "gr-booking-mode", "cw-booking-mode", "bundle-booking-mode");
      ["electrician-booking-view", "ac-booking-view", "plumbing-booking-view", "cleaning-booking-view", "grooming-booking-view", "carwash-booking-view", "bundle-booking-view"].forEach(vid => {
        const el = document.getElementById(vid);
        if (el) { el.classList.remove("active"); el.setAttribute("aria-hidden", "true"); }
      });
      document.querySelectorAll(".eb-modal-backdrop.open").forEach(m => m.classList.remove("open"));
      const savedY = window.__nivasSavedScrollY || 0;
      window.__nivasSavedScrollY = null;
      window.scrollTo({ top: savedY, behavior: "instant" });
    }
  });

  window.updateHomeCartUI();
})();


// Header Service Search Bar & Pop-up Controller
(function() {
  const HINT_CATEGORIES = [
    { key: "ac", label: "AC Service & Repair", icon: "❄️" },
    { key: "eb", label: "Electrician Services", icon: "⚡" },
    { key: "cw", label: "Doorstep Bike & Car Wash", icon: "🚗" },
    { key: "cl", label: "Home Deep Cleaning", icon: "✨" },
    { key: "gr", label: "Parlour & Grooming", icon: "✂️" }
  ];

  const GROUP_LABELS = {
    ac: "AC Service & Repair",
    eb: "Electrician Services",
    cw: "Doorstep Bike & Car Wash",
    cl: "Home Deep Cleaning",
    gr: "Parlour & Grooming"
  };

  function getAllSearchableServices() {
    const reg = window.NIVAS_CATALOGS || {};
    const items = [];
    Object.keys(GROUP_LABELS).forEach(groupKey => {
      const cats = reg[groupKey] || [];
      cats.forEach(cat => {
        (cat.services || []).forEach(srv => {
          items.push({
            groupKey,
            groupLabel: GROUP_LABELS[groupKey],
            catId: cat.id,
            catName: cat.name,
            icon: cat.icon || "",
            serviceId: srv.id,
            name: srv.name,
            price: srv.price,
            startsAt: srv.startsAt,
            duration: srv.duration || "45 mins",
            searchBlob: `${srv.name} ${cat.name} ${GROUP_LABELS[groupKey]} ${(srv.bullets || []).join(" ")}`.toLowerCase()
          });
        });
      });
    });
    return items;
  }

  function renderSearchHints() {
    const wrap = document.getElementById("serviceSearchHints");
    wrap.innerHTML = HINT_CATEGORIES.map(h => `
      <button type="button" class="search-hint-chip" data-search-hint="${h.key}">
        <span>${h.icon}</span>
        <span>${h.label}</span>
      </button>
    `).join("");

    wrap.querySelectorAll("[data-search-hint]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.searchHint;
        closeSearchModal();
        const navObj = (window.NIVAS_NAV || {})[key];
        if (navObj && navObj.openHub) navObj.openHub();
      });
    });
  }

  function renderSearchResults(query) {
    const wrap = document.getElementById("serviceSearchResultsWrap");
    const q = (query || "").trim().toLowerCase();
    const clearBtn = document.getElementById("serviceSearchClearBtn");
    clearBtn.classList.toggle("visible", q.length > 0);

    if (!q) {
      wrap.innerHTML = "";
      return;
    }

    const all = getAllSearchableServices();
    const scored = [];
    all.forEach(item => {
      const nameLow = item.name.toLowerCase();
      const catLow = item.catName.toLowerCase();
      let score = 0;
      if (nameLow === q) score = 100;
      else if (nameLow.startsWith(q)) score = 80;
      else if (nameLow.includes(q)) score = 60;
      else if (catLow.includes(q)) score = 40;
      else if (item.searchBlob.includes(q)) score = 20;
      if (score > 0) scored.push({ item, score });
    });

    scored.sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));
    const topMatches = scored.slice(0, 12);

    if (topMatches.length === 0) {
      wrap.innerHTML = `<div style="padding:14px 4px;font-size:13.5px;color:#64748b;">No matching service found for "<strong>${query.replace(/</g, "&lt;")}</strong>". Try selecting a category below.</div>`;
      return;
    }

    wrap.innerHTML = `
      <div class="search-hints-title">Matching Services (Top Results)</div>
      <div class="search-results-list">
        ${topMatches.map(({ item }, idx) => `
          <button type="button" class="search-result-item" data-search-res-idx="${idx}">
            <div class="search-result-left">
              <div class="search-result-icon">${item.icon}</div>
              <div>
                <div class="search-result-title">${item.name}</div>
                <div class="search-result-meta">${item.groupLabel} · ${item.catName} · ${item.duration}</div>
              </div>
            </div>
            <div class="search-result-price">${item.startsAt ? "From " : ""}₹${item.price.toLocaleString("en-IN")} ↗</div>
          </button>
        `).join("")}
      </div>
    `;

    wrap.querySelectorAll("[data-search-res-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosen = topMatches[Number(btn.dataset.searchResIdx)].item;
        closeSearchModal();
        const navObj = (window.NIVAS_NAV || {})[chosen.groupKey];
        if (navObj && navObj.openView) navObj.openView(chosen.catId);
      });
    });
  }

  function openSearchModal() {
    renderSearchHints();
    const input = document.getElementById("serviceSearchInput");
    input.value = "";
    renderSearchResults("");
    document.getElementById("serviceSearchModal").classList.add("open");
    setTimeout(() => input.focus(), 50);
  }

  function closeSearchModal() {
    document.getElementById("serviceSearchModal").classList.remove("open");
  }

  document.getElementById("headerSearchTrigger").addEventListener("click", openSearchModal);
  document.getElementById("closeServiceSearchModal").addEventListener("click", closeSearchModal);
  document.getElementById("serviceSearchModal").addEventListener("click", (e) => {
    if (e.target.id === "serviceSearchModal") closeSearchModal();
  });
  document.getElementById("serviceSearchInput").addEventListener("input", (e) => {
    renderSearchResults(e.target.value);
  });
  document.getElementById("serviceSearchClearBtn").addEventListener("click", () => {
    const input = document.getElementById("serviceSearchInput");
    input.value = "";
    renderSearchResults("");
    input.focus();
  });
})();


// Scroll-Reveal Animation Engine
(function() {
  const groups = [
    ".trust-strip > div",
    ".about-service-menu .quick-service, .about-service-menu .quick-service-hint",
    ".about-copy",
    ".services-section .section-heading",
    ".service-grid .service-card",
    ".why-section .section-heading",
    ".why-grid .why-item",
    ".how-intro",
    ".steps .step",
    ".testimonials-section .section-heading, .testimonials-grid > *, .testimonial-card",
    ".faq-section .section-heading, .faq-list details",
    ".contact-cta",
    ".footer-main > div"
  ];

  const targets = [];
  groups.forEach(sel => {
    const els = document.querySelectorAll(sel);
    els.forEach((el, idx) => {
      if (!el.classList.contains("reveal-on-scroll")) {
        el.classList.add("reveal-on-scroll");
        el.style.transitionDelay = Math.min(idx * 75, 320) + "ms";
        targets.push(el);
      }
    });
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -36px 0px"
  });

  targets.forEach(el => observer.observe(el));
})();

// B2B Partner Hiring Modal Controller
(function initB2bModal() {
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", initB2bModal); return; }
  const modal = document.getElementById("b2bApplyModal");
  const openBtn = document.getElementById("openB2bModalBtn");
  const closeBtn = document.getElementById("b2bCloseModalBtn");
  const form = document.getElementById("b2bApplyForm");
  const successBox = document.getElementById("b2bSuccessBox");
  const fallbackLink = document.getElementById("b2bFallbackLink");
  const resetBtn = document.getElementById("b2bResetBtn");
  if (!modal || !openBtn || !form) return;

  function openModal() {
    form.style.display = "";
    successBox.style.display = "none";
    modal.classList.add("open");
  }

  function closeModal() {
    modal.classList.remove("open");
  }

  openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      closeModal();
    });
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("b2bName").value.trim();
    const phone = document.getElementById("b2bPhone").value.trim();
    const business = document.getElementById("b2bBusiness").value.trim();
    const category = document.getElementById("b2bCategory").value.trim();
    const experience = document.getElementById("b2bExperience").value.trim();
    const city = document.getElementById("b2bCity").value.trim();
    const notes = document.getElementById("b2bNotes").value.trim();

    const lines = [
      "Hi Nivas Care, I want to apply for *B2B Partner Hiring*.",
      "",
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      business ? `*Business / Agency:* ${business}` : null,
      `*Service Category:* ${category}`,
      experience ? `*Experience / Team:* ${experience}` : null,
      `*City / Area:* ${city}`,
      notes ? `*Notes:* ${notes}` : null
    ].filter(Boolean);

    const waUrl = `https://wa.me/918817367339?text=${encodeURIComponent(lines.join("\n"))}`;
    if (fallbackLink) fallbackLink.href = waUrl;
    window.open(waUrl, "_blank", "noopener");
    form.style.display = "none";
    successBox.style.display = "block";
  });
})();

// Developer Details Modal Controller
(function initDevModal() {
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", initDevModal); return; }
  const modal = document.getElementById("devDetailsModal");
  const openBtn = document.getElementById("openDevDetailsBtn");
  const closeBtn = document.getElementById("devCloseModalBtn");
  if (!modal || !openBtn) return;

  openBtn.addEventListener("click", () => modal.classList.add("open"));
  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("open")) modal.classList.remove("open");
  });
})();
