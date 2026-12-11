(function() {
  const ICONS = {
    switch: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="8" y="8" width="32" height="32" rx="4" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><rect x="14" y="16" width="8" height="16" rx="1.5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/><circle cx="31" cy="20" r="2" fill="#334155"/><circle cx="28" cy="27" r="1.7" fill="#334155"/><circle cx="34" cy="27" r="1.7" fill="#334155"/></svg>`,
    fan: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="5" fill="#5b3e31"/><path d="M24 19L20 6h8l-4 13zM28.5 26.5L41 32l-4 7-8.5-12.5zM19.5 26.5L7 32l4 7 8.5-12.5z" fill="#7c5442"/></svg>`,
    light: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M24 6v7" stroke="#475569" stroke-width="2.5"/><rect x="17" y="13" width="14" height="21" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><path d="M20 34h8v4h-8z" fill="#64748b"/></svg>`,
    wiring: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="14" stroke="#eab308" stroke-width="6"/><circle cx="24" cy="24" r="8" stroke="#ca8a04" stroke-width="2"/></svg>`,
    mcb: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="11" y="9" width="26" height="30" rx="3" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect x="16" y="17" width="6" height="12" rx="1" fill="#dc2626"/><rect x="26" y="17" width="6" height="12" rx="1" fill="#dc2626"/><path d="M24 9v30" stroke="#cbd5e1"/></svg>`,
    doorbell: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="12" y="8" width="24" height="32" rx="4" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect x="18" y="16" width="12" height="14" rx="2" fill="#e2e8f0"/><circle cx="24" cy="23" r="3" fill="#244f91"/></svg>`,
    tv: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="7" y="12" width="34" height="21" rx="2" fill="#0f172a" stroke="#475569" stroke-width="2"/><path d="M18 37h12M24 33v4" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    ev: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="13" y="10" width="22" height="28" rx="4" fill="#334155"/><circle cx="24" cy="22" r="6" fill="#0f172a" stroke="#22c55e" stroke-width="2"/><path d="M25 18l-3 4h4l-2 4" stroke="#22c55e" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    consult: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="17" r="7" fill="#102c27"/><path d="M12 38c0-6.6 5.4-12 12-12s12 5.4 12 12" fill="#102c27"/><path d="M17 14h14l-2-4H19l-2 4z" fill="#244f91"/></svg>`
  };

  const CATEGORIES = [
    {
      id: "switch",
      name: "Switchboard, Socket & MCB",
      icon: ICONS.switch,
      services: [
        {
          id: "eb-switchboard-mcb",
          name: "Switchboard, Socket & MCB Repair",
          price: 199,
          startsAt: true,
          duration: "35 mins",
          badge: "POPULAR",
          bullets: [
            "Repair or replacement of faulty switches, sockets, regulators & MCBs",
            "Safe power isolation and load testing after repair"
          ],
          includes: [
            "Switchboard, socket, or MCB diagnosis and repair",
            "Earthing & load connectivity check",
            "7-day Nivas Care service guarantee"
          ],
          excludes: ["Spare switches, sockets, or MCBs (billed as per actuals or customer-supplied)"]
        }
      ]
    },
    {
      id: "fan",
      name: "Fan & Cooler",
      icon: ICONS.fan,
      services: [
        {
          id: "eb-fan-cooler",
          name: "Ceiling Fan, Exhaust Fan & Cooler Repair/Fitting",
          price: 249,
          startsAt: true,
          duration: "40 mins",
          bullets: [
            "Installation, uninstallation, capacitor & speed issue repair for fans and coolers",
            "Noise, wobbling & regulator connection check"
          ],
          includes: [
            "Ceiling fan, exhaust fan, or cooler repair/fitting",
            "Safety & speed testing",
            "7-day Nivas Care service guarantee"
          ],
          excludes: ["Spare capacitor, motor rewinding, or fan hardware"]
        }
      ]
    },
    {
      id: "light",
      name: "Lights & Chandelier",
      icon: ICONS.light,
      services: [
        {
          id: "eb-light-chandelier",
          name: "Tube Light, LED Panel & Chandelier Fitting",
          price: 199,
          startsAt: true,
          duration: "35 mins",
          bullets: [
            "Neat installation or replacement of tube lights, LED panels & chandeliers",
            "Proper drilling, mounting & wiring connection"
          ],
          includes: [
            "Light fixture mounting & wiring connection",
            "Switch & illumination testing",
            "7-day Nivas Care service guarantee"
          ],
          excludes: ["Light fixtures, chandeliers, or extension wiring"]
        }
      ]
    },
    {
      id: "mcb",
      name: "Inverter & Battery",
      icon: ICONS.mcb,
      services: [
        {
          id: "eb-inverter-battery",
          name: "Inverter & Battery Setup",
          price: 399,
          startsAt: true,
          duration: "60 mins",
          bullets: [
            "Complete inverter & battery wiring connection and backup setup",
            "Load check and changeover testing"
          ],
          includes: [
            "Inverter & battery terminal connection",
            "Backup phase & load verification",
            "7-day Nivas Care service guarantee"
          ],
          excludes: ["Inverter unit, battery, or extra heavy-gauge cable"]
        }
      ]
    },
    {
      id: "wiring",
      name: "House Wiring",
      icon: ICONS.wiring,
      services: [
        {
          id: "eb-house-wiring",
          name: "House Wiring & Short Circuit Repair",
          price: 349,
          startsAt: true,
          duration: "45 mins",
          bullets: [
            "Short circuit fault tracing, burnt wire repair & new point wiring",
            "Insulation & safety verification across affected circuit"
          ],
          includes: [
            "Fault tracing & short circuit repair",
            "Safe insulation & circuit testing",
            "7-day Nivas Care service guarantee"
          ],
          excludes: ["Electrical cables, conduits, or concealed wall chiseling"]
        }
      ]
    }
  ];

  let activeCatId = "switch";
  let cart = {}; // key: serviceId|optionLabel -> { key, name, optionLabel, price, qty }

  try {
    const saved = localStorage.getItem("nivas_elec_cart");
    if (saved) cart = JSON.parse(saved) || {};
  } catch (e) {}

  function saveCart() {
    try { localStorage.setItem("nivas_elec_cart", JSON.stringify(cart)); } catch (e) {}
  }

  function showToast(msg) {
    const t = document.getElementById("ebToast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._ebToastTimer);
    window._ebToastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function getServiceQty(serviceId) {
    return Object.values(cart).reduce((sum, item) => item.serviceId === serviceId ? sum + item.qty : sum, 0);
  }

  function addToCart(service, optionObj) {
    const optLabel = optionObj ? optionObj.label : "";
    const price = optionObj ? optionObj.price : service.price;
    const key = service.id + (optLabel ? "::" + optLabel : "");
    if (!cart[key]) {
      cart[key] = { key, serviceId: service.id, name: service.name, optionLabel: optLabel, price, qty: 0 };
    }
    cart[key].qty += 1;
    saveCart();
    renderServices();
    renderCart();
    showToast(`Added ${service.name} to cart`);
  }

  function updateQty(key, delta) {
    if (!cart[key]) return;
    cart[key].qty += delta;
    if (cart[key].qty <= 0) delete cart[key];
    saveCart();
    renderServices();
    renderCart();
  }

  function decrementService(serviceId) {
    const keys = Object.keys(cart).filter(k => cart[k].serviceId === serviceId);
    if (keys.length) updateQty(keys[keys.length - 1], -1);
  }

  function renderCategories() {
    const grid = document.getElementById("ebCategoryGrid");
    grid.innerHTML = CATEGORIES.map(cat => `
      <button type="button" class="eb-cat-btn ${cat.id === activeCatId ? 'active' : ''}" data-cat="${cat.id}">
        <div class="eb-cat-thumb">${cat.icon}</div>
        <span class="eb-cat-label">${cat.name}</span>
      </button>
    `).join("");

    grid.querySelectorAll(".eb-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCatId = btn.dataset.cat;
        updateActiveCategoryUI(activeCatId);
        const target = document.getElementById("eb-sec-" + activeCatId);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function updateActiveCategoryUI(catId) {
    document.querySelectorAll("#ebCategoryGrid .eb-cat-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.cat === catId);
    });
  }

  function findServiceById(id) {
    for (const c of CATEGORIES) {
      const found = c.services.find(s => s.id === id);
      if (found) return found;
    }
    return null;
  }

  function renderServices() {
    const list = document.getElementById("ebServiceList");
    list.innerHTML = CATEGORIES.map(cat => `
      <div class="eb-cat-section" id="eb-sec-${cat.id}" data-cat-sec="${cat.id}">
        <div class="eb-cat-heading">
          <h2>${cat.name}</h2>
          <span class="eb-cat-count">${cat.services.length} service${cat.services.length > 1 ? 's' : ''}</span>
        </div>
        ${cat.services.map(svc => {
          const qty = getServiceQty(svc.id);
          const priceText = `${svc.startsAt ? "Starting from " : ""}₹${svc.price.toLocaleString("en-IN")}${svc.priceNote || ""}`;
          const mediaHtml = svc.badge === "10% OFF"
            ? `<div class="eb-service-imgbox eb-discount-box"><span>10%<br>OFF</span></div>`
            : `<div class="eb-service-imgbox">${cat.icon}</div>`;

          const actionHtml = qty > 0
            ? `<div class="eb-stepper">
                 <button type="button" data-action="dec" data-id="${svc.id}" aria-label="Decrease">−</button>
                 <span>${qty}</span>
                 <button type="button" data-action="inc" data-id="${svc.id}" aria-label="Increase">+</button>
               </div>`
            : `<button type="button" class="eb-add-btn" data-action="add" data-id="${svc.id}">Add</button>`;

          return `
            <article class="eb-service-card">
              <div class="eb-service-info">
                <h3 class="eb-service-title">${svc.name}</h3>
                <div class="eb-price-row">
                  ${priceText} <span class="eb-duration">· ${svc.duration}</span>
                </div>
                <ul class="eb-service-bullets">
                  ${svc.bullets.map(b => `<li>${b}</li>`).join("")}
                </ul>
                <div class="eb-card-links">
                  <button type="button" class="eb-link-btn" data-action="details" data-id="${svc.id}">View details</button>
                </div>
              </div>
              <div class="eb-service-media">
                ${mediaHtml}
                <div class="eb-add-wrap">
                  ${actionHtml}
                  ${svc.options ? `<span class="eb-options-hint">${svc.options.length} options</span>` : ``}
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `).join("");

    list.querySelectorAll("[data-action]").forEach(el => {
      el.addEventListener("click", () => {
        const svc = findServiceById(el.dataset.id);
        if (!svc) return;
        const act = el.dataset.action;
        if (act === "add" || act === "inc") {
          if (svc.options && svc.options.length > 0) {
            openDetailModal(svc, "options");
          } else {
            addToCart(svc, null);
          }
        } else if (act === "dec") {
          decrementService(svc.id);
        } else if (act === "details") {
          openDetailModal(svc, "details");
        }
      });
    });

    // Scroll-spy to highlight visible category in left sidebar while scrolling
    if (window._ebObserver) window._ebObserver.disconnect();
    if ("IntersectionObserver" in window) {
      window._ebObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeCatId = entry.target.dataset.catSec;
            updateActiveCategoryUI(activeCatId);
            break;
          }
        }
      }, { rootMargin: "-90px 0px -65% 0px", threshold: 0 });
      list.querySelectorAll(".eb-cat-section").forEach(sec => window._ebObserver.observe(sec));
    }
  }

  function renderCart() {
    const items = Object.values(cart);
    const totalQty = items.reduce((s, i) => s + i.qty, 0);
    const totalAmt = items.reduce((s, i) => s + i.price * i.qty, 0);

    document.getElementById("ebTopCartCount").textContent = totalQty;
    document.getElementById("ebTopCartTotal").textContent = totalAmt.toLocaleString("en-IN");
    if (window.updateHomeCartUI) window.updateHomeCartUI();

    const box = document.getElementById("ebCartItems");
    if (items.length === 0) {
      box.innerHTML = `<div class="eb-cart-empty">No items in your cart.<br>Add any electrical service to get started.</div>`;
      return;
    }

    const freeVisit = totalAmt >= 500;
    box.innerHTML = `
      ${items.map(item => `
        <div class="eb-cart-item">
          <div class="eb-cart-item-name">
            ${item.name}
            ${item.optionLabel ? `<span class="eb-cart-item-sub">${item.optionLabel}</span>` : ``}
          </div>
          <div class="eb-stepper">
            <button type="button" data-cart-dec="${item.key}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${item.key}">+</button>
          </div>
          <div style="font-weight:700;min-width:52px;text-align:right;">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
        </div>
      `).join("")}
      <div class="eb-cart-summary">
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#475569;">
          <span>Visitation &amp; safety check</span>
          <span>${freeVisit ? '<strong style="color:#1c7655;">FREE</strong>' : '₹49'}</span>
        </div>
        <div class="eb-cart-total-row">
          <span>Total</span>
          <span>₹${(totalAmt + (freeVisit ? 0 : 49)).toLocaleString("en-IN")}</span>
        </div>
        <button type="button" class="eb-checkout-btn" id="ebProceedBookBtn">Proceed to Book</button>
      </div>
    `;

    box.querySelectorAll("[data-cart-dec]").forEach(b => b.addEventListener("click", () => updateQty(b.dataset.cartDec, -1)));
    box.querySelectorAll("[data-cart-inc]").forEach(b => b.addEventListener("click", () => updateQty(b.dataset.cartInc, 1)));
    document.getElementById("ebProceedBookBtn").addEventListener("click", openCheckoutModal);
  }

  function openDetailModal(svc, initialTab) {
    const modal = document.getElementById("ebDetailModal");
    const body = document.getElementById("ebDetailModalBody");

    function draw(tab) {
      const hasOptions = svc.options && svc.options.length > 0;
      body.innerHTML = `
        <div style="padding-right:28px;">
          <h2 style="margin:0 0 6px;font-size:20px;font-weight:800;">${svc.name}</h2>
          <div style="font-size:13px;color:#475569;">
            Duration: ${svc.duration}
          </div>
        </div>
        <div class="eb-modal-tabs">
          ${hasOptions ? `<button type="button" class="eb-tab-btn ${tab==='options'?'active':''}" data-tab="options">Select Option</button>` : ''}
          <button type="button" class="eb-tab-btn ${tab==='details'?'active':''}" data-tab="details">View Details</button>
        </div>
        <div id="ebModalTabContent"></div>
      `;

      const content = body.querySelector("#ebModalTabContent");
      if (tab === "options" && hasOptions) {
        content.innerHTML = svc.options.map((opt, idx) => `
          <div class="eb-option-row">
            <div>
              <div style="font-weight:700;font-size:14px;">${opt.label}</div>
              <div style="font-size:12px;color:#64748b;">₹${opt.price} · ${opt.duration}</div>
            </div>
            <button type="button" class="eb-add-btn" data-opt-idx="${idx}">Add ₹${opt.price}</button>
          </div>
        `).join("");
        content.querySelectorAll("[data-opt-idx]").forEach(btn => {
          btn.addEventListener("click", () => {
            addToCart(svc, svc.options[Number(btn.dataset.optIdx)]);
            modal.classList.remove("open");
          });
        });
      } else {
        content.innerHTML = `
          <h4 style="margin:0 0 8px;font-size:14px;color:#1c7655;">What's Included</h4>
          <ul style="margin:0 0 14px;padding-left:18px;font-size:13px;color:#334155;line-height:1.55;">
            ${svc.includes.map(x => `<li>${x}</li>`).join("")}
          </ul>
          <h4 style="margin:0 0 8px;font-size:14px;color:#b91c1c;">Please Note (Excluded)</h4>
          <ul style="margin:0 0 16px;padding-left:18px;font-size:13px;color:#334155;line-height:1.55;">
            ${svc.excludes.map(x => `<li>${x}</li>`).join("")}
          </ul>
          <div style="background:#eef2f8;border-radius:10px;padding:12px;font-size:12px;color:#18365f;margin-bottom:14px;">
            <strong>Nivas Care 7-Day Guarantee:</strong> If the same issue recurs within 7 days of service, our electrician will re-visit free of labor charge.
          </div>
          ${!hasOptions ? `<button type="button" class="eb-checkout-btn" id="ebModalDirectAdd">Add Service · ₹${svc.price}</button>` : `<button type="button" class="eb-checkout-btn" id="ebModalGoOpts">Choose Option &amp; Add</button>`}
        `;
        const directBtn = content.querySelector("#ebModalDirectAdd");
        if (directBtn) directBtn.addEventListener("click", () => { addToCart(svc, null); modal.classList.remove("open"); });
        const goOpts = content.querySelector("#ebModalGoOpts");
        if (goOpts) goOpts.addEventListener("click", () => draw("options"));
      }

      body.querySelectorAll("[data-tab]").forEach(tbtn => {
        tbtn.addEventListener("click", () => draw(tbtn.dataset.tab));
      });
    }

    draw(initialTab === "options" && (!svc.options || !svc.options.length) ? "details" : initialTab);
    modal.classList.add("open");
  }

  function openCheckoutModal() {
    const items = Object.values(cart);
    if (!items.length) return;
    const subTotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const visitFee = subTotal >= 500 ? 0 : 49;
    const grandTotal = subTotal + visitFee;

    const modal = document.getElementById("ebCheckoutModal");
    const body = document.getElementById("ebCheckoutModalBody");
    body.innerHTML = `
      <h2 style="font-family:Manrope,sans-serif;margin:0 0 4px;font-size:21px;font-weight:700;color:#18365f;">Book via WhatsApp</h2>
      <p style="margin:0 0 16px;font-size:13px;color:#5d6d83;">Nivas Care Electrician · Jabalpur (${items.length} item${items.length>1?'s':''}, Total ₹${grandTotal.toLocaleString("en-IN")})</p>
      <form id="ebBookingForm">
        <div class="eb-form-group">
          <label>Full Name</label>
          <input type="text" id="ebCustName" required placeholder="e.g., Shashank Singh">
        </div>
        <div class="eb-form-group">
          <label>Mobile Number</label>
          <input type="tel" id="ebCustPhone" required placeholder="10-digit mobile number">
        </div>
        <div class="eb-form-group">
          <label>Jabalpur Address / Locality</label>
          <textarea id="ebCustAddr" rows="2" required placeholder="House no., street, landmark (e.g., Wright Town, Jabalpur)"></textarea>
        </div>
        <div class="eb-form-group">
          <label>Preferred Time Slot</label>
          <select id="ebCustSlot">
            <option>Today, 9:00 AM – 12:00 PM</option>
            <option>Today, 12:00 PM – 4:00 PM</option>
            <option>Today, 4:00 PM – 8:00 PM</option>
            <option>Tomorrow Morning (9:00 AM – 12:00 PM)</option>
            <option>Tomorrow Afternoon (12:00 PM – 4:00 PM)</option>
          </select>
        </div>
        <button type="submit" class="eb-wa-btn">Book via WhatsApp ↗</button>
      </form>
    `;

    document.getElementById("ebBookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("ebCustName").value.trim();
      const phone = document.getElementById("ebCustPhone").value.trim();
      const addr = document.getElementById("ebCustAddr").value.trim();
      const slot = document.getElementById("ebCustSlot").value;
      const lines = items.map(i => `• ${i.name}${i.optionLabel ? ' ('+i.optionLabel+')' : ''} × ${i.qty} = ₹${i.price*i.qty}`);
      const msg = [
        "Hi Nivas Care, I want to book Electrician service:",
        "",
        ...lines,
        `Visitation & Safety Check: ${visitFee === 0 ? 'FREE' : '₹49'}`,
        `Total Amount: ₹${grandTotal}`,
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Address: ${addr}`,
        `Preferred Slot: ${slot}`
      ].join("\n");

      const waUrl = "https://wa.me/918817367339?text=" + encodeURIComponent(msg);
      window.open(waUrl, "_blank", "noopener");

      body.innerHTML = `
        <div style="text-align:center;padding:12px 6px;">
          <div style="width:52px;height:52px;border-radius:50%;background:#eef2f8;color:#1c7655;font-size:26px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;border:1px solid #b9c8dc;">✓</div>
          <h2 style="font-family:Manrope,sans-serif;margin:0 0 8px;font-size:20px;color:#18365f;">Opening WhatsApp...</h2>
          <p style="margin:0 0 18px;font-size:13px;color:#5d6d83;">Your booking details have been pre-filled for <strong>+91 88173 67339</strong>. Just press Send in WhatsApp to confirm your visit.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="eb-wa-btn" style="text-decoration:none;margin-bottom:10px;">Open WhatsApp Again ↗</a>
          <button type="button" class="eb-back-btn" id="ebDoneCloseBtn" style="width:100%;justify-content:center;">Close</button>
        </div>
      `;
      document.getElementById("ebDoneCloseBtn").addEventListener("click", () => modal.classList.remove("open"));
    });

    modal.classList.add("open");
  }

  function renderEbHubModal() {
    const body = document.getElementById("ebHubModalBody");
    body.innerHTML = `
      <div class="eb-hub-grid">
        ${CATEGORIES.map(cat => `
          <button type="button" class="ac-hub-card eb-hub-card ${cat.id === activeCatId ? 'active' : ''}" data-eb-hub-cat="${cat.id}">
            <div class="ac-hub-thumb">${cat.icon}</div>
            <span>${cat.name}</span>
          </button>
        `).join("")}
      </div>
    `;

    body.querySelectorAll("[data-eb-hub-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosenCat = btn.dataset.ebHubCat;
        closeEbHubModal();
        openBookingView(chosenCat);
      });
    });
  }

  function openEbHubModal() {
    renderEbHubModal();
    document.getElementById("ebCategoryHubModal").classList.add("open");
  }

  function closeEbHubModal() {
    document.getElementById("ebCategoryHubModal").classList.remove("open");
  }

  function openBookingView(selectedCatId) {
    if (!document.body.className.includes("booking-mode")) {
      window.__nivasSavedScrollY = window.scrollY || window.pageYOffset || 0;
      if (window.history && window.history.pushState) {
        try { window.history.pushState({ nivasView: true }, "", "#services-view"); } catch (e) {}
      }
    }
    document.body.classList.remove("ac-booking-mode", "pl-booking-mode", "cl-booking-mode", "gr-booking-mode", "cw-booking-mode");
    ["cleaning-booking-view", "grooming-booking-view", "carwash-booking-view"].forEach(vid => {
      const el = document.getElementById(vid);
      if (el) { el.classList.remove("active"); el.setAttribute("aria-hidden", "true"); }
    });
    const plView = document.getElementById("plumbing-booking-view");
    if (plView) {
      plView.classList.remove("active");
      plView.setAttribute("aria-hidden", "true");
    }
    const acView = document.getElementById("ac-booking-view");
    if (acView) {
      acView.classList.remove("active");
      acView.setAttribute("aria-hidden", "true");
    }

    document.body.classList.add("booking-mode");
    const view = document.getElementById("electrician-booking-view");
    view.classList.add("active");
    view.setAttribute("aria-hidden", "false");

    if (selectedCatId) {
      activeCatId = selectedCatId;
      updateActiveCategoryUI(activeCatId);
      const target = document.getElementById("eb-sec-" + selectedCatId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "instant", block: "start" }), 10);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function closeBookingView() {
    document.body.classList.remove("booking-mode");
    const view = document.getElementById("electrician-booking-view");
    view.classList.remove("active");
    view.setAttribute("aria-hidden", "true");
    const savedY = window.__nivasSavedScrollY || 0;
    window.__nivasSavedScrollY = null;
    window.scrollTo({ top: savedY, behavior: "instant" });
  }

  document.getElementById("openElectricianBookingBtn").addEventListener("click", openEbHubModal);
  document.getElementById("ebCloseHubModal").addEventListener("click", closeEbHubModal);
  document.getElementById("ebCategoryHubModal").addEventListener("click", (e) => {
    if (e.target.id === "ebCategoryHubModal") closeEbHubModal();
  });
  document.getElementById("ebOpenHubFromViewBtn").addEventListener("click", openEbHubModal);
  document.getElementById("ebTopCartBtn").addEventListener("click", () => {
    if (window.openHomeGlobalCartModal) window.openHomeGlobalCartModal();
  });
  document.getElementById("ebCloseDetailModal").addEventListener("click", () => {
    document.getElementById("ebDetailModal").classList.remove("open");
  });
  document.getElementById("ebCloseCheckoutModal").addEventListener("click", () => {
    document.getElementById("ebCheckoutModal").classList.remove("open");
  });
  document.getElementById("ebDetailModal").addEventListener("click", (e) => {
    if (e.target.id === "ebDetailModal") e.currentTarget.classList.remove("open");
  });
  document.getElementById("ebCheckoutModal").addEventListener("click", (e) => {
    if (e.target.id === "ebCheckoutModal") e.currentTarget.classList.remove("open");
  });

  window.NIVAS_CATALOGS = window.NIVAS_CATALOGS || {};
  window.NIVAS_CATALOGS.eb = CATEGORIES;
  window.NIVAS_NAV = window.NIVAS_NAV || {};
  window.NIVAS_NAV.eb = { openView: openBookingView, openHub: openEbHubModal };
  window.NIVAS_CART_SOURCES = window.NIVAS_CART_SOURCES || [];
  window.NIVAS_CART_SOURCES.push({
    id: "eb",
    label: "Electrician",
    getItems: () => Object.entries(cart).map(([k, v]) => ({ key: k, name: v.name, price: v.price, qty: v.qty })),
    inc: (k) => { if (cart[k]) { cart[k].qty += 1; renderServices(); renderCart(); } },
    dec: (k) => { if (cart[k]) { cart[k].qty -= 1; if (cart[k].qty <= 0) delete cart[k]; renderServices(); renderCart(); } },
    clear: () => { Object.keys(cart).forEach(k => delete cart[k]); renderServices(); renderCart(); }
  });
  renderCategories();
  renderServices();
  renderCart();
})();

  

// AC & Appliances Service Catalog & Interactive Booking Engine
(function() {
  const AC_ICONS = {
    ac: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="6" y="16" width="52" height="24" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M12 33h40" stroke="#244f91" stroke-width="2.5" stroke-linecap="round"/><rect x="44" y="21" width="8" height="4" rx="1" fill="#dce8f9"/><path d="M20 44c-1 3-3 5-5 7M32 44v8M44 44c1 3 3 5 5 7" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    washing: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="14" y="8" width="36" height="48" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M14 18h36" stroke="#cbd5e1" stroke-width="2"/><circle cx="21" cy="13" r="2" fill="#244f91"/><circle cx="27" cy="13" r="2" fill="#94a3b8"/><rect x="38" y="11" width="7" height="4" rx="1" fill="#dce8f9"/><circle cx="32" cy="36" r="12" fill="#eef4fc" stroke="#64748b" stroke-width="2.5"/><path d="M24 37c3-3 5 2 8 0s5-3 8 0" stroke="#244f91" stroke-width="2" stroke-linecap="round"/></svg>`,
    fridge: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="17" y="7" width="30" height="50" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M17 26h30" stroke="#94a3b8" stroke-width="2"/><path d="M22 15v6M22 32v10" stroke="#244f91" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    tv: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="8" y="13" width="48" height="30" rx="3" fill="#0f172a" stroke="#475569" stroke-width="2"/><rect x="11" y="16" width="42" height="24" rx="1.5" fill="#1e293b"/><path d="M24 49h16M32 43v6" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    chimney: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><path d="M25 10h14v18l15 14v6H10v-6l15-14V10z" fill="#e2e8f0" stroke="#64748b" stroke-width="2" stroke-linejoin="round"/><rect x="10" y="42" width="44" height="6" rx="1.5" fill="#334155"/><circle cx="26" cy="45" r="1.3" fill="#f3d488"/><circle cx="32" cy="45" r="1.3" fill="#f3d488"/><circle cx="38" cy="45" r="1.3" fill="#f3d488"/></svg>`,
    microwave: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="8" y="16" width="48" height="32" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><rect x="13" y="21" width="28" height="22" rx="2" fill="#1e293b"/><circle cx="48" cy="25" r="2.2" fill="#244f91"/><circle cx="48" cy="33" r="2.2" fill="#64748b"/><path d="M45 40h6" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/></svg>`,
    stove: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="8" y="26" width="48" height="18" rx="4" fill="#334155"/><path d="M16 26v-4h12v4M36 26v-4h12v4" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/><path d="M20 19c0-2 2-3 2-5M40 19c0-2 2-3 2-5" stroke="#f97316" stroke-width="2" stroke-linecap="round"/><circle cx="22" cy="35" r="2.5" fill="#e2e8f0"/><circle cx="42" cy="35" r="2.5" fill="#e2e8f0"/></svg>`,
    laptop: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="13" y="14" width="38" height="26" rx="3" fill="#0f172a" stroke="#475569" stroke-width="2"/><rect x="16" y="17" width="32" height="20" rx="1" fill="#244f91"/><path d="M7 42h50l-3 5H10l-3-5z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
    purifier: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="17" y="9" width="30" height="44" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><path d="M25 22c0-4 7-10 7-10s7 6 7 10a7 7 0 0 1-14 0z" fill="#38bdf8"/><path d="M23 39h18v7H23z" fill="#eef4fc"/><path d="M32 39v-5h5" stroke="#475569" stroke-width="2" stroke-linecap="round"/></svg>`,
    geyser: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="19" y="8" width="26" height="44" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><circle cx="32" cy="24" r="5" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/><path d="M27 52v5M37 52v5" stroke="#244f91" stroke-width="2.5" stroke-linecap="round"/></svg>`
  };

  const AC_CATEGORIES = [
    {
      id: "ac",
      group: "AC Service & Repair",
      name: "AC Service & Repair",
      icon: AC_ICONS.ac,
      services: [
        {
          id: "ac-foam-service",
          name: "Split & Window AC Foam-Jet Servicing",
          price: 499,
          startsAt: true,
          duration: "45 mins",
          badge: "POPULAR",
          bullets: [
            "Deep foam-jet cleaning of indoor cooling coils, blower & drain tray",
            "Outdoor condenser water wash & cooling performance check"
          ],
          includes: [
            "Indoor coil, filter & blower foam-jet wash with protective jacket",
            "Outdoor unit high-pressure wash",
            "Airflow & cooling temperature check"
          ],
          excludes: ["Gas refilling or spare parts (quoted separately if needed)"]
        },
        {
          id: "ac-inspection",
          name: "AC Inspection / Cooling & Water Leakage Checkup",
          price: 249,
          startsAt: true,
          duration: "45 mins",
          bullets: [
            "Complete diagnosis for low cooling, water dripping, noise or power issues",
            "Drain pipe flushing & PCB/sensor inspection"
          ],
          includes: [
            "Cooling coil, drain line & compressor checkup",
            "Clear repair quote before any work begins",
            "7-day Nivas Care service guarantee"
          ],
          excludes: ["Spare parts or gas refilling"]
        },
        {
          id: "ac-gas-refill",
          name: "AC Gas Refilling & Leakage Repair",
          price: 1799,
          startsAt: true,
          duration: "75 mins",
          bullets: [
            "Nitrogen pressure leak check, brazing & vacuuming before gas top-up",
            "R32 / R410A / R22 refrigerant refilling for peak cooling"
          ],
          includes: [
            "Leak detection & joint sealing",
            "Vacuuming & refrigerant gas refilling",
            "Post-refill cooling & ampere check"
          ],
          excludes: ["Major coil or compressor replacement"]
        },
        {
          id: "ac-install-uninstall",
          name: "AC Installation & Uninstallation",
          price: 799,
          startsAt: true,
          duration: "60 mins",
          bullets: [
            "Safe mounting, indoor/outdoor unit alignment & drain pipe setup",
            "Gas lock & careful uninstallation for shifting"
          ],
          includes: [
            "Indoor & outdoor unit installation or uninstallation",
            "Copper pipe connection & leakage check",
            "Final cooling & vibration test"
          ],
          excludes: ["Extra copper pipe, outdoor stand, or core-cutting"]
        }
      ]
    }
  ];

  let activeAcCatId = "ac";
  let acCart = {};

  try {
    const saved = localStorage.getItem("nivas_ac_cart");
    if (saved) acCart = JSON.parse(saved) || {};
  } catch (e) {}

  function saveAcCart() {
    try { localStorage.setItem("nivas_ac_cart", JSON.stringify(acCart)); } catch (e) {}
  }

  function showAcToast(msg) {
    const t = document.getElementById("ebToast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._ebToastTimer);
    window._ebToastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function getAcServiceQty(serviceId) {
    return Object.values(acCart).reduce((sum, item) => item.serviceId === serviceId ? sum + item.qty : sum, 0);
  }

  function addToAcCart(service, optionObj) {
    const optLabel = optionObj ? optionObj.label : "";
    const price = optionObj ? optionObj.price : service.price;
    const key = service.id + (optLabel ? "::" + optLabel : "");
    if (!acCart[key]) {
      acCart[key] = { key, serviceId: service.id, name: service.name, optionLabel: optLabel, price, qty: 0 };
    }
    acCart[key].qty += 1;
    saveAcCart();
    renderAcServices();
    renderAcCart();
    showAcToast(`Added ${service.name} to cart`);
  }

  function updateAcQty(key, delta) {
    if (!acCart[key]) return;
    acCart[key].qty += delta;
    if (acCart[key].qty <= 0) delete acCart[key];
    saveAcCart();
    renderAcServices();
    renderAcCart();
  }

  function decrementAcService(serviceId) {
    const keys = Object.keys(acCart).filter(k => acCart[k].serviceId === serviceId);
    if (keys.length) updateAcQty(keys[keys.length - 1], -1);
  }

  function findAcServiceById(id) {
    for (const c of AC_CATEGORIES) {
      const found = c.services.find(s => s.id === id);
      if (found) return found;
    }
    return null;
  }

  function renderAcHubModal() {
    const body = document.getElementById("acHubModalBody");
    const groups = ["AC Service & Repair"];
    body.innerHTML = groups.map(grp => {
      const items = AC_CATEGORIES.filter(c => c.group === grp);
      return `
        <div class="ac-hub-section-label">${grp}</div>
        <div class="ac-hub-grid">
          ${items.map(cat => `
            <button type="button" class="ac-hub-card" data-hub-cat="${cat.id}">
              <div class="ac-hub-thumb">${cat.icon}</div>
              <span>${cat.name}</span>
            </button>
          `).join("")}
        </div>
      `;
    }).join("");

    body.querySelectorAll("[data-hub-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosenCat = btn.dataset.hubCat;
        closeAcHubModal();
        openAcBookingView(chosenCat);
      });
    });
  }

  function openAcHubModal() {
    renderAcHubModal();
    document.getElementById("acCategoryHubModal").classList.add("open");
  }

  function closeAcHubModal() {
    document.getElementById("acCategoryHubModal").classList.remove("open");
  }

  function renderAcCategories() {
    const grid = document.getElementById("acCategoryGrid");
    grid.innerHTML = AC_CATEGORIES.map(cat => `
      <button type="button" class="eb-cat-btn ${cat.id === activeAcCatId ? 'active' : ''}" data-ac-cat="${cat.id}">
        <div class="eb-cat-thumb">${cat.icon}</div>
        <span class="eb-cat-label">${cat.name}</span>
      </button>
    `).join("");

    grid.querySelectorAll(".eb-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeAcCatId = btn.dataset.acCat;
        updateActiveAcCategoryUI(activeAcCatId);
        const target = document.getElementById("ac-sec-" + activeAcCatId);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function updateActiveAcCategoryUI(catId) {
    document.querySelectorAll("#acCategoryGrid .eb-cat-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.acCat === catId);
    });
  }

  function renderAcServices() {
    const list = document.getElementById("acServiceList");
    list.innerHTML = AC_CATEGORIES.map(cat => `
      <div class="eb-cat-section" id="ac-sec-${cat.id}" data-ac-cat-sec="${cat.id}">
        <div class="eb-cat-heading">
          <h2>${cat.name}</h2>
          <span class="eb-cat-count">${cat.services.length} service${cat.services.length > 1 ? 's' : ''}</span>
        </div>
        ${cat.services.map(svc => {
          const qty = getAcServiceQty(svc.id);
          const priceText = `${svc.startsAt ? "Starting from " : ""}₹${svc.price.toLocaleString("en-IN")}${svc.priceNote || ""}`;
          const mediaHtml = svc.badge === "10% OFF"
            ? `<div class="eb-service-imgbox eb-discount-box"><span>10%<br>OFF</span></div>`
            : `<div class="eb-service-imgbox">${cat.icon}</div>`;

          const actionHtml = qty > 0
            ? `<div class="eb-stepper">
                 <button type="button" data-ac-action="dec" data-id="${svc.id}" aria-label="Decrease">−</button>
                 <span>${qty}</span>
                 <button type="button" data-ac-action="inc" data-id="${svc.id}" aria-label="Increase">+</button>
               </div>`
            : `<button type="button" class="eb-add-btn" data-ac-action="add" data-id="${svc.id}">Add</button>`;

          return `
            <article class="eb-service-card">
              <div class="eb-service-info">
                <h3 class="eb-service-title">${svc.name}</h3>
                <div class="eb-price-row">
                  ${priceText} <span class="eb-duration">· ${svc.duration}</span>
                </div>
                <ul class="eb-service-bullets">
                  ${svc.bullets.map(b => `<li>${b}</li>`).join("")}
                </ul>
                <div class="eb-card-links">
                  <button type="button" class="eb-link-btn" data-ac-action="details" data-id="${svc.id}">View details</button>
                </div>
              </div>
              <div class="eb-service-media">
                ${mediaHtml}
                <div class="eb-add-wrap">
                  ${actionHtml}
                  ${svc.options ? `<span class="eb-options-hint">${svc.options.length} options</span>` : ``}
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `).join("");

    list.querySelectorAll("[data-ac-action]").forEach(el => {
      el.addEventListener("click", () => {
        const svc = findAcServiceById(el.dataset.id);
        if (!svc) return;
        const act = el.dataset.acAction;
        if (act === "add" || act === "inc") {
          if (svc.options && svc.options.length > 0) {
            openAcDetailModal(svc, "options");
          } else {
            addToAcCart(svc, null);
          }
        } else if (act === "dec") {
          decrementAcService(svc.id);
        } else if (act === "details") {
          openAcDetailModal(svc, "details");
        }
      });
    });

    if (window._acObserver) window._acObserver.disconnect();
    if ("IntersectionObserver" in window) {
      window._acObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeAcCatId = entry.target.dataset.acCatSec;
            updateActiveAcCategoryUI(activeAcCatId);
            break;
          }
        }
      }, { rootMargin: "-90px 0px -65% 0px", threshold: 0 });
      list.querySelectorAll(".eb-cat-section").forEach(sec => window._acObserver.observe(sec));
    }
  }

  function renderAcCart() {
    const items = Object.values(acCart);
    const totalQty = items.reduce((s, i) => s + i.qty, 0);
    const totalAmt = items.reduce((s, i) => s + i.price * i.qty, 0);

    document.getElementById("acTopCartCount").textContent = totalQty;
    document.getElementById("acTopCartTotal").textContent = totalAmt.toLocaleString("en-IN");
    if (window.updateHomeCartUI) window.updateHomeCartUI();

    const box = document.getElementById("acCartItems");
    if (items.length === 0) {
      box.innerHTML = `<div class="eb-cart-empty">No items in your cart.<br>Add any AC or appliance service to get started.</div>`;
      return;
    }

    const freeVisit = totalAmt >= 500;
    box.innerHTML = `
      ${items.map(item => `
        <div class="eb-cart-item">
          <div class="eb-cart-item-name">
            ${item.name}
            ${item.optionLabel ? `<span class="eb-cart-item-sub">${item.optionLabel}</span>` : ``}
          </div>
          <div class="eb-stepper">
            <button type="button" data-ac-cart-dec="${item.key}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-ac-cart-inc="${item.key}">+</button>
          </div>
          <div style="font-weight:700;min-width:52px;text-align:right;">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
        </div>
      `).join("")}
      <div class="eb-cart-summary">
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#475569;">
          <span>Visitation &amp; safety check</span>
          <span>${freeVisit ? '<strong style="color:#1c7655;">FREE</strong>' : '₹49'}</span>
        </div>
        <div class="eb-cart-total-row">
          <span>Total</span>
          <span>₹${(totalAmt + (freeVisit ? 0 : 49)).toLocaleString("en-IN")}</span>
        </div>
        <button type="button" class="eb-checkout-btn" id="acProceedBookBtn">Proceed to Book</button>
      </div>
    `;

    box.querySelectorAll("[data-ac-cart-dec]").forEach(b => b.addEventListener("click", () => updateAcQty(b.dataset.acCartDec, -1)));
    box.querySelectorAll("[data-ac-cart-inc]").forEach(b => b.addEventListener("click", () => updateAcQty(b.dataset.acCartInc, 1)));
    document.getElementById("acProceedBookBtn").addEventListener("click", openAcCheckoutModal);
  }

  function openAcDetailModal(svc, initialTab) {
    const modal = document.getElementById("ebDetailModal");
    const body = document.getElementById("ebDetailModalBody");

    function draw(tab) {
      const hasOptions = svc.options && svc.options.length > 0;
      body.innerHTML = `
        <div style="padding-right:28px;">
          <h2 style="margin:0 0 6px;font-size:20px;font-weight:800;">${svc.name}</h2>
          <div style="font-size:13px;color:#475569;">
            Duration: ${svc.duration}
          </div>
        </div>
        <div class="eb-modal-tabs">
          ${hasOptions ? `<button type="button" class="eb-tab-btn ${tab==='options'?'active':''}" data-tab="options">Select Option</button>` : ''}
          <button type="button" class="eb-tab-btn ${tab==='details'?'active':''}" data-tab="details">View Details</button>
        </div>
        <div id="ebModalTabContent"></div>
      `;

      const content = body.querySelector("#ebModalTabContent");
      if (tab === "options" && hasOptions) {
        content.innerHTML = svc.options.map((opt, idx) => `
          <div class="eb-option-row">
            <div>
              <div style="font-weight:700;font-size:14px;">${opt.label}</div>
              <div style="font-size:12px;color:#64748b;">₹${opt.price} · ${opt.duration}</div>
            </div>
            <button type="button" class="eb-add-btn" data-opt-idx="${idx}">Add ₹${opt.price}</button>
          </div>
        `).join("");
        content.querySelectorAll("[data-opt-idx]").forEach(btn => {
          btn.addEventListener("click", () => {
            addToAcCart(svc, svc.options[Number(btn.dataset.optIdx)]);
            modal.classList.remove("open");
          });
        });
      } else {
        content.innerHTML = `
          <h4 style="margin:0 0 8px;font-size:14px;color:#1c7655;">What's Included</h4>
          <ul style="margin:0 0 14px;padding-left:18px;font-size:13px;color:#334155;line-height:1.55;">
            ${svc.includes.map(x => `<li>${x}</li>`).join("")}
          </ul>
          <h4 style="margin:0 0 8px;font-size:14px;color:#b91c1c;">Please Note (Excluded)</h4>
          <ul style="margin:0 0 16px;padding-left:18px;font-size:13px;color:#334155;line-height:1.55;">
            ${svc.excludes.map(x => `<li>${x}</li>`).join("")}
          </ul>
          <div style="background:#eef2f8;border-radius:10px;padding:12px;font-size:12px;color:#18365f;margin-bottom:14px;">
            <strong>Nivas Care 7-Day Guarantee:</strong> If the same issue recurs within 7 days of service, our technician will re-visit free of labor charge.
          </div>
          ${!hasOptions ? `<button type="button" class="eb-checkout-btn" id="ebModalDirectAdd">Add Service · ₹${svc.price}</button>` : `<button type="button" class="eb-checkout-btn" id="ebModalGoOpts">Choose Option &amp; Add</button>`}
        `;
        const directBtn = content.querySelector("#ebModalDirectAdd");
        if (directBtn) directBtn.addEventListener("click", () => { addToAcCart(svc, null); modal.classList.remove("open"); });
        const goOpts = content.querySelector("#ebModalGoOpts");
        if (goOpts) goOpts.addEventListener("click", () => draw("options"));
      }

      body.querySelectorAll("[data-tab]").forEach(tbtn => {
        tbtn.addEventListener("click", () => draw(tbtn.dataset.tab));
      });
    }

    draw(initialTab === "options" && (!svc.options || !svc.options.length) ? "details" : initialTab);
    modal.classList.add("open");
  }

  function openAcCheckoutModal() {
    const items = Object.values(acCart);
    if (!items.length) return;
    const subTotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const visitFee = subTotal >= 500 ? 0 : 49;
    const grandTotal = subTotal + visitFee;

    const modal = document.getElementById("ebCheckoutModal");
    const body = document.getElementById("ebCheckoutModalBody");
    body.innerHTML = `
      <h2 style="font-family:Manrope,sans-serif;margin:0 0 4px;font-size:21px;font-weight:700;color:#18365f;">Book via WhatsApp</h2>
      <p style="margin:0 0 16px;font-size:13px;color:#5d6d83;">Nivas Care AC &amp; Appliances · Jabalpur (${items.length} item${items.length>1?'s':''}, Total ₹${grandTotal.toLocaleString("en-IN")})</p>
      <form id="acBookingForm">
        <div class="eb-form-group">
          <label>Full Name</label>
          <input type="text" id="acCustName" required placeholder="e.g., Shashank Singh">
        </div>
        <div class="eb-form-group">
          <label>Mobile Number</label>
          <input type="tel" id="acCustPhone" required placeholder="10-digit mobile number">
        </div>
        <div class="eb-form-group">
          <label>Jabalpur Address / Locality</label>
          <textarea id="acCustAddr" rows="2" required placeholder="House no., street, landmark (e.g., Wright Town, Jabalpur)"></textarea>
        </div>
        <div class="eb-form-group">
          <label>Preferred Time Slot</label>
          <select id="acCustSlot">
            <option>Today, 9:00 AM – 12:00 PM</option>
            <option>Today, 12:00 PM – 4:00 PM</option>
            <option>Today, 4:00 PM – 8:00 PM</option>
            <option>Tomorrow Morning (9:00 AM – 12:00 PM)</option>
            <option>Tomorrow Afternoon (12:00 PM – 4:00 PM)</option>
          </select>
        </div>
        <button type="submit" class="eb-wa-btn">Book via WhatsApp ↗</button>
      </form>
    `;

    document.getElementById("acBookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("acCustName").value.trim();
      const phone = document.getElementById("acCustPhone").value.trim();
      const addr = document.getElementById("acCustAddr").value.trim();
      const slot = document.getElementById("acCustSlot").value;
      const lines = items.map(i => `• ${i.name}${i.optionLabel ? ' ('+i.optionLabel+')' : ''} × ${i.qty} = ₹${i.price*i.qty}`);
      const msg = [
        "Hi Nivas Care, I want to book AC & Appliance service:",
        "",
        ...lines,
        `Visitation & Safety Check: ${visitFee === 0 ? 'FREE' : '₹49'}`,
        `Total Amount: ₹${grandTotal}`,
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Address: ${addr}`,
        `Preferred Slot: ${slot}`
      ].join("\n");

      const waUrl = "https://wa.me/918817367339?text=" + encodeURIComponent(msg);
      window.open(waUrl, "_blank", "noopener");

      body.innerHTML = `
        <div style="text-align:center;padding:12px 6px;">
          <div style="width:52px;height:52px;border-radius:50%;background:#eef2f8;color:#1c7655;font-size:26px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;border:1px solid #b9c8dc;">✓</div>
          <h2 style="font-family:Manrope,sans-serif;margin:0 0 8px;font-size:20px;color:#18365f;">Opening WhatsApp...</h2>
          <p style="margin:0 0 18px;font-size:13px;color:#5d6d83;">Your booking details have been pre-filled for <strong>+91 88173 67339</strong>. Just press Send in WhatsApp to confirm your visit.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="eb-wa-btn" style="text-decoration:none;margin-bottom:10px;">Open WhatsApp Again ↗</a>
          <button type="button" class="eb-back-btn" id="acDoneCloseBtn" style="width:100%;justify-content:center;">Close</button>
        </div>
      `;
      document.getElementById("acDoneCloseBtn").addEventListener("click", () => modal.classList.remove("open"));
    });

    modal.classList.add("open");
  }

  function openAcBookingView(selectedCatId) {
    if (!document.body.className.includes("booking-mode")) {
      window.__nivasSavedScrollY = window.scrollY || window.pageYOffset || 0;
      if (window.history && window.history.pushState) {
        try { window.history.pushState({ nivasView: true }, "", "#services-view"); } catch (e) {}
      }
    }
    document.body.classList.remove("booking-mode", "pl-booking-mode", "cl-booking-mode", "gr-booking-mode", "cw-booking-mode");
    ["cleaning-booking-view", "grooming-booking-view", "carwash-booking-view"].forEach(vid => {
      const el = document.getElementById(vid);
      if (el) { el.classList.remove("active"); el.setAttribute("aria-hidden", "true"); }
    });
    const plView = document.getElementById("plumbing-booking-view");
    if (plView) {
      plView.classList.remove("active");
      plView.setAttribute("aria-hidden", "true");
    }
    const ebView = document.getElementById("electrician-booking-view");
    if (ebView) {
      ebView.classList.remove("active");
      ebView.setAttribute("aria-hidden", "true");
    }

    document.body.classList.add("ac-booking-mode");
    const view = document.getElementById("ac-booking-view");
    view.classList.add("active");
    view.setAttribute("aria-hidden", "false");

    if (selectedCatId) {
      activeAcCatId = selectedCatId;
      updateActiveAcCategoryUI(activeAcCatId);
      const target = document.getElementById("ac-sec-" + selectedCatId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "instant", block: "start" }), 10);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function closeAcBookingView() {
    document.body.classList.remove("ac-booking-mode");
    const view = document.getElementById("ac-booking-view");
    view.classList.remove("active");
    view.setAttribute("aria-hidden", "true");
    const savedY = window.__nivasSavedScrollY || 0;
    window.__nivasSavedScrollY = null;
    window.scrollTo({ top: savedY, behavior: "instant" });
  }

  document.getElementById("openAcBookingBtn").addEventListener("click", openAcHubModal);
  document.getElementById("acCloseHubModal").addEventListener("click", closeAcHubModal);
  document.getElementById("acCategoryHubModal").addEventListener("click", (e) => {
    if (e.target.id === "acCategoryHubModal") closeAcHubModal();
  });
  document.getElementById("acOpenHubFromViewBtn").addEventListener("click", openAcHubModal);
  document.getElementById("acTopCartBtn").addEventListener("click", () => {
    if (window.openHomeGlobalCartModal) window.openHomeGlobalCartModal();
  });

  window.NIVAS_CATALOGS = window.NIVAS_CATALOGS || {};
  window.NIVAS_CATALOGS.ac = AC_CATEGORIES;
  window.NIVAS_NAV = window.NIVAS_NAV || {};
  window.NIVAS_NAV.ac = { openView: openAcBookingView, openHub: openAcHubModal };
  window.NIVAS_CART_SOURCES = window.NIVAS_CART_SOURCES || [];
  window.NIVAS_CART_SOURCES.push({
    id: "ac",
    label: "AC & Appliances",
    getItems: () => Object.entries(acCart).map(([k, v]) => ({ key: k, name: v.name, price: v.price, qty: v.qty })),
    inc: (k) => { if (acCart[k]) { acCart[k].qty += 1; renderAcServices(); renderAcCart(); } },
    dec: (k) => { if (acCart[k]) { acCart[k].qty -= 1; if (acCart[k].qty <= 0) delete acCart[k]; renderAcServices(); renderAcCart(); } },
    clear: () => { Object.keys(acCart).forEach(k => delete acCart[k]); renderAcServices(); renderAcCart(); }
  });
  renderAcCategories();
  renderAcServices();
  renderAcCart();
})();

// Plumbing Service Catalog & Interactive Booking Engine
(function() {
  const PL_ICONS = {
    tap: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M12 22h18a6 6 0 0 1 6 6v4h-6v-4H12v-6z" fill="#e2e8f0" stroke="#334155" stroke-width="2"/><path d="M18 14h10M23 14v8" stroke="#244f91" stroke-width="2.5" stroke-linecap="round"/><path d="M33 36c0 2.5-2 4.5-2 4.5s-2-2-2-4.5a2 2 0 0 1 4 0z" fill="#3b82f6"/></svg>`,
    toilet: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="14" y="8" width="14" height="16" rx="2" fill="#fff" stroke="#475569" stroke-width="2"/><path d="M12 24h24c0 8-5 14-12 14s-12-6-12-14z" fill="#eef4fc" stroke="#334155" stroke-width="2"/><path d="M18 38h12v4H18z" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/></svg>`,
    bath: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M12 26V14a6 6 0 0 1 12 0v2" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/><path d="M18 16h12l3 5H15l3-5z" fill="#dbeafe" stroke="#244f91" stroke-width="2"/><path d="M18 26v4M24 26v6M30 26v4" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/></svg>`,
    accessories: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="10" y="16" width="28" height="4" rx="2" fill="#334155"/><path d="M15 20v16h12V20" fill="#eef4fc" stroke="#244f91" stroke-width="2"/><rect x="30" y="23" width="8" height="10" rx="2" fill="#dbeafe" stroke="#475569" stroke-width="1.5"/></svg>`,
    basin: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M10 22h28c0 7-6 12-14 12s-14-5-14-12z" fill="#fff" stroke="#334155" stroke-width="2"/><path d="M21 34v8M27 34v8" stroke="#64748b" stroke-width="2"/><path d="M24 12v10M24 12h6" stroke="#244f91" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    drainage: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="14" fill="#f1f5f9" stroke="#334155" stroke-width="2"/><path d="M16 20h16M14 24h20M16 28h16" stroke="#244f91" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    appliances: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="10" y="10" width="28" height="28" rx="4" fill="#fff" stroke="#475569" stroke-width="2"/><circle cx="24" cy="25" r="7" fill="#dbeafe" stroke="#244f91" stroke-width="2"/><path d="M16 15h6" stroke="#334155" stroke-width="2" stroke-linecap="round"/></svg>`,
    tank: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="13" y="12" width="22" height="28" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2"/><path d="M13 20h22M13 28h22" stroke="#334155" stroke-width="1.5"/><rect x="18" y="8" width="12" height="4" rx="1" fill="#244f91"/></svg>`,
    consult: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="17" r="7" fill="#102c27"/><path d="M12 38c0-6.6 5.4-12 12-12s12 5.4 12 12" fill="#102c27"/><path d="M17 14h14l-2-4H19l-2 4z" fill="#244f91"/></svg>`
  };

  const PL_CATEGORIES = [];

  let plCart = [];
  try {
    plCart = JSON.parse(localStorage.getItem("nivas_plumbing_cart_v1") || "[]");
  } catch(e) { plCart = []; }

  let activePlCatId = "";

  function savePlCart() {
    try { localStorage.setItem("nivas_plumbing_cart_v1", JSON.stringify(plCart)); } catch(e) {}
  }

  function showPlToast(msg) {
    const t = document.getElementById("ebToast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__plToastTimer);
    window.__plToastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  function getPlServiceQty(serviceId) {
    return plCart.filter(i => i.serviceId === serviceId).reduce((s, i) => s + i.qty, 0);
  }

  function addToPlCart(service, optionObj) {
    const optLabel = optionObj ? optionObj.label : "";
    const unitPrice = optionObj ? optionObj.price : service.price;
    const itemKey = service.id + (optLabel ? "::" + optLabel : "");
    const existing = plCart.find(i => i.key === itemKey);
    if (existing) {
      existing.qty += 1;
    } else {
      plCart.push({
        key: itemKey,
        serviceId: service.id,
        name: service.name + (optLabel ? " — " + optLabel : ""),
        price: unitPrice,
        qty: 1
      });
    }
    savePlCart();
    renderPlServices();
    renderPlCart();
    showPlToast("Added " + service.name + " to cart");
  }

  function updatePlQty(itemKey, delta) {
    const idx = plCart.findIndex(i => i.key === itemKey);
    if (idx === -1) return;
    plCart[idx].qty += delta;
    if (plCart[idx].qty <= 0) plCart.splice(idx, 1);
    savePlCart();
    renderPlServices();
    renderPlCart();
  }

  function decrementPlService(serviceId) {
    const idx = plCart.findIndex(i => i.serviceId === serviceId);
    if (idx === -1) return;
    plCart[idx].qty -= 1;
    if (plCart[idx].qty <= 0) plCart.splice(idx, 1);
    savePlCart();
    renderPlServices();
    renderPlCart();
  }

  function findPlServiceById(id) {
    for (const c of PL_CATEGORIES) {
      const s = c.services.find(x => x.id === id);
      if (s) return s;
    }
    return null;
  }

  function renderPlHubModal() {
    const body = document.getElementById("plHubModalBody");
    body.innerHTML = `
      <div class="eb-hub-grid">
        ${PL_CATEGORIES.map(cat => `
          <button type="button" class="ac-hub-card eb-hub-card ${cat.id === activePlCatId ? 'active' : ''}" data-pl-hub-cat="${cat.id}">
            <div class="ac-hub-thumb">${cat.icon}</div>
            <span>${cat.name}</span>
          </button>
        `).join("")}
      </div>
    `;

    body.querySelectorAll("[data-pl-hub-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosenCat = btn.dataset.plHubCat;
        closePlHubModal();
        openPlBookingView(chosenCat);
      });
    });
  }

  function openPlHubModal() {
    renderPlHubModal();
    document.getElementById("plCategoryHubModal").classList.add("open");
  }

  function closePlHubModal() {
    document.getElementById("plCategoryHubModal").classList.remove("open");
  }

  function renderPlCategories() {
    const grid = document.getElementById("plCategoryGrid");
    grid.innerHTML = PL_CATEGORIES.map(cat => `
      <button type="button" class="eb-cat-btn ${cat.id === activePlCatId ? 'active' : ''}" data-pl-cat="${cat.id}">
        <div class="eb-cat-thumb">${cat.icon}</div>
        <span>${cat.name}</span>
      </button>
    `).join("");

    grid.querySelectorAll(".eb-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.plCat;
        activePlCatId = id;
        updateActivePlCategoryUI(id);
        const target = document.getElementById("pl-sec-" + id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function updateActivePlCategoryUI(id) {
    document.querySelectorAll("#plCategoryGrid .eb-cat-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.plCat === id);
    });
  }

  function renderPlServices() {
    const container = document.getElementById("plServiceList");
    container.innerHTML = PL_CATEGORIES.map(cat => `
      <div class="eb-cat-section" id="pl-sec-${cat.id}" data-pl-cat-sec="${cat.id}">
        <div class="eb-cat-heading">
          <h2>${cat.name}</h2>
          <span class="eb-cat-count">${cat.services.length} service${cat.services.length > 1 ? 's' : ''}</span>
        </div>
        ${cat.services.map(srv => {
          const qty = getPlServiceQty(srv.id);
          const priceText = `${srv.startsAt ? "Starting from " : ""}₹${srv.price.toLocaleString("en-IN")}${srv.priceNote || ""}`;
          const mediaHtml = `<div class="eb-service-imgbox">${cat.icon}</div>`;

          const actionHtml = qty > 0
            ? `<div class="eb-stepper">
                 <button type="button" data-pl-dec="${srv.id}" aria-label="Decrease">−</button>
                 <span>${qty}</span>
                 <button type="button" data-pl-inc="${srv.id}" aria-label="Increase">+</button>
               </div>`
            : `<button type="button" class="eb-add-btn" data-pl-add="${srv.id}">Add</button>`;

          return `
            <article class="eb-service-card">
              <div class="eb-service-info">
                <h3 class="eb-service-title">${srv.name}</h3>
                <div class="eb-price-row">
                  ${priceText} <span class="eb-duration">· ${srv.duration}</span>
                </div>
                <ul class="eb-service-bullets">
                  ${srv.bullets.map(b => `<li>${b}</li>`).join("")}
                </ul>
                <div class="eb-card-links">
                  <button type="button" class="eb-link-btn" data-pl-detail="${srv.id}">View details</button>
                </div>
              </div>
              <div class="eb-service-media">
                ${mediaHtml}
                <div class="eb-add-wrap">
                  ${actionHtml}
                  ${srv.options ? `<span class="eb-options-hint">${srv.options.length} options</span>` : ``}
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `).join("");

    container.querySelectorAll("[data-pl-add]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findPlServiceById(btn.dataset.plAdd);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openPlDetailModal(srv);
        } else {
          addToPlCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-pl-inc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findPlServiceById(btn.dataset.plInc);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openPlDetailModal(srv);
        } else {
          addToPlCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-pl-dec]").forEach(btn => {
      btn.addEventListener("click", () => decrementPlService(btn.dataset.plDec));
    });

    container.querySelectorAll("[data-pl-detail]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findPlServiceById(btn.dataset.plDetail);
        if (srv) openPlDetailModal(srv);
      });
    });
  }

  function renderPlCart() {
    const totalCount = plCart.reduce((s, i) => s + i.qty, 0);
    const totalAmount = plCart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("plTopCartCount").textContent = totalCount;
    document.getElementById("plTopCartTotal").textContent = totalAmount.toLocaleString("en-IN");
    if (window.updateHomeCartUI) window.updateHomeCartUI();

    const wrap = document.getElementById("plCartItems");
    if (plCart.length === 0) {
      wrap.innerHTML = `<div class="eb-cart-empty">No plumbing services added yet.<br>Tap <strong>Add</strong> on any service to build your booking.</div>`;
      return;
    }

    const discountNote = totalAmount >= 500
      ? `<div style="font-size:12.5px;color:#15803d;font-weight:700;margin-bottom:8px;">✓ Visitation fee waived on orders ₹500+</div>`
      : `<div style="font-size:12px;color:#64748b;margin-bottom:8px;">Add ₹${(500 - totalAmount).toLocaleString("en-IN")} more for free visitation fee</div>`;

    wrap.innerHTML = `
      ${plCart.map(item => `
        <div class="eb-cart-item">
          <div>
            <div class="eb-cart-item-name">${item.name}</div>
            <div class="eb-cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
          </div>
          <div class="eb-qty-box" style="height:30px;">
            <button type="button" data-pl-cart-dec="${item.key}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-pl-cart-inc="${item.key}">+</button>
          </div>
        </div>
      `).join("")}
      <div class="eb-cart-total-row">
        <span>Total Payable</span>
        <span>₹${totalAmount.toLocaleString("en-IN")}</span>
      </div>
      ${discountNote}
      <button type="button" class="eb-checkout-btn" id="plProceedBookBtn">Book Plumber on WhatsApp</button>
    `;

    wrap.querySelectorAll("[data-pl-cart-dec]").forEach(b => {
      b.addEventListener("click", () => updatePlQty(b.dataset.plCartDec, -1));
    });
    wrap.querySelectorAll("[data-pl-cart-inc]").forEach(b => {
      b.addEventListener("click", () => updatePlQty(b.dataset.plCartInc, 1));
    });
    document.getElementById("plProceedBookBtn").addEventListener("click", openPlCheckoutModal);
  }

  function openPlDetailModal(srv) {
    const modal = document.getElementById("ebDetailModal");
    const body = document.getElementById("ebDetailModalBody");
    let selectedOptIdx = 0;

    function draw() {
      const activeOpt = srv.options ? srv.options[selectedOptIdx] : null;
      const activePrice = activeOpt ? activeOpt.price : srv.price;
      const activeDur = activeOpt ? activeOpt.duration : srv.duration;

      body.innerHTML = `
        <span class="eb-badge" style="margin-bottom:8px;">${srv.badge || "Plumber"}</span>
        <h2 style="font-size:21px;font-weight:800;margin:0 0 6px;">${srv.name}</h2>
        <div style="font-size:20px;font-weight:800;color:#0f172a;margin-bottom:14px;">${srv.startsAt ? "Starting from " : ""}₹${srv.price.toLocaleString("en-IN")}${srv.priceNote || ""}</div>

        ${srv.options ? `
          <div style="margin-bottom:14px;">
            <div style="font-size:13px;font-weight:700;margin-bottom:8px;color:#334155;">Select option:</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${srv.options.map((opt, idx) => `
                <button type="button" data-pl-opt="${idx}" style="padding:8px 12px;border-radius:10px;border:1.5px solid ${idx === selectedOptIdx ? '#244f91' : '#e2e8f0'};background:${idx === selectedOptIdx ? '#eef4fc' : '#fff'};color:${idx === selectedOptIdx ? '#244f91' : '#334155'};font-weight:700;font-size:12.5px;cursor:pointer;font-family:inherit;">
                  ${opt.label} · ₹${opt.price.toLocaleString("en-IN")}
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="eb-modal-section">
          <h4>What's Included</h4>
          <ul>${srv.includes.map(x => `<li>${x}</li>`).join("")}</ul>
        </div>

        <div class="eb-modal-section">
          <h4>What's Excluded</h4>
          <ul>${srv.excludes.map(x => `<li>${x}</li>`).join("")}</ul>
        </div>

        <button type="button" class="eb-checkout-btn" id="plModalAddBtn">Add to Cart · ₹${activePrice.toLocaleString("en-IN")}</button>
      `;

      body.querySelectorAll("[data-pl-opt]").forEach(btn => {
        btn.addEventListener("click", () => {
          selectedOptIdx = Number(btn.dataset.plOpt);
          draw();
        });
      });

      document.getElementById("plModalAddBtn").addEventListener("click", () => {
        addToPlCart(srv, activeOpt);
        modal.classList.remove("open");
      });
    }

    draw();
    modal.classList.add("open");
  }

  function openPlCheckoutModal() {
    const modal = document.getElementById("ebCheckoutModal");
    const body = document.getElementById("ebCheckoutModalBody");
    const totalAmount = plCart.reduce((s, i) => s + i.price * i.qty, 0);

    body.innerHTML = `
      <h2 style="font-size:20px;font-weight:800;margin:0 0 6px;">Confirm Plumber Booking</h2>
      <p style="font-size:13.5px;color:#64748b;margin:0 0 16px;">Enter your Jabalpur address and preferred time slot to confirm via WhatsApp.</p>
      <form id="plBookingForm">
        <div class="eb-form-field">
          <label for="plCustName">Full Name</label>
          <input id="plCustName" type="text" required placeholder="e.g., Shashank Singh" />
        </div>
        <div class="eb-form-field">
          <label for="plCustPhone">Mobile Number</label>
          <input id="plCustPhone" type="tel" required placeholder="e.g., 9876543210" />
        </div>
        <div class="eb-form-field">
          <label for="plCustAddr">Address in Jabalpur</label>
          <input id="plCustAddr" type="text" required placeholder="House/Flat No., Locality (e.g., Sharda Colony, New Kanchanpur)" />
        </div>
        <div class="eb-form-field">
          <label for="plCustSlot">Preferred Time Slot</label>
          <select id="plCustSlot">
            <option value="Today — Next Available (within 60 mins)">Today — Next Available (within 60 mins)</option>
            <option value="Today — Afternoon (12 PM – 4 PM)">Today — Afternoon (12 PM – 4 PM)</option>
            <option value="Today — Evening (4 PM – 8 PM)">Today — Evening (4 PM – 8 PM)</option>
            <option value="Tomorrow — Morning (9 AM – 12 PM)">Tomorrow — Morning (9 AM – 12 PM)</option>
          </select>
        </div>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px;">
          <div style="font-weight:700;margin-bottom:6px;">Order Summary (₹${totalAmount.toLocaleString("en-IN")})</div>
          ${plCart.map(i => `<div>• ${i.name} × ${i.qty} — ₹${(i.price * i.qty).toLocaleString("en-IN")}</div>`).join("")}
        </div>
        <button type="submit" class="eb-checkout-btn">Confirm & Open WhatsApp ↗</button>
      </form>
    `;

    document.getElementById("plBookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("plCustName").value.trim();
      const phone = document.getElementById("plCustPhone").value.trim();
      const addr = document.getElementById("plCustAddr").value.trim();
      const slot = document.getElementById("plCustSlot").value;

      const itemsList = plCart.map(i => `- ${i.name} x ${i.qty} (₹${i.price * i.qty})`).join("\n");
      const msg = [
        "Hi Nivas Care! I would like to book Plumber Services:",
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
          <div style="width:52px;height:52px;border-radius:50%;background:#dcfce7;color:#15803d;display:grid;place-items:center;font-size:26px;margin:0 auto 12px;">✓</div>
          <h3 style="font-size:19px;font-weight:800;margin:0 0 8px;">Booking Ready on WhatsApp!</h3>
          <p style="font-size:13.5px;color:#475569;margin:0 0 16px;">If WhatsApp didn't open automatically, click below to send your plumber booking.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="eb-checkout-btn" style="display:block;text-decoration:none;text-align:center;margin-bottom:10px;">Open WhatsApp Again ↗</a>
          <button type="button" class="eb-back-btn" id="plDoneCloseBtn" style="width:100%;justify-content:center;">Close</button>
        </div>
      `;
      document.getElementById("plDoneCloseBtn").addEventListener("click", () => modal.classList.remove("open"));
    });

    modal.classList.add("open");
  }

  function openPlBookingView(selectedCatId) {
    if (!document.body.className.includes("booking-mode")) {
      window.__nivasSavedScrollY = window.scrollY || window.pageYOffset || 0;
      if (window.history && window.history.pushState) {
        try { window.history.pushState({ nivasView: true }, "", "#services-view"); } catch (e) {}
      }
    }
    document.body.classList.remove("booking-mode", "ac-booking-mode", "cl-booking-mode", "gr-booking-mode", "cw-booking-mode");
    ["cleaning-booking-view", "grooming-booking-view", "carwash-booking-view"].forEach(vid => {
      const el = document.getElementById(vid);
      if (el) { el.classList.remove("active"); el.setAttribute("aria-hidden", "true"); }
    });
    const ebView = document.getElementById("electrician-booking-view");
    if (ebView) {
      ebView.classList.remove("active");
      ebView.setAttribute("aria-hidden", "true");
    }
    const acView = document.getElementById("ac-booking-view");
    if (acView) {
      acView.classList.remove("active");
      acView.setAttribute("aria-hidden", "true");
    }

    document.body.classList.add("pl-booking-mode");
    const view = document.getElementById("plumbing-booking-view");
    view.classList.add("active");
    view.setAttribute("aria-hidden", "false");

    if (selectedCatId) {
      activePlCatId = selectedCatId;
      updateActivePlCategoryUI(activePlCatId);
      const target = document.getElementById("pl-sec-" + selectedCatId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "instant", block: "start" }), 10);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function closePlBookingView() {
    document.body.classList.remove("pl-booking-mode");
    const view = document.getElementById("plumbing-booking-view");
    view.classList.remove("active");
    view.setAttribute("aria-hidden", "true");
    const savedY = window.__nivasSavedScrollY || 0;
    window.__nivasSavedScrollY = null;
    window.scrollTo({ top: savedY, behavior: "instant" });
  }
  document.getElementById("plCloseHubModal").addEventListener("click", closePlHubModal);
  document.getElementById("plCategoryHubModal").addEventListener("click", (e) => {
    if (e.target.id === "plCategoryHubModal") closePlHubModal();
  });
  document.getElementById("plOpenHubFromViewBtn").addEventListener("click", openPlHubModal);
  document.getElementById("plTopCartBtn").addEventListener("click", () => {
    if (window.openHomeGlobalCartModal) window.openHomeGlobalCartModal();
  });

  window.NIVAS_CATALOGS = window.NIVAS_CATALOGS || {};
  window.NIVAS_CATALOGS.pl = PL_CATEGORIES;
  window.NIVAS_NAV = window.NIVAS_NAV || {};
  window.NIVAS_NAV.pl = { openView: openPlBookingView, openHub: openPlHubModal };
  window.NIVAS_CART_SOURCES = window.NIVAS_CART_SOURCES || [];
  window.NIVAS_CART_SOURCES.push({
    id: "pl",
    label: "Plumbing",
    getItems: () => plCart.map(i => ({ key: i.key, name: i.name, price: i.price, qty: i.qty })),
    inc: (k) => updatePlQty(k, 1),
    dec: (k) => updatePlQty(k, -1),
    clear: () => { plCart.length = 0; renderPlServices(); renderPlCart(); }
  });
  renderPlCategories();
  renderPlServices();
  renderPlCart();
})();
