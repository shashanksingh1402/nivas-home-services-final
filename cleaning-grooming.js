// Home & Tank Cleaning Service Catalog & Interactive Booking Engine
(function() {
  const CL_ICONS = {
    bathroom: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="10" y="22" width="28" height="10" rx="4" fill="#dbeafe" stroke="#334155" stroke-width="2"/><path d="M14 32v4M34 32v4M14 22V13a5 5 0 0 1 10 0v2" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/><path d="M22 17v3M26 17v3" stroke="#244f91" stroke-width="2" stroke-linecap="round"/></svg>`,
    kitchen: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="9" y="12" width="30" height="24" rx="3" fill="#fff" stroke="#334155" stroke-width="2"/><path d="M9 22h30M24 22v14" stroke="#334155" stroke-width="2"/><circle cx="17" cy="17" r="2" fill="#244f91"/><circle cx="24" cy="17" r="2" fill="#244f91"/><circle cx="31" cy="17" r="2" fill="#244f91"/></svg>`,
    living: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="8" y="21" width="32" height="11" rx="3" fill="#e0f2fe" stroke="#334155" stroke-width="2"/><path d="M12 21v-5a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v5M12 32v4M36 32v4" stroke="#334155" stroke-width="2" stroke-linecap="round"/></svg>`,
    fullhome: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M8 23 24 10l16 13" stroke="#244f91" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 21v16h22V21" fill="#f1f5f9" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><rect x="20" y="27" width="8" height="10" rx="1" fill="#dbeafe" stroke="#334155" stroke-width="1.8"/></svg>`,
    tank: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="13" y="12" width="22" height="28" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2"/><path d="M13 24c4-2 7 2 11 0s7 2 11 0" stroke="#38bdf8" stroke-width="2" fill="none"/><rect x="18" y="8" width="12" height="4" rx="1" fill="#244f91"/></svg>`
  };

  const CL_CATEGORIES = [
    {
      id: "sofa",
      group: "home",
      name: "Sofa & Carpet Cleaning",
      icon: CL_ICONS.living,
      services: [
        {
          id: "cl-sofa-carpet",
          name: "Sofa & Carpet Shampoo Cleaning",
          price: 249,
          startsAt: true,
          priceNote: " (Per Seat)",
          duration: "45 mins",
          badge: "Per Seat",
          bullets: [
            "Deep shampooing, dry vacuuming & stain treatment (₹249 per seat)",
            "Safe fabric-friendly foam extraction for sofas & carpets"
          ],
          includes: [
            "Dry vacuuming to remove deep dust & crumbs",
            "Foam shampoo scrubbing & wet extraction",
            "Odour-neutralizing finish"
          ],
          excludes: ["Permanent ink, dye, or bleach stains"]
        }
      ]
    },
    {
      id: "tank",
      group: "tank",
      name: "Water Tank Cleaning",
      icon: CL_ICONS.tank,
      services: [
        {
          id: "cl-water-tank",
          name: "Water Tank Cleaning (Overhead & Underground)",
          price: 599,
          startsAt: true,
          duration: "60 mins",
          badge: "POPULAR",
          bullets: [
            "Mechanized dewatering, sludge removal & high-pressure wall scrubbing",
            "Safe anti-bacterial sanitization for overhead & underground tanks"
          ],
          includes: [
            "Draining, sludge & silt removal",
            "High-pressure jet wash of tank walls & floor",
            "Hygienic anti-bacterial sanitization"
          ],
          excludes: ["Plumbing pipe replacement or crack waterproofing"]
        }
      ]
    },
    {
      id: "bathroom",
      group: "home",
      name: "Bathroom & Washroom",
      icon: CL_ICONS.bathroom,
      services: [
        {
          id: "cl-bathroom-deep",
          name: "Bathroom & Washroom Deep Cleaning",
          price: 599,
          startsAt: true,
          duration: "50 mins",
          bullets: [
            "Hard-water stain, soap scum & yellow tile deposit removal",
            "Includes pot, washbasin, shower, taps, mirror & floor scrubbing"
          ],
          includes: [
            "Tile & grout descaling with non-corrosive cleaners",
            "WC pot, basin, taps & shower sanitization",
            "Floor scrubbing & exhaust dusting"
          ],
          excludes: ["Permanent acid burns or wall paint stains"]
        }
      ]
    },
    {
      id: "kitchen",
      group: "home",
      name: "Kitchen Deep Cleaning",
      icon: CL_ICONS.kitchen,
      services: [
        {
          id: "cl-kitchen-deep",
          name: "Kitchen Deep Cleaning (Chimney, Tiles, Cabinets)",
          price: 999,
          startsAt: true,
          duration: "90 mins",
          bullets: [
            "Heavy grease & oil-stain removal from chimney exterior, tiles & cabinets",
            "Includes platform, sink, hob & exhaust fan degreasing"
          ],
          includes: [
            "Chimney hood, tiles & backsplash degreasing",
            "Cabinet exterior & shelf wiping",
            "Sink, countertop & floor sanitization"
          ],
          excludes: ["Internal chimney motor dismantling or utensil washing"]
        }
      ]
    },
    {
      id: "fullhome",
      group: "home",
      name: "Full Home / Flat Cleaning",
      icon: CL_ICONS.fullhome,
      services: [
        {
          id: "cl-full-home",
          name: "Full Home / Flat Deep Cleaning (1BHK, 2BHK, 3BHK)",
          price: 3499,
          startsAt: true,
          duration: "4 hrs",
          bullets: [
            "Complete room-by-room deep cleaning for 1BHK, 2BHK & 3BHK flats",
            "Covers bedrooms, living room, bathrooms, kitchen, windows & balconies"
          ],
          includes: [
            "Floor machine scrubbing & cobweb removal",
            "Kitchen, bathroom & balcony deep cleaning",
            "Windows, doors, fans & wardrobe exterior wiping"
          ],
          excludes: ["Wall painting, terrace, or chandelier dismantling"]
        }
      ]
    }
  ];

  let clCart = [];
  let activeClCatId = CL_CATEGORIES[0].id;

  function findClServiceById(id) {
    for (const c of CL_CATEGORIES) {
      const s = c.services.find(x => x.id === id);
      if (s) return s;
    }
    return null;
  }

  function getClServiceQty(serviceId) {
    return clCart.filter(i => i.serviceId === serviceId).reduce((s, i) => s + i.qty, 0);
  }

  function addToClCart(srv, optionObj) {
    const key = optionObj ? `${srv.id}::${optionObj.label}` : srv.id;
    const label = optionObj ? `${srv.name} (${optionObj.label})` : srv.name;
    const price = optionObj ? optionObj.price : srv.price;
    const existing = clCart.find(i => i.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      clCart.push({ key, serviceId: srv.id, name: label, price, qty: 1 });
    }
    renderClServices();
    renderClCart();
  }

  function decrementClService(serviceId) {
    const idx = clCart.findIndex(i => i.serviceId === serviceId);
    if (idx === -1) return;
    clCart[idx].qty -= 1;
    if (clCart[idx].qty <= 0) clCart.splice(idx, 1);
    renderClServices();
    renderClCart();
  }

  function updateClQty(key, delta) {
    const idx = clCart.findIndex(i => i.key === key);
    if (idx === -1) return;
    clCart[idx].qty += delta;
    if (clCart[idx].qty <= 0) clCart.splice(idx, 1);
    renderClServices();
    renderClCart();
  }

  function renderClHubModal() {
    const body = document.getElementById("clHubModalBody");
    const homeCats = CL_CATEGORIES.filter(c => c.group === "home");
    const tankCats = CL_CATEGORIES.filter(c => c.group === "tank");
    body.innerHTML = `
      <div class="ac-hub-section-label">Home Cleaning</div>
      <div class="ac-hub-grid">
        ${homeCats.map(cat => `
          <button type="button" class="ac-hub-card" data-cl-hub-cat="${cat.id}">
            <div class="ac-hub-thumb">${cat.icon}</div>
            <span>${cat.name}</span>
          </button>
        `).join("")}
      </div>
      <div class="ac-hub-section-label">Water Tank Cleaning</div>
      <div class="ac-hub-grid">
        ${tankCats.map(cat => `
          <button type="button" class="ac-hub-card" data-cl-hub-cat="${cat.id}">
            <div class="ac-hub-thumb">${cat.icon}</div>
            <span>${cat.name}</span>
          </button>
        `).join("")}
      </div>
    `;

    body.querySelectorAll("[data-cl-hub-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosenCat = btn.dataset.clHubCat;
        closeClHubModal();
        openClBookingView(chosenCat);
      });
    });
  }

  function openClHubModal() {
    renderClHubModal();
    document.getElementById("clCategoryHubModal").classList.add("open");
  }

  function closeClHubModal() {
    document.getElementById("clCategoryHubModal").classList.remove("open");
  }

  function renderClCategories() {
    const grid = document.getElementById("clCategoryGrid");
    grid.innerHTML = CL_CATEGORIES.map(cat => `
      <button type="button" class="eb-cat-btn ${cat.id === activeClCatId ? 'active' : ''}" data-cl-cat="${cat.id}">
        <div class="eb-cat-thumb">${cat.icon}</div>
        <span>${cat.name}</span>
      </button>
    `).join("");

    grid.querySelectorAll(".eb-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.clCat;
        activeClCatId = id;
        updateActiveClCategoryUI(id);
        const target = document.getElementById("cl-sec-" + id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function updateActiveClCategoryUI(id) {
    document.querySelectorAll("#clCategoryGrid .eb-cat-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.clCat === id);
    });
  }

  function renderClServices() {
    const container = document.getElementById("clServiceList");
    container.innerHTML = CL_CATEGORIES.map(cat => `
      <div class="eb-cat-section" id="cl-sec-${cat.id}" data-cl-cat-sec="${cat.id}">
        <div class="eb-cat-heading">
          <h2>${cat.name}</h2>
          <span class="eb-cat-count">${cat.services.length} service${cat.services.length > 1 ? 's' : ''}</span>
        </div>
        ${cat.services.map(srv => {
          const qty = getClServiceQty(srv.id);
          const priceText = `${srv.startsAt ? "Starting from " : ""}₹${srv.price.toLocaleString("en-IN")}${srv.priceNote || ""}`;
          const mediaHtml = `<div class="eb-service-imgbox">${cat.icon}</div>`;

          const actionHtml = qty > 0
            ? `<div class="eb-stepper">
                 <button type="button" data-cl-dec="${srv.id}" aria-label="Decrease">−</button>
                 <span>${qty}</span>
                 <button type="button" data-cl-inc="${srv.id}" aria-label="Increase">+</button>
               </div>`
            : `<button type="button" class="eb-add-btn" data-cl-add="${srv.id}">Add</button>`;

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
                  <button type="button" class="eb-link-btn" data-cl-detail="${srv.id}">View details</button>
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

    container.querySelectorAll("[data-cl-add]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findClServiceById(btn.dataset.clAdd);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openClDetailModal(srv);
        } else {
          addToClCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-cl-inc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findClServiceById(btn.dataset.clInc);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openClDetailModal(srv);
        } else {
          addToClCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-cl-dec]").forEach(btn => {
      btn.addEventListener("click", () => decrementClService(btn.dataset.clDec));
    });

    container.querySelectorAll("[data-cl-detail]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findClServiceById(btn.dataset.clDetail);
        if (srv) openClDetailModal(srv);
      });
    });
  }

  function renderClCart() {
    const totalCount = clCart.reduce((s, i) => s + i.qty, 0);
    const totalAmount = clCart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("clTopCartCount").textContent = totalCount;
    document.getElementById("clTopCartTotal").textContent = totalAmount.toLocaleString("en-IN");
    if (window.updateHomeCartUI) window.updateHomeCartUI();

    const wrap = document.getElementById("clCartItems");
    if (clCart.length === 0) {
      wrap.innerHTML = `
        <div class="eb-cart-empty">
          <div style="font-size:32px;margin-bottom:8px;">✨</div>
          No cleaning services added yet.<br>Select services from the menu to book.
        </div>
      `;
      return;
    }

    wrap.innerHTML = `
      ${clCart.map(item => `
        <div class="eb-cart-item">
          <div class="eb-cart-item-name">${item.name}</div>
          <div class="eb-stepper">
            <button type="button" data-cl-cart-dec="${item.key}" aria-label="Decrease">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cl-cart-inc="${item.key}" aria-label="Increase">+</button>
          </div>
          <div class="eb-cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
        </div>
      `).join("")}
      <div class="eb-cart-summary">
        <div class="eb-cart-row"><span>Items total</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
        <div class="eb-cart-row"><span>Equipment & Supplies</span><span style="color:#15803d;">Included</span></div>
        <div class="eb-cart-row total"><span>Total Payable</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
      </div>
      <button type="button" class="eb-checkout-btn" id="clProceedBookBtn">Book Cleaning on WhatsApp</button>
    `;

    wrap.querySelectorAll("[data-cl-cart-dec]").forEach(b => {
      b.addEventListener("click", () => updateClQty(b.dataset.clCartDec, -1));
    });
    wrap.querySelectorAll("[data-cl-cart-inc]").forEach(b => {
      b.addEventListener("click", () => updateClQty(b.dataset.clCartInc, 1));
    });
    document.getElementById("clProceedBookBtn").addEventListener("click", openClCheckoutModal);
  }

  function openClDetailModal(srv) {
    const modal = document.getElementById("ebDetailModal");
    const body = document.getElementById("ebDetailModalBody");
    let selectedOptIndex = 0;

    function draw() {
      const hasOpts = srv.options && srv.options.length;
      const activeOpt = hasOpts ? srv.options[selectedOptIndex] : null;
      const activePrice = activeOpt ? activeOpt.price : srv.price;
      const activeDuration = activeOpt ? activeOpt.duration : srv.duration;

      body.innerHTML = `
        <div style="font-size:12px;font-weight:700;color:#244f91;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;">Home & Tank Cleaning · Nivas Care</div>
        <h3 style="font-size:21px;font-weight:800;margin:0 0 6px;color:#0f172a;">${srv.name}</h3>

        ${hasOpts ? `
          <div style="font-size:13px;font-weight:700;color:#334155;margin-bottom:8px;">Select Option</div>
          <div class="eb-option-list">
            ${srv.options.map((opt, idx) => `
              <div class="eb-option-card ${idx === selectedOptIndex ? 'selected' : ''}" data-cl-opt-idx="${idx}">
                <div>
                  <div class="eb-option-label">${opt.label}</div>
                  <div class="eb-option-dur">${opt.duration}</div>
                </div>
                <div style="font-weight:800;color:#0f172a;">₹${opt.price}</div>
              </div>
            `).join("")}
          </div>
        ` : ``}

        ${srv.includes ? `
          <div style="font-size:14px;font-weight:700;margin:14px 0 6px;color:#0f172a;">What's Included</div>
          <ul class="eb-service-bullets">${srv.includes.map(x => `<li>${x}</li>`).join("")}</ul>
        ` : ``}

        ${srv.excludes ? `
          <div style="font-size:14px;font-weight:700;margin:14px 0 6px;color:#0f172a;">Please Note</div>
          <ul class="eb-service-bullets">${srv.excludes.map(x => `<li>${x}</li>`).join("")}</ul>
        ` : ``}

        <div style="margin-top:20px;">
          <button type="button" class="eb-checkout-btn" id="clModalAddBtn">Add to Cart · ₹${activePrice.toLocaleString("en-IN")}</button>
        </div>
      `;

      body.querySelectorAll("[data-cl-opt-idx]").forEach(card => {
        card.addEventListener("click", () => {
          selectedOptIndex = Number(card.dataset.clOptIdx);
          draw();
        });
      });

      document.getElementById("clModalAddBtn").addEventListener("click", () => {
        addToClCart(srv, activeOpt);
        modal.classList.remove("open");
      });
    }

    draw();
    modal.classList.add("open");
  }

  function openClCheckoutModal() {
    const modal = document.getElementById("ebCheckoutModal");
    const body = document.getElementById("ebCheckoutModalBody");
    const totalAmount = clCart.reduce((s, i) => s + i.price * i.qty, 0);

    body.innerHTML = `
      <h3 style="font-size:20px;font-weight:800;margin:0 0 6px;">Confirm Cleaning Booking</h3>
      <p style="font-size:13.5px;color:#64748b;margin:0 0 16px;">Enter your Jabalpur address and preferred time slot to confirm via WhatsApp.</p>
      <form id="clCheckoutForm">
        <div class="eb-form-group">
          <label>Your Name</label>
          <input type="text" id="clCustName" required placeholder="e.g., Shashank Singh">
        </div>
        <div class="eb-form-group">
          <label>Phone Number</label>
          <input type="tel" id="clCustPhone" required placeholder="e.g., 9876543210">
        </div>
        <div class="eb-form-group">
          <label>Jabalpur Address</label>
          <textarea id="clCustAddr" rows="2" required placeholder="House/Flat No., Colony, Landmark (e.g., Sharda Colony, New Kanchanpur)"></textarea>
        </div>
        <div class="eb-form-group">
          <label>Preferred Date & Time Slot</label>
          <select id="clCustSlot">
            <option>Today · Morning (9 AM – 12 PM)</option>
            <option>Today · Afternoon (12 PM – 4 PM)</option>
            <option>Today · Evening (4 PM – 7 PM)</option>
            <option>Tomorrow · Morning (9 AM – 12 PM)</option>
            <option>Tomorrow · Afternoon (12 PM – 4 PM)</option>
          </select>
        </div>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px;">
          <strong>Summary (Total: ₹${totalAmount.toLocaleString("en-IN")})</strong>
          ${clCart.map(i => `<div>• ${i.name} × ${i.qty} — ₹${(i.price * i.qty).toLocaleString("en-IN")}</div>`).join("")}
        </div>
        <button type="submit" class="eb-checkout-btn">Confirm & Open WhatsApp ↗</button>
      </form>
    `;

    document.getElementById("clCheckoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clCustName").value.trim();
      const phone = document.getElementById("clCustPhone").value.trim();
      const addr = document.getElementById("clCustAddr").value.trim();
      const slot = document.getElementById("clCustSlot").value;

      const itemsList = clCart.map(i => `- ${i.name} x ${i.qty} (₹${i.price * i.qty})`).join("\n");
      const msg = [
        "Hi Nivas Care, I want to book Home Deep Cleaning in Jabalpur:",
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
          <p style="font-size:13.5px;color:#475569;margin:0 0 16px;">If WhatsApp didn't open automatically, click below to send your cleaning booking.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="eb-checkout-btn" style="display:block;text-decoration:none;text-align:center;margin-bottom:10px;">Open WhatsApp Again ↗</a>
          <button type="button" class="eb-back-btn" id="clDoneClearBtn" style="width:100%;">Close & Clear Cart</button>
        </div>
      `;
      document.getElementById("clDoneClearBtn").addEventListener("click", () => {
        clCart = [];
        renderClServices();
        renderClCart();
        modal.classList.remove("open");
      });
    });

    modal.classList.add("open");
  }

  function openClBookingView(selectedCatId) {
    if (!document.body.className.includes("booking-mode")) {
      window.__nivasSavedScrollY = window.scrollY || window.pageYOffset || 0;
      if (window.history && window.history.pushState) {
        try { window.history.pushState({ nivasView: true }, "", "#services-view"); } catch (e) {}
      }
    }
    document.body.classList.remove("booking-mode", "ac-booking-mode", "pl-booking-mode", "gr-booking-mode", "cw-booking-mode");
    ["electrician-booking-view", "ac-booking-view", "plumbing-booking-view", "grooming-booking-view", "carwash-booking-view"].forEach(vid => {
      const el = document.getElementById(vid);
      if (el) { el.classList.remove("active"); el.setAttribute("aria-hidden", "true"); }
    });

    document.body.classList.add("cl-booking-mode");
    const view = document.getElementById("cleaning-booking-view");
    view.classList.add("active");
    view.setAttribute("aria-hidden", "false");

    if (selectedCatId) {
      activeClCatId = selectedCatId;
      updateActiveClCategoryUI(activeClCatId);
      const target = document.getElementById("cl-sec-" + selectedCatId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "instant", block: "start" }), 10);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function closeClBookingView() {
    document.body.classList.remove("cl-booking-mode");
    const view = document.getElementById("cleaning-booking-view");
    view.classList.remove("active");
    view.setAttribute("aria-hidden", "true");
    const savedY = window.__nivasSavedScrollY || 0;
    window.__nivasSavedScrollY = null;
    window.scrollTo({ top: savedY, behavior: "instant" });
  }

  document.getElementById("openCleaningBookingBtn").addEventListener("click", openClHubModal);
  document.getElementById("clCloseHubModal").addEventListener("click", closeClHubModal);
  document.getElementById("clCategoryHubModal").addEventListener("click", (e) => {
    if (e.target.id === "clCategoryHubModal") closeClHubModal();
  });
  document.getElementById("clOpenHubFromViewBtn").addEventListener("click", openClHubModal);
  document.getElementById("clTopCartBtn").addEventListener("click", () => {
    if (window.openHomeGlobalCartModal) window.openHomeGlobalCartModal();
  });

  window.NIVAS_CATALOGS = window.NIVAS_CATALOGS || {};
  window.NIVAS_CATALOGS.cl = CL_CATEGORIES;
  window.NIVAS_NAV = window.NIVAS_NAV || {};
  window.NIVAS_NAV.cl = { openView: openClBookingView, openHub: openClHubModal };
  window.NIVAS_CART_SOURCES = window.NIVAS_CART_SOURCES || [];
  window.NIVAS_CART_SOURCES.push({
    id: "cl",
    label: "Home & Tank Cleaning",
    getItems: () => clCart.map(i => ({ key: i.key, name: i.name, price: i.price, qty: i.qty })),
    inc: (k) => updateClQty(k, 1),
    dec: (k) => updateClQty(k, -1),
    clear: () => { clCart.length = 0; renderClServices(); renderClCart(); }
  });
  renderClCategories();
  renderClServices();
  renderClCart();
})();

// Grooming & Parlour Service Catalog & Interactive Booking Engine (Women's & Men's)
(function() {
  const GR_ICONS = {
    wSalon: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="18" r="8" fill="#fce7f3" stroke="#334155" stroke-width="2"/><path d="M13 38c0-6 5-10 11-10s11 4 11 10" fill="#fbcfe8" stroke="#334155" stroke-width="2" stroke-linecap="round"/><path d="M29 12l4-4M31 15l5-1" stroke="#db2777" stroke-width="2" stroke-linecap="round"/></svg>`,
    wHair: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="17" cy="33" r="5" fill="#fce7f3" stroke="#334155" stroke-width="2"/><circle cx="31" cy="33" r="5" fill="#fce7f3" stroke="#334155" stroke-width="2"/><path d="M20 29 31 10M28 29 17 10" stroke="#334155" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    wSpa: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M24 10c4 5 4 11 0 15-4-4-4-10 0-15z" fill="#fbcfe8" stroke="#334155" stroke-width="1.8"/><path d="M13 21c5 1 9 5 11 10-5-1-9-5-11-10zM35 21c-5 1-9 5-11 10 5-1 9-5 11-10z" fill="#fce7f3" stroke="#334155" stroke-width="1.8"/><path d="M12 36h24" stroke="#db2777" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    wAyurveda: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M14 26h20c0 7-4.5 11-10 11s-10-4-10-11z" fill="#dcfce7" stroke="#334155" stroke-width="2"/><path d="M24 11v8M19 14c2 2 5 2 5 5M29 14c-2 2-5 2-5 5" stroke="#15803d" stroke-width="2" stroke-linecap="round"/></svg>`,
    mSalon: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect x="17" y="10" width="14" height="22" rx="4" fill="#dbeafe" stroke="#334155" stroke-width="2"/><path d="M19 10V7M24 10V6M29 10V7M21 32v6h6v-6" stroke="#244f91" stroke-width="2" stroke-linecap="round"/></svg>`,
    mMassage: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="14" r="5" fill="#e0f2fe" stroke="#334155" stroke-width="2"/><path d="M11 32c3-5 8-8 13-8s10 3 13 8" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/><path d="M15 37h18" stroke="#244f91" stroke-width="2.4" stroke-linecap="round"/></svg>`
  };

  const GR_CATEGORIES = [
    {
      id: "m-salon",
      group: "men",
      name: "Men's Grooming",
      icon: GR_ICONS.mSalon,
      services: [
        {
          id: "gr-m-haircut-beard",
          name: "Haircut & Beard Styling",
          price: 199,
          startsAt: true,
          duration: "45 mins",
          badge: "POPULAR",
          bullets: [
            "Customized haircut & beard shaping at your doorstep",
            "Sanitized tools, disposable cape & clean-up after service"
          ],
          includes: [
            "Consultation, haircut & beard trim/styling",
            "Sanitized clippers & scissors",
            "Post-grooming clean-up"
          ],
          excludes: ["Hair color or chemical straightening"]
        },
        {
          id: "gr-m-shave-massage",
          name: "Shaving & Head Massage",
          price: 149,
          startsAt: true,
          duration: "35 mins",
          bullets: [
            "Smooth clean shave with soothing aftershave & relaxing head massage",
            "Fresh single-use blades & hygienic setup"
          ],
          includes: [
            "Clean shave with pre-shave & aftershave care",
            "Relaxing oil or dry head massage",
            "Single-use blade & fresh towel"
          ],
          excludes: ["Full body massage"]
        },
        {
          id: "gr-m-facial-spa",
          name: "Face Cleanup, Facial, Hair Spa & Color",
          price: 399,
          startsAt: true,
          duration: "60 mins",
          bullets: [
            "De-tan face cleanup, brightening facial, hair spa & hair color options",
            "Skin-type friendly products for fresh, nourished results"
          ],
          includes: [
            "Cleansing, scrub, massage & face pack / hair spa or color",
            "Single-use sponges & hygienic application"
          ],
          excludes: ["Bleach sensitivity patch if allergic"]
        }
      ]
    },
    {
      id: "w-salon",
      group: "women",
      name: "Ladies Home Parlour",
      icon: GR_ICONS.wSalon,
      services: [
        {
          id: "gr-w-threading",
          name: "Threading & Upper Lips",
          price: 99,
          startsAt: true,
          priceNote: " (Min. doorstep booking ₹349)",
          duration: "15 mins",
          badge: "Min. doorstep booking ₹349",
          bullets: [
            "Gentle eyebrow shaping & upper lip threading with fresh cotton thread",
            "Minimum doorstep booking value ₹349 (combine with other services)"
          ],
          includes: [
            "Eyebrows & upper lip threading",
            "Soothing aloe/rose gel finish"
          ],
          excludes: ["Tinting or brow lamination"]
        },
        {
          id: "gr-w-waxing",
          name: "Waxing (Arms, Legs, Underarms, Rica)",
          price: 299,
          startsAt: true,
          duration: "45 mins",
          badge: "POPULAR",
          bullets: [
            "Hygienic honey, chocolate & Rica waxing for arms, legs & underarms",
            "Single-use spatulas, strips & soothing post-wax gel"
          ],
          includes: [
            "Full arms, legs, or underarms waxing as selected",
            "Disposable bedsheet & single-use strips",
            "Post-wax cooling lotion"
          ],
          excludes: ["Bikini wax unless booked separately"]
        },
        {
          id: "gr-w-facial-detan",
          name: "Facial, Cleanup, Bleach & De-Tan",
          price: 449,
          startsAt: true,
          duration: "60 mins",
          bullets: [
            "Glowing facials, deep pore cleanup, bleach & de-tan packs at home",
            "Tailored to dry, oily, or sensitive skin"
          ],
          includes: [
            "Cleansing, exfoliation, steam/extraction & relaxing face massage",
            "De-tan / glow mask finish"
          ],
          excludes: ["Dermatological chemical peels"]
        },
        {
          id: "gr-w-mani-pedi-hair",
          name: "Manicure, Pedicure, Hair Spa & Haircut",
          price: 499,
          startsAt: true,
          duration: "60 mins",
          bullets: [
            "Relaxing manicure, pedicure, nourishing hair spa & haircut at home",
            "Sanitized nail & hair tools for complete comfort"
          ],
          includes: [
            "Cuticle care, scrub, massage & polish / hair spa or haircut",
            "Clean, sanitized equipment"
          ],
          excludes: ["Gel extensions or permanent keratin"]
        }
      ]
    },
    {
      id: "makeup-mehndi",
      group: "women",
      name: "Makeup & Mehndi",
      icon: GR_ICONS.wHair,
      services: [
        {
          id: "gr-bridal-mehndi",
          name: "Bridal & Festive Mehndi",
          price: 699,
          startsAt: true,
          duration: "90 mins",
          bullets: [
            "Intricate bridal, engagement & festive mehndi designs at your home",
            "Natural organic henna cones for rich dark stain"
          ],
          includes: [
            "Custom festive or bridal mehndi application",
            "Fresh natural henna cones"
          ],
          excludes: ["Travel outside city limits"]
        },
        {
          id: "gr-saree-hair",
          name: "Saree Draping & Hairstyling",
          price: 699,
          startsAt: true,
          duration: "45 mins",
          bullets: [
            "Crisp pleating & secure saree draping with party/festive hairstyling",
            "Ideal for weddings, receptions & family functions"
          ],
          includes: [
            "Professional saree draping & pinning",
            "Blow-dry, curls, bun, or braided hairstyling"
          ],
          excludes: ["Real flowers or hair extensions"]
        },
        {
          id: "gr-party-makeup",
          name: "Party Makeup",
          price: 1999,
          startsAt: true,
          duration: "90 mins",
          badge: "POPULAR",
          bullets: [
            "Long-lasting HD party makeup, eye look & hairstyling at your doorstep",
            "Premium skin prep & smudge-proof finish"
          ],
          includes: [
            "Skin prep, HD base & eye makeup",
            "Basic hairstyling & false lashes"
          ],
          excludes: ["Bridal lehenga pinning"]
        },
        {
          id: "gr-bridal-makeup",
          name: "Bridal & Engagement Makeup",
          price: 5999,
          startsAt: true,
          duration: "150 mins",
          bullets: [
            "Complete bridal & engagement HD/Airbrush-style makeup, hair & draping",
            "Tailored look for photography & all-day wear"
          ],
          includes: [
            "Complete bridal/engagement makeup & hairstyling",
            "Dupatta/saree setting & lashes"
          ],
          excludes: ["Pre-bridal facials unless booked separately"]
        }
      ]
    }
  ];

  let grCart = [];
  let activeGrCatId = GR_CATEGORIES[0].id;

  function findGrServiceById(id) {
    for (const c of GR_CATEGORIES) {
      const s = c.services.find(x => x.id === id);
      if (s) return s;
    }
    return null;
  }

  function getGrServiceQty(serviceId) {
    return grCart.filter(i => i.serviceId === serviceId).reduce((s, i) => s + i.qty, 0);
  }

  function addToGrCart(srv, optionObj) {
    const key = optionObj ? `${srv.id}::${optionObj.label}` : srv.id;
    const label = optionObj ? `${srv.name} (${optionObj.label})` : srv.name;
    const price = optionObj ? optionObj.price : srv.price;
    const existing = grCart.find(i => i.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      grCart.push({ key, serviceId: srv.id, name: label, price, qty: 1 });
    }
    renderGrServices();
    renderGrCart();
  }

  function decrementGrService(serviceId) {
    const idx = grCart.findIndex(i => i.serviceId === serviceId);
    if (idx === -1) return;
    grCart[idx].qty -= 1;
    if (grCart[idx].qty <= 0) grCart.splice(idx, 1);
    renderGrServices();
    renderGrCart();
  }

  function updateGrQty(key, delta) {
    const idx = grCart.findIndex(i => i.key === key);
    if (idx === -1) return;
    grCart[idx].qty += delta;
    if (grCart[idx].qty <= 0) grCart.splice(idx, 1);
    renderGrServices();
    renderGrCart();
  }

  function renderGrHubModal() {
    const body = document.getElementById("grHubModalBody");
    const womenCats = GR_CATEGORIES.filter(c => c.group === "women");
    const menCats = GR_CATEGORIES.filter(c => c.group === "men");
    body.innerHTML = `
      <div class="ac-hub-section-label">Ladies Home Parlour & Makeup</div>
      <div class="ac-hub-grid">
        ${womenCats.map(cat => `
          <button type="button" class="ac-hub-card" data-gr-hub-cat="${cat.id}">
            <div class="ac-hub-thumb">${cat.icon}</div>
            <span>${cat.name}</span>
          </button>
        `).join("")}
      </div>
      <div class="ac-hub-section-label">Men's Grooming</div>
      <div class="ac-hub-grid">
        ${menCats.map(cat => `
          <button type="button" class="ac-hub-card" data-gr-hub-cat="${cat.id}">
            <div class="ac-hub-thumb">${cat.icon}</div>
            <span>${cat.name}</span>
          </button>
        `).join("")}
      </div>
    `;

    body.querySelectorAll("[data-gr-hub-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosenCat = btn.dataset.grHubCat;
        closeGrHubModal();
        openGrBookingView(chosenCat);
      });
    });
  }

  function openGrHubModal() {
    renderGrHubModal();
    document.getElementById("grCategoryHubModal").classList.add("open");
  }

  function closeGrHubModal() {
    document.getElementById("grCategoryHubModal").classList.remove("open");
  }

  function renderGrCategories() {
    const grid = document.getElementById("grCategoryGrid");
    grid.innerHTML = GR_CATEGORIES.map(cat => `
      <button type="button" class="eb-cat-btn ${cat.id === activeGrCatId ? 'active' : ''}" data-gr-cat="${cat.id}">
        <div class="eb-cat-thumb">${cat.icon}</div>
        <span>${cat.name}</span>
      </button>
    `).join("");

    grid.querySelectorAll(".eb-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.grCat;
        activeGrCatId = id;
        updateActiveGrCategoryUI(id);
        const target = document.getElementById("gr-sec-" + id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function updateActiveGrCategoryUI(id) {
    document.querySelectorAll("#grCategoryGrid .eb-cat-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.grCat === id);
    });
  }

  function renderGrServices() {
    const container = document.getElementById("grServiceList");
    container.innerHTML = GR_CATEGORIES.map(cat => `
      <div class="eb-cat-section" id="gr-sec-${cat.id}" data-gr-cat-sec="${cat.id}">
        <div class="eb-cat-heading">
          <h2>${cat.name}</h2>
          <span class="eb-cat-count">${cat.services.length} service${cat.services.length > 1 ? 's' : ''}</span>
        </div>
        ${cat.services.map(srv => {
          const qty = getGrServiceQty(srv.id);
          const priceText = `${srv.startsAt ? "Starting from " : ""}₹${srv.price.toLocaleString("en-IN")}${srv.priceNote || ""}`;
          const mediaHtml = `<div class="eb-service-imgbox">${cat.icon}</div>`;

          const actionHtml = qty > 0
            ? `<div class="eb-stepper">
                 <button type="button" data-gr-dec="${srv.id}" aria-label="Decrease">−</button>
                 <span>${qty}</span>
                 <button type="button" data-gr-inc="${srv.id}" aria-label="Increase">+</button>
               </div>`
            : `<button type="button" class="eb-add-btn" data-gr-add="${srv.id}">Add</button>`;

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
                  <button type="button" class="eb-link-btn" data-gr-detail="${srv.id}">View details</button>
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

    container.querySelectorAll("[data-gr-add]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findGrServiceById(btn.dataset.grAdd);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openGrDetailModal(srv);
        } else {
          addToGrCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-gr-inc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findGrServiceById(btn.dataset.grInc);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openGrDetailModal(srv);
        } else {
          addToGrCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-gr-dec]").forEach(btn => {
      btn.addEventListener("click", () => decrementGrService(btn.dataset.grDec));
    });

    container.querySelectorAll("[data-gr-detail]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findGrServiceById(btn.dataset.grDetail);
        if (srv) openGrDetailModal(srv);
      });
    });
  }

  function renderGrCart() {
    const totalCount = grCart.reduce((s, i) => s + i.qty, 0);
    const totalAmount = grCart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("grTopCartCount").textContent = totalCount;
    document.getElementById("grTopCartTotal").textContent = totalAmount.toLocaleString("en-IN");
    if (window.updateHomeCartUI) window.updateHomeCartUI();

    const wrap = document.getElementById("grCartItems");
    if (grCart.length === 0) {
      wrap.innerHTML = `
        <div class="eb-cart-empty">
          <div style="font-size:32px;margin-bottom:8px;">💇‍♀️</div>
          No grooming services added yet.<br>Select services from the menu to book.
        </div>
      `;
      return;
    }

    wrap.innerHTML = `
      ${grCart.map(item => `
        <div class="eb-cart-item">
          <div class="eb-cart-item-name">${item.name}</div>
          <div class="eb-stepper">
            <button type="button" data-gr-cart-dec="${item.key}" aria-label="Decrease">−</button>
            <span>${item.qty}</span>
            <button type="button" data-gr-cart-inc="${item.key}" aria-label="Increase">+</button>
          </div>
          <div class="eb-cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
        </div>
      `).join("")}
      <div class="eb-cart-summary">
        <div class="eb-cart-row"><span>Items total</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
        <div class="eb-cart-row"><span>Single-use hygiene kit</span><span style="color:#15803d;">Free</span></div>
        <div class="eb-cart-row total"><span>Total Payable</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
      </div>
      <button type="button" class="eb-checkout-btn" id="grProceedBookBtn">Book Grooming on WhatsApp</button>
    `;

    wrap.querySelectorAll("[data-gr-cart-dec]").forEach(b => {
      b.addEventListener("click", () => updateGrQty(b.dataset.grCartDec, -1));
    });
    wrap.querySelectorAll("[data-gr-cart-inc]").forEach(b => {
      b.addEventListener("click", () => updateGrQty(b.dataset.grCartInc, 1));
    });
    document.getElementById("grProceedBookBtn").addEventListener("click", openGrCheckoutModal);
  }

  function openGrDetailModal(srv) {
    const modal = document.getElementById("ebDetailModal");
    const body = document.getElementById("ebDetailModalBody");
    let selectedOptIndex = 0;

    function draw() {
      const hasOpts = srv.options && srv.options.length;
      const activeOpt = hasOpts ? srv.options[selectedOptIndex] : null;
      const activePrice = activeOpt ? activeOpt.price : srv.price;
      const activeDuration = activeOpt ? activeOpt.duration : srv.duration;

      body.innerHTML = `
        <div style="font-size:12px;font-weight:700;color:#244f91;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;">Grooming & Parlour · Nivas Care</div>
        <h3 style="font-size:21px;font-weight:800;margin:0 0 6px;color:#0f172a;">${srv.name}</h3>

        ${hasOpts ? `
          <div style="font-size:13px;font-weight:700;color:#334155;margin-bottom:8px;">Select Option</div>
          <div class="eb-option-list">
            ${srv.options.map((opt, idx) => `
              <div class="eb-option-card ${idx === selectedOptIndex ? 'selected' : ''}" data-gr-opt-idx="${idx}">
                <div>
                  <div class="eb-option-label">${opt.label}</div>
                  <div class="eb-option-dur">${opt.duration}</div>
                </div>
                <div style="font-weight:800;color:#0f172a;">₹${opt.price}</div>
              </div>
            `).join("")}
          </div>
        ` : ``}

        ${srv.includes ? `
          <div style="font-size:14px;font-weight:700;margin:14px 0 6px;color:#0f172a;">What's Included</div>
          <ul class="eb-service-bullets">${srv.includes.map(x => `<li>${x}</li>`).join("")}</ul>
        ` : ``}

        ${srv.excludes ? `
          <div style="font-size:14px;font-weight:700;margin:14px 0 6px;color:#0f172a;">Please Note</div>
          <ul class="eb-service-bullets">${srv.excludes.map(x => `<li>${x}</li>`).join("")}</ul>
        ` : ``}

        <div style="margin-top:20px;">
          <button type="button" class="eb-checkout-btn" id="grModalAddBtn">Add to Cart · ₹${activePrice.toLocaleString("en-IN")}</button>
        </div>
      `;

      body.querySelectorAll("[data-gr-opt-idx]").forEach(card => {
        card.addEventListener("click", () => {
          selectedOptIndex = Number(card.dataset.grOptIdx);
          draw();
        });
      });

      document.getElementById("grModalAddBtn").addEventListener("click", () => {
        addToGrCart(srv, activeOpt);
        modal.classList.remove("open");
      });
    }

    draw();
    modal.classList.add("open");
  }

  function openGrCheckoutModal() {
    const modal = document.getElementById("ebCheckoutModal");
    const body = document.getElementById("ebCheckoutModalBody");
    const totalAmount = grCart.reduce((s, i) => s + i.price * i.qty, 0);

    body.innerHTML = `
      <h3 style="font-size:20px;font-weight:800;margin:0 0 6px;">Confirm Grooming Booking</h3>
      <p style="font-size:13.5px;color:#64748b;margin:0 0 16px;">Enter your Jabalpur address and preferred time slot to confirm via WhatsApp.</p>
      <form id="grCheckoutForm">
        <div class="eb-form-group">
          <label>Your Name</label>
          <input type="text" id="grCustName" required placeholder="e.g., Priya Verma">
        </div>
        <div class="eb-form-group">
          <label>Phone Number</label>
          <input type="tel" id="grCustPhone" required placeholder="e.g., 9876543210">
        </div>
        <div class="eb-form-group">
          <label>Jabalpur Address</label>
          <textarea id="grCustAddr" rows="2" required placeholder="House/Flat No., Colony, Landmark (e.g., Sharda Colony, New Kanchanpur)"></textarea>
        </div>
        <div class="eb-form-group">
          <label>Preferred Date & Time Slot</label>
          <select id="grCustSlot">
            <option>Today · Morning (9 AM – 12 PM)</option>
            <option>Today · Afternoon (12 PM – 4 PM)</option>
            <option>Today · Evening (4 PM – 7 PM)</option>
            <option>Tomorrow · Morning (9 AM – 12 PM)</option>
            <option>Tomorrow · Afternoon (12 PM – 4 PM)</option>
          </select>
        </div>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px;">
          <strong>Summary (Total: ₹${totalAmount.toLocaleString("en-IN")})</strong>
          ${grCart.map(i => `<div>• ${i.name} × ${i.qty} — ₹${(i.price * i.qty).toLocaleString("en-IN")}</div>`).join("")}
        </div>
        <button type="submit" class="eb-checkout-btn">Confirm & Open WhatsApp ↗</button>
      </form>
    `;

    document.getElementById("grCheckoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("grCustName").value.trim();
      const phone = document.getElementById("grCustPhone").value.trim();
      const addr = document.getElementById("grCustAddr").value.trim();
      const slot = document.getElementById("grCustSlot").value;

      const itemsList = grCart.map(i => `- ${i.name} x ${i.qty} (₹${i.price * i.qty})`).join("\n");
      const msg = [
        "Hi Nivas Care, I want to book Grooming & Parlour service in Jabalpur:",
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
          <p style="font-size:13.5px;color:#475569;margin:0 0 16px;">If WhatsApp didn't open automatically, click below to send your grooming booking.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="eb-checkout-btn" style="display:block;text-decoration:none;text-align:center;margin-bottom:10px;">Open WhatsApp Again ↗</a>
          <button type="button" class="eb-back-btn" id="grDoneClearBtn" style="width:100%;">Close & Clear Cart</button>
        </div>
      `;
      document.getElementById("grDoneClearBtn").addEventListener("click", () => {
        grCart = [];
        renderGrServices();
        renderGrCart();
        modal.classList.remove("open");
      });
    });

    modal.classList.add("open");
  }

  function openGrBookingView(selectedCatId) {
    if (!document.body.className.includes("booking-mode")) {
      window.__nivasSavedScrollY = window.scrollY || window.pageYOffset || 0;
      if (window.history && window.history.pushState) {
        try { window.history.pushState({ nivasView: true }, "", "#services-view"); } catch (e) {}
      }
    }
    document.body.classList.remove("booking-mode", "ac-booking-mode", "pl-booking-mode", "cl-booking-mode", "cw-booking-mode");
    ["electrician-booking-view", "ac-booking-view", "plumbing-booking-view", "cleaning-booking-view", "carwash-booking-view"].forEach(vid => {
      const el = document.getElementById(vid);
      if (el) { el.classList.remove("active"); el.setAttribute("aria-hidden", "true"); }
    });

    document.body.classList.add("gr-booking-mode");
    const view = document.getElementById("grooming-booking-view");
    view.classList.add("active");
    view.setAttribute("aria-hidden", "false");

    if (selectedCatId) {
      activeGrCatId = selectedCatId;
      updateActiveGrCategoryUI(activeGrCatId);
      const target = document.getElementById("gr-sec-" + selectedCatId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "instant", block: "start" }), 10);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function closeGrBookingView() {
    document.body.classList.remove("gr-booking-mode");
    const view = document.getElementById("grooming-booking-view");
    view.classList.remove("active");
    view.setAttribute("aria-hidden", "true");
    const savedY = window.__nivasSavedScrollY || 0;
    window.__nivasSavedScrollY = null;
    window.scrollTo({ top: savedY, behavior: "instant" });
  }

  document.getElementById("openGroomingBookingBtn").addEventListener("click", openGrHubModal);
  document.getElementById("grCloseHubModal").addEventListener("click", closeGrHubModal);
  document.getElementById("grCategoryHubModal").addEventListener("click", (e) => {
    if (e.target.id === "grCategoryHubModal") closeGrHubModal();
  });
  document.getElementById("grOpenHubFromViewBtn").addEventListener("click", openGrHubModal);
  document.getElementById("grTopCartBtn").addEventListener("click", () => {
    if (window.openHomeGlobalCartModal) window.openHomeGlobalCartModal();
  });

  window.NIVAS_CATALOGS = window.NIVAS_CATALOGS || {};
  window.NIVAS_CATALOGS.gr = GR_CATEGORIES;
  window.NIVAS_NAV = window.NIVAS_NAV || {};
  window.NIVAS_NAV.gr = { openView: openGrBookingView, openHub: openGrHubModal };
  window.NIVAS_CART_SOURCES = window.NIVAS_CART_SOURCES || [];
  window.NIVAS_CART_SOURCES.push({
    id: "gr",
    label: "Grooming & Parlour",
    getItems: () => grCart.map(i => ({ key: i.key, name: i.name, price: i.price, qty: i.qty })),
    inc: (k) => updateGrQty(k, 1),
    dec: (k) => updateGrQty(k, -1),
    clear: () => { grCart.length = 0; renderGrServices(); renderGrCart(); }
  });
  renderGrCategories();
  renderGrServices();
  renderGrCart();
})();


// Bike & Car Wash Service Catalog & Interactive Booking Engine
(function() {
  const CW_ICONS = {
    bike: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><circle cx="13" cy="32" r="6" fill="#e0f2fe" stroke="#334155" stroke-width="2.2"/><circle cx="35" cy="32" r="6" fill="#e0f2fe" stroke="#334155" stroke-width="2.2"/><path d="M13 32h9l6-12h5l2 12M22 32l-4-10h-5M28 20l-2-4h-4" stroke="#244f91" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    car: `<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M9 26l3-9a3 3 0 0 1 2.8-2h18.4A3 3 0 0 1 36 17l3 9v8h-4v-3H13v3H9v-8z" fill="#dbeafe" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><circle cx="15" cy="28" r="2.2" fill="#244f91"/><circle cx="33" cy="28" r="2.2" fill="#244f91"/><path d="M13 21h22" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/></svg>`
  };

  const CW_CATEGORIES = [
    {
      id: "bike",
      name: "Bike Wash",
      icon: CW_ICONS.bike,
      services: [
        {
          id: "cw-bike-foam",
          name: "Bike Foam Wash & Polishing",
          price: 199,
          startsAt: true,
          duration: "35 mins",
          badge: "POPULAR",
          bullets: [
            "Thick foam wash, mud & grease removal, and gloss wax polishing",
            "Microfiber drying & tyre/dashboard dressing at your doorstep"
          ],
          includes: [
            "pH-neutral snow foam wash & high-pressure rinse",
            "Chain/alloy degreasing & microfiber dry",
            "Body wax polish & tyre shine"
          ],
          excludes: ["Engine dismantling or mechanical repair"]
        }
      ]
    },
    {
      id: "car",
      name: "Car Wash & Detailing",
      icon: CW_ICONS.car,
      services: [
        {
          id: "cw-car-exterior",
          name: "Car Exterior Foam Wash & Tyre Polish",
          price: 399,
          startsAt: true,
          duration: "45 mins",
          bullets: [
            "Snow foam exterior wash, alloy/wheel cleaning & tyre shine polish",
            "Scratch-free microfiber wash & streak-free glass wipe"
          ],
          includes: [
            "Snow foam pre-wash & gentle body scrub",
            "Wheel arches, alloys & tyre dressing",
            "Exterior glass & mirror cleaning"
          ],
          excludes: ["Interior vacuuming or rubbing/polishing"]
        },
        {
          id: "cw-car-interior",
          name: "Car Interior Vacuuming & Dashboard Cleaning",
          price: 399,
          startsAt: true,
          duration: "45 mins",
          bullets: [
            "Deep vacuuming of seats, mats & boot plus dashboard & door-pad dressing",
            "Removes dust, crumbs & restores clean cabin freshness"
          ],
          includes: [
            "Complete cabin, seat & boot vacuuming",
            "Floor mat wash/wipe & dashboard UV dressing",
            "AC vent dusting & interior glass clean"
          ],
          excludes: ["Exterior body foam wash"]
        },
        {
          id: "cw-car-detailing",
          name: "Full Car Detailing & Rubbing/Polishing",
          price: 1299,
          startsAt: true,
          duration: "2 hrs",
          badge: "BEST VALUE",
          bullets: [
            "Exterior foam wash, swirl-mark rubbing/compounding & mirror-gloss wax polish",
            "Includes interior vacuuming, dashboard polish & tyre dressing"
          ],
          includes: [
            "Full exterior foam wash & clay/rubbing compound",
            "Machine/hand gloss wax polishing",
            "Interior vacuuming, dashboard & tyre shine"
          ],
          excludes: ["Deep denting, repainting, or ceramic coating"]
        }
      ]
    }
  ];

  let cwCart = [];
  let activeCwCatId = CW_CATEGORIES[0].id;

  function findCwServiceById(id) {
    for (const c of CW_CATEGORIES) {
      const s = c.services.find(x => x.id === id);
      if (s) return s;
    }
    return null;
  }

  function getCwServiceQty(serviceId) {
    return cwCart.filter(i => i.serviceId === serviceId).reduce((s, i) => s + i.qty, 0);
  }

  function addToCwCart(srv, optionObj) {
    const key = optionObj ? `${srv.id}::${optionObj.label}` : srv.id;
    const label = optionObj ? `${srv.name} (${optionObj.label})` : srv.name;
    const price = optionObj ? optionObj.price : srv.price;
    const existing = cwCart.find(i => i.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cwCart.push({ key, serviceId: srv.id, name: label, price, qty: 1 });
    }
    renderCwServices();
    renderCwCart();
  }

  function decrementCwService(serviceId) {
    const idx = cwCart.findIndex(i => i.serviceId === serviceId);
    if (idx === -1) return;
    cwCart[idx].qty -= 1;
    if (cwCart[idx].qty <= 0) cwCart.splice(idx, 1);
    renderCwServices();
    renderCwCart();
  }

  function updateCwQty(key, delta) {
    const idx = cwCart.findIndex(i => i.key === key);
    if (idx === -1) return;
    cwCart[idx].qty += delta;
    if (cwCart[idx].qty <= 0) cwCart.splice(idx, 1);
    renderCwServices();
    renderCwCart();
  }

  function renderCwHubModal() {
    const body = document.getElementById("cwHubModalBody");
    body.innerHTML = `
      <div class="ac-hub-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));max-width:340px;">
        ${CW_CATEGORIES.map(cat => `
          <button type="button" class="ac-hub-card" data-cw-hub-cat="${cat.id}">
            <div class="ac-hub-thumb">${cat.icon}</div>
            <span>${cat.name}</span>
          </button>
        `).join("")}
      </div>
    `;

    body.querySelectorAll("[data-cw-hub-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosenCat = btn.dataset.cwHubCat;
        closeCwHubModal();
        openCwBookingView(chosenCat);
      });
    });
  }

  function openCwHubModal() {
    renderCwHubModal();
    document.getElementById("cwCategoryHubModal").classList.add("open");
  }

  function closeCwHubModal() {
    document.getElementById("cwCategoryHubModal").classList.remove("open");
  }

  function renderCwCategories() {
    const grid = document.getElementById("cwCategoryGrid");
    grid.innerHTML = CW_CATEGORIES.map(cat => `
      <button type="button" class="eb-cat-btn ${cat.id === activeCwCatId ? 'active' : ''}" data-cw-cat="${cat.id}">
        <div class="eb-cat-thumb">${cat.icon}</div>
        <span>${cat.name}</span>
      </button>
    `).join("");

    grid.querySelectorAll(".eb-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.cwCat;
        activeCwCatId = id;
        updateActiveCwCategoryUI(id);
        const target = document.getElementById("cw-sec-" + id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function updateActiveCwCategoryUI(id) {
    document.querySelectorAll("#cwCategoryGrid .eb-cat-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.cwCat === id);
    });
  }

  function renderCwServices() {
    const container = document.getElementById("cwServiceList");
    container.innerHTML = CW_CATEGORIES.map(cat => `
      <div class="eb-cat-section" id="cw-sec-${cat.id}" data-cw-cat-sec="${cat.id}">
        <div class="eb-cat-heading">
          <h2>${cat.name}</h2>
          <span class="eb-cat-count">${cat.services.length} service${cat.services.length > 1 ? 's' : ''}</span>
        </div>
        ${cat.services.map(srv => {
          const qty = getCwServiceQty(srv.id);
          const priceText = `${srv.startsAt ? "Starting from " : ""}₹${srv.price.toLocaleString("en-IN")}${srv.priceNote || ""}`;
          const mediaHtml = `<div class="eb-service-imgbox">${cat.icon}</div>`;

          const actionHtml = qty > 0
            ? `<div class="eb-stepper">
                 <button type="button" data-cw-dec="${srv.id}" aria-label="Decrease">−</button>
                 <span>${qty}</span>
                 <button type="button" data-cw-inc="${srv.id}" aria-label="Increase">+</button>
               </div>`
            : `<button type="button" class="eb-add-btn" data-cw-add="${srv.id}">Add</button>`;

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
                  <button type="button" class="eb-link-btn" data-cw-detail="${srv.id}">View details</button>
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

    container.querySelectorAll("[data-cw-add]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findCwServiceById(btn.dataset.cwAdd);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openCwDetailModal(srv);
        } else {
          addToCwCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-cw-inc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findCwServiceById(btn.dataset.cwInc);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openCwDetailModal(srv);
        } else {
          addToCwCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-cw-dec]").forEach(btn => {
      btn.addEventListener("click", () => decrementCwService(btn.dataset.cwDec));
    });

    container.querySelectorAll("[data-cw-detail]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findCwServiceById(btn.dataset.cwDetail);
        if (srv) openCwDetailModal(srv);
      });
    });
  }

  function renderCwCart() {
    const totalCount = cwCart.reduce((s, i) => s + i.qty, 0);
    const totalAmount = cwCart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("cwTopCartCount").textContent = totalCount;
    document.getElementById("cwTopCartTotal").textContent = totalAmount.toLocaleString("en-IN");
    if (window.updateHomeCartUI) window.updateHomeCartUI();

    const wrap = document.getElementById("cwCartItems");
    if (cwCart.length === 0) {
      wrap.innerHTML = `
        <div class="eb-cart-empty">
          <div style="font-size:32px;margin-bottom:8px;">🚗</div>
          No wash services added yet.<br>Select bike or car services to book.
        </div>
      `;
      return;
    }

    wrap.innerHTML = `
      ${cwCart.map(item => `
        <div class="eb-cart-item">
          <div class="eb-cart-item-name">${item.name}</div>
          <div class="eb-stepper">
            <button type="button" data-cw-cart-dec="${item.key}" aria-label="Decrease">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cw-cart-inc="${item.key}" aria-label="Increase">+</button>
          </div>
          <div class="eb-cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
        </div>
      `).join("")}
      <div class="eb-cart-summary">
        <div class="eb-cart-row"><span>Items total</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
        <div class="eb-cart-row"><span>Foam & Polish Supplies</span><span style="color:#15803d;">Included</span></div>
        <div class="eb-cart-row total"><span>Total Payable</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
      </div>
      <button type="button" class="eb-checkout-btn" id="cwProceedBookBtn">Book Wash on WhatsApp</button>
    `;

    wrap.querySelectorAll("[data-cw-cart-dec]").forEach(b => {
      b.addEventListener("click", () => updateCwQty(b.dataset.cwCartDec, -1));
    });
    wrap.querySelectorAll("[data-cw-cart-inc]").forEach(b => {
      b.addEventListener("click", () => updateCwQty(b.dataset.cwCartInc, 1));
    });
    document.getElementById("cwProceedBookBtn").addEventListener("click", openCwCheckoutModal);
  }

  function openCwDetailModal(srv) {
    const modal = document.getElementById("ebDetailModal");
    const body = document.getElementById("ebDetailModalBody");
    let selectedOptIndex = 0;

    function draw() {
      const hasOpts = srv.options && srv.options.length;
      const activeOpt = hasOpts ? srv.options[selectedOptIndex] : null;
      const activePrice = activeOpt ? activeOpt.price : srv.price;
      const activeDuration = activeOpt ? activeOpt.duration : srv.duration;

      body.innerHTML = `
        <div style="font-size:12px;font-weight:700;color:#244f91;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;">Bike & Car Wash · Nivas Care</div>
        <h3 style="font-size:21px;font-weight:800;margin:0 0 6px;color:#0f172a;">${srv.name}</h3>

        ${hasOpts ? `
          <div style="font-size:13px;font-weight:700;color:#334155;margin-bottom:8px;">Select Option</div>
          <div class="eb-option-list">
            ${srv.options.map((opt, idx) => `
              <div class="eb-option-card ${idx === selectedOptIndex ? 'selected' : ''}" data-cw-opt-idx="${idx}">
                <div>
                  <div class="eb-option-label">${opt.label}</div>
                  <div class="eb-option-dur">${opt.duration}</div>
                </div>
                <div style="font-weight:800;color:#0f172a;">₹${opt.price}</div>
              </div>
            `).join("")}
          </div>
        ` : ``}

        ${srv.includes ? `
          <div style="font-size:14px;font-weight:700;margin:14px 0 6px;color:#0f172a;">What's Included</div>
          <ul class="eb-service-bullets">${srv.includes.map(x => `<li>${x}</li>`).join("")}</ul>
        ` : ``}

        ${srv.excludes ? `
          <div style="font-size:14px;font-weight:700;margin:14px 0 6px;color:#0f172a;">Please Note</div>
          <ul class="eb-service-bullets">${srv.excludes.map(x => `<li>${x}</li>`).join("")}</ul>
        ` : ``}

        <div style="margin-top:20px;">
          <button type="button" class="eb-checkout-btn" id="cwModalAddBtn">Add to Cart · ₹${activePrice.toLocaleString("en-IN")}</button>
        </div>
      `;

      body.querySelectorAll("[data-cw-opt-idx]").forEach(card => {
        card.addEventListener("click", () => {
          selectedOptIndex = Number(card.dataset.cwOptIdx);
          draw();
        });
      });

      document.getElementById("cwModalAddBtn").addEventListener("click", () => {
        addToCwCart(srv, activeOpt);
        modal.classList.remove("open");
      });
    }

    draw();
    modal.classList.add("open");
  }

  function openCwCheckoutModal() {
    const modal = document.getElementById("ebCheckoutModal");
    const body = document.getElementById("ebCheckoutModalBody");
    const totalAmount = cwCart.reduce((s, i) => s + i.price * i.qty, 0);

    body.innerHTML = `
      <h3 style="font-size:20px;font-weight:800;margin:0 0 6px;">Confirm Wash Booking</h3>
      <p style="font-size:13.5px;color:#64748b;margin:0 0 16px;">Enter your Jabalpur address and preferred time slot to confirm via WhatsApp.</p>
      <form id="cwCheckoutForm">
        <div class="eb-form-group">
          <label>Your Name</label>
          <input type="text" id="cwCustName" required placeholder="e.g., Aman Patel">
        </div>
        <div class="eb-form-group">
          <label>Phone Number</label>
          <input type="tel" id="cwCustPhone" required placeholder="e.g., 9876543210">
        </div>
        <div class="eb-form-group">
          <label>Jabalpur Address</label>
          <textarea id="cwCustAddr" rows="2" required placeholder="House/Flat No., Colony, Landmark (e.g., Sharda Colony, New Kanchanpur)"></textarea>
        </div>
        <div class="eb-form-group">
          <label>Preferred Date & Time Slot</label>
          <select id="cwCustSlot">
            <option>Today · Morning (8 AM – 11 AM)</option>
            <option>Today · Afternoon (12 PM – 4 PM)</option>
            <option>Today · Evening (4 PM – 7 PM)</option>
            <option>Tomorrow · Morning (8 AM – 11 AM)</option>
            <option>Tomorrow · Afternoon (12 PM – 4 PM)</option>
          </select>
        </div>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px;">
          <strong>Summary (Total: ₹${totalAmount.toLocaleString("en-IN")})</strong>
          ${cwCart.map(i => `<div>• ${i.name} × ${i.qty} — ₹${(i.price * i.qty).toLocaleString("en-IN")}</div>`).join("")}
        </div>
        <button type="submit" class="eb-checkout-btn">Confirm & Open WhatsApp ↗</button>
      </form>
    `;

    document.getElementById("cwCheckoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cwCustName").value.trim();
      const phone = document.getElementById("cwCustPhone").value.trim();
      const addr = document.getElementById("cwCustAddr").value.trim();
      const slot = document.getElementById("cwCustSlot").value;

      const itemsList = cwCart.map(i => `- ${i.name} x ${i.qty} (₹${i.price * i.qty})`).join("\n");
      const msg = [
        "Hi Nivas Care, I want to book Bike & Car Wash in Jabalpur:",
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
          <p style="font-size:13.5px;color:#475569;margin:0 0 16px;">If WhatsApp didn't open automatically, click below to send your wash booking.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="eb-checkout-btn" style="display:block;text-decoration:none;text-align:center;margin-bottom:10px;">Open WhatsApp Again ↗</a>
          <button type="button" class="eb-back-btn" id="cwDoneClearBtn" style="width:100%;">Close & Clear Cart</button>
        </div>
      `;
      document.getElementById("cwDoneClearBtn").addEventListener("click", () => {
        cwCart = [];
        renderCwServices();
        renderCwCart();
        modal.classList.remove("open");
      });
    });

    modal.classList.add("open");
  }

  function openCwBookingView(selectedCatId) {
    if (!document.body.className.includes("booking-mode")) {
      window.__nivasSavedScrollY = window.scrollY || window.pageYOffset || 0;
      if (window.history && window.history.pushState) {
        try { window.history.pushState({ nivasView: true }, "", "#services-view"); } catch (e) {}
      }
    }
    document.body.classList.remove("booking-mode", "ac-booking-mode", "pl-booking-mode", "cl-booking-mode", "gr-booking-mode");
    ["electrician-booking-view", "ac-booking-view", "plumbing-booking-view", "cleaning-booking-view", "grooming-booking-view"].forEach(vid => {
      const el = document.getElementById(vid);
      if (el) { el.classList.remove("active"); el.setAttribute("aria-hidden", "true"); }
    });

    document.body.classList.add("cw-booking-mode");
    const view = document.getElementById("carwash-booking-view");
    view.classList.add("active");
    view.setAttribute("aria-hidden", "false");

    if (selectedCatId) {
      activeCwCatId = selectedCatId;
      updateActiveCwCategoryUI(activeCwCatId);
      const target = document.getElementById("cw-sec-" + selectedCatId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "instant", block: "start" }), 10);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function closeCwBookingView() {
    document.body.classList.remove("cw-booking-mode");
    const view = document.getElementById("carwash-booking-view");
    view.classList.remove("active");
    view.setAttribute("aria-hidden", "true");
    const savedY = window.__nivasSavedScrollY || 0;
    window.__nivasSavedScrollY = null;
    window.scrollTo({ top: savedY, behavior: "instant" });
  }

  document.getElementById("openCarwashBookingBtn").addEventListener("click", openCwHubModal);
  document.getElementById("cwCloseHubModal").addEventListener("click", closeCwHubModal);
  document.getElementById("cwCategoryHubModal").addEventListener("click", (e) => {
    if (e.target.id === "cwCategoryHubModal") closeCwHubModal();
  });
  document.getElementById("cwOpenHubFromViewBtn").addEventListener("click", openCwHubModal);
  document.getElementById("cwTopCartBtn").addEventListener("click", () => {
    if (window.openHomeGlobalCartModal) window.openHomeGlobalCartModal();
  });

  window.NIVAS_CATALOGS = window.NIVAS_CATALOGS || {};
  window.NIVAS_CATALOGS.cw = CW_CATEGORIES;
  window.NIVAS_NAV = window.NIVAS_NAV || {};
  window.NIVAS_NAV.cw = { openView: openCwBookingView, openHub: openCwHubModal };
  window.NIVAS_CART_SOURCES = window.NIVAS_CART_SOURCES || [];
  window.NIVAS_CART_SOURCES.push({
    id: "cw",
    label: "Bike & Car Wash",
    getItems: () => cwCart.map(i => ({ key: i.key, name: i.name, price: i.price, qty: i.qty })),
    inc: (k) => updateCwQty(k, 1),
    dec: (k) => updateCwQty(k, -1),
    clear: () => { cwCart.length = 0; renderCwServices(); renderCwCart(); }
  });
  renderCwCategories();
  renderCwServices();
  renderCwCart();
})();


// Unified Bundle Booking Engine for the 3 "What We Do" Cards
(function() {
  const BUNDLE_DEFS = {
    repairs: {
      title: "Home Repairs & Maintenance",
      offer: "AC Service & Repair and Electrician services all together · Get visitation fee off above ₹500",
      keys: ["ac", "eb"]
    },
    cleaning: {
      title: "Cleaning & Vehicle Wash",
      offer: "Home Cleaning, Water Tank Cleaning & Bike/Car Wash all together in one list",
      keys: ["cl", "cw"]
    },
    grooming: {
      title: "Doorstep Grooming & Parlour",
      offer: "Men's Grooming, Ladies Home Parlour, and Makeup & Mehndi services in one list",
      keys: ["gr"]
    }
  };

  let activeBundleKey = "repairs";
  let bundleCategories = [];
  let activeBundleCatId = "";
  let bundleCart = [];

  function loadBundleCategories(bundleKey) {
    const def = BUNDLE_DEFS[bundleKey];
    const reg = window.NIVAS_CATALOGS || {};
    const list = [];
    def.keys.forEach(k => {
      const cats = reg[k] || [];
      cats.forEach(c => {
        list.push({
          uid: `${k}_${c.id}`,
          name: c.name,
          icon: c.icon,
          services: c.services || []
        });
      });
    });
    return list;
  }

  function findBundleServiceById(id) {
    for (const c of bundleCategories) {
      const s = c.services.find(x => x.id === id);
      if (s) return s;
    }
    return null;
  }

  function getBundleServiceQty(serviceId) {
    return bundleCart.filter(i => i.serviceId === serviceId).reduce((s, i) => s + i.qty, 0);
  }

  function addToBundleCart(srv, optionObj) {
    const key = optionObj ? `${srv.id}::${optionObj.label}` : srv.id;
    const label = optionObj ? `${srv.name} (${optionObj.label})` : srv.name;
    const price = optionObj ? optionObj.price : srv.price;
    const existing = bundleCart.find(i => i.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      bundleCart.push({ key, serviceId: srv.id, name: label, price, qty: 1 });
    }
    renderBundleServices();
    renderBundleCart();
  }

  function decrementBundleService(serviceId) {
    const idx = bundleCart.findIndex(i => i.serviceId === serviceId);
    if (idx === -1) return;
    bundleCart[idx].qty -= 1;
    if (bundleCart[idx].qty <= 0) bundleCart.splice(idx, 1);
    renderBundleServices();
    renderBundleCart();
  }

  function updateBundleQty(key, delta) {
    const idx = bundleCart.findIndex(i => i.key === key);
    if (idx === -1) return;
    bundleCart[idx].qty += delta;
    if (bundleCart[idx].qty <= 0) bundleCart.splice(idx, 1);
    renderBundleServices();
    renderBundleCart();
  }

  function renderBundleCategories() {
    const grid = document.getElementById("bundleCategoryGrid");
    grid.innerHTML = bundleCategories.map(cat => `
      <button type="button" class="eb-cat-btn ${cat.uid === activeBundleCatId ? 'active' : ''}" data-bundle-cat="${cat.uid}">
        <div class="eb-cat-thumb">${cat.icon}</div>
        <span>${cat.name}</span>
      </button>
    `).join("");

    grid.querySelectorAll(".eb-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.bundleCat;
        activeBundleCatId = uid;
        grid.querySelectorAll(".eb-cat-btn").forEach(b => b.classList.toggle("active", b.dataset.bundleCat === uid));
        const target = document.getElementById("bundle-sec-" + uid);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderBundleServices() {
    const container = document.getElementById("bundleServiceList");
    container.innerHTML = bundleCategories.map(cat => `
      <div class="eb-cat-section" id="bundle-sec-${cat.uid}">
        <div class="eb-cat-heading">
          <h2>${cat.name}</h2>
          <span class="eb-cat-count">${cat.services.length} service${cat.services.length > 1 ? 's' : ''}</span>
        </div>
        ${cat.services.map(srv => {
          const qty = getBundleServiceQty(srv.id);
          const priceText = `${srv.startsAt ? "Starting from " : ""}₹${srv.price.toLocaleString("en-IN")}${srv.priceNote || ""}`;
          const mediaHtml = `<div class="eb-service-imgbox">${cat.icon}</div>`;

          const actionHtml = qty > 0
            ? `<div class="eb-stepper">
                 <button type="button" data-bundle-dec="${srv.id}" aria-label="Decrease">−</button>
                 <span>${qty}</span>
                 <button type="button" data-bundle-inc="${srv.id}" aria-label="Increase">+</button>
               </div>`
            : `<button type="button" class="eb-add-btn" data-bundle-add="${srv.id}">Add</button>`;

          return `
            <article class="eb-service-card">
              <div class="eb-service-info">
                <h3 class="eb-service-title">${srv.name}</h3>
                
                <div class="eb-price-row">
                  ${priceText} <span class="eb-duration">· ${srv.duration || "45 mins"}</span>
                </div>
                <ul class="eb-service-bullets">
                  ${(srv.bullets || []).map(b => `<li>${b}</li>`).join("")}
                </ul>
                <div class="eb-card-links">
                  <button type="button" class="eb-link-btn" data-bundle-detail="${srv.id}">View details</button>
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

    container.querySelectorAll("[data-bundle-add]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findBundleServiceById(btn.dataset.bundleAdd);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openBundleDetailModal(srv);
        } else {
          addToBundleCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-bundle-inc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findBundleServiceById(btn.dataset.bundleInc);
        if (!srv) return;
        if (srv.options && srv.options.length) {
          openBundleDetailModal(srv);
        } else {
          addToBundleCart(srv, null);
        }
      });
    });

    container.querySelectorAll("[data-bundle-dec]").forEach(btn => {
      btn.addEventListener("click", () => decrementBundleService(btn.dataset.bundleDec));
    });

    container.querySelectorAll("[data-bundle-detail]").forEach(btn => {
      btn.addEventListener("click", () => {
        const srv = findBundleServiceById(btn.dataset.bundleDetail);
        if (srv) openBundleDetailModal(srv);
      });
    });
  }

  function renderBundleCart() {
    const totalCount = bundleCart.reduce((s, i) => s + i.qty, 0);
    const totalAmount = bundleCart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("bundleTopCartCount").textContent = totalCount;
    document.getElementById("bundleTopCartTotal").textContent = totalAmount.toLocaleString("en-IN");
    if (window.updateHomeCartUI) window.updateHomeCartUI();

    const wrap = document.getElementById("bundleCartItems");
    if (bundleCart.length === 0) {
      wrap.innerHTML = `
        <div class="eb-cart-empty">
          <div style="font-size:32px;margin-bottom:8px;">🛒</div>
          No services added yet.<br>Select services from the list to book.
        </div>
      `;
      return;
    }

    wrap.innerHTML = `
      ${bundleCart.map(item => `
        <div class="eb-cart-item">
          <div class="eb-cart-item-name">${item.name}</div>
          <div class="eb-stepper">
            <button type="button" data-bundle-cart-dec="${item.key}" aria-label="Decrease">−</button>
            <span>${item.qty}</span>
            <button type="button" data-bundle-cart-inc="${item.key}" aria-label="Increase">+</button>
          </div>
          <div class="eb-cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
        </div>
      `).join("")}
      <div class="eb-cart-summary">
        <div class="eb-cart-row"><span>Items total</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
        <div class="eb-cart-row total"><span>Total Payable</span><span>₹${totalAmount.toLocaleString("en-IN")}</span></div>
      </div>
      <button type="button" class="eb-checkout-btn" id="bundleProceedBookBtn">Book on WhatsApp</button>
    `;

    wrap.querySelectorAll("[data-bundle-cart-dec]").forEach(b => {
      b.addEventListener("click", () => updateBundleQty(b.dataset.bundleCartDec, -1));
    });
    wrap.querySelectorAll("[data-bundle-cart-inc]").forEach(b => {
      b.addEventListener("click", () => updateBundleQty(b.dataset.bundleCartInc, 1));
    });
    document.getElementById("bundleProceedBookBtn").addEventListener("click", openBundleCheckoutModal);
  }

  function openBundleDetailModal(srv) {
    const modal = document.getElementById("ebDetailModal");
    const body = document.getElementById("ebDetailModalBody");
    const def = BUNDLE_DEFS[activeBundleKey];
    let selectedOptIndex = 0;

    function draw() {
      const hasOpts = srv.options && srv.options.length;
      const activeOpt = hasOpts ? srv.options[selectedOptIndex] : null;
      const activePrice = activeOpt ? activeOpt.price : srv.price;
      const activeDuration = activeOpt ? activeOpt.duration : (srv.duration || "45 mins");

      body.innerHTML = `
        <div style="font-size:12px;font-weight:700;color:#244f91;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;">${def.title} · Nivas Care</div>
        <h3 style="font-size:21px;font-weight:800;margin:0 0 6px;color:#0f172a;">${srv.name}</h3>

        ${hasOpts ? `
          <div style="font-size:13px;font-weight:700;color:#334155;margin-bottom:8px;">Select Option</div>
          <div class="eb-option-list">
            ${srv.options.map((opt, idx) => `
              <div class="eb-option-card ${idx === selectedOptIndex ? 'selected' : ''}" data-bundle-opt-idx="${idx}">
                <div>
                  <div class="eb-option-label">${opt.label}</div>
                  <div class="eb-option-dur">${opt.duration || activeDuration}</div>
                </div>
                <div style="font-weight:800;color:#0f172a;">₹${opt.price}</div>
              </div>
            `).join("")}
          </div>
        ` : ``}

        ${srv.includes ? `
          <div style="font-size:14px;font-weight:700;margin:14px 0 6px;color:#0f172a;">What's Included</div>
          <ul class="eb-service-bullets">${srv.includes.map(x => `<li>${x}</li>`).join("")}</ul>
        ` : ``}

        ${srv.excludes ? `
          <div style="font-size:14px;font-weight:700;margin:14px 0 6px;color:#0f172a;">Please Note</div>
          <ul class="eb-service-bullets">${srv.excludes.map(x => `<li>${x}</li>`).join("")}</ul>
        ` : ``}

        <div style="margin-top:20px;">
          <button type="button" class="eb-checkout-btn" id="bundleModalAddBtn">Add to Cart · ₹${activePrice.toLocaleString("en-IN")}</button>
        </div>
      `;

      body.querySelectorAll("[data-bundle-opt-idx]").forEach(card => {
        card.addEventListener("click", () => {
          selectedOptIndex = Number(card.dataset.bundleOptIdx);
          draw();
        });
      });

      document.getElementById("bundleModalAddBtn").addEventListener("click", () => {
        addToBundleCart(srv, activeOpt);
        modal.classList.remove("open");
      });
    }

    draw();
    modal.classList.add("open");
  }

  function openBundleCheckoutModal() {
    const modal = document.getElementById("ebCheckoutModal");
    const body = document.getElementById("ebCheckoutModalBody");
    const def = BUNDLE_DEFS[activeBundleKey];
    const totalAmount = bundleCart.reduce((s, i) => s + i.price * i.qty, 0);

    body.innerHTML = `
      <h3 style="font-size:20px;font-weight:800;margin:0 0 6px;">Confirm ${def.title}</h3>
      <p style="font-size:13.5px;color:#64748b;margin:0 0 16px;">Enter your Jabalpur address and preferred time slot to confirm via WhatsApp.</p>
      <form id="bundleCheckoutForm">
        <div class="eb-form-group">
          <label>Your Name</label>
          <input type="text" id="bundleCustName" required placeholder="e.g., Shashank Singh">
        </div>
        <div class="eb-form-group">
          <label>Phone Number</label>
          <input type="tel" id="bundleCustPhone" required placeholder="e.g., 9876543210">
        </div>
        <div class="eb-form-group">
          <label>Jabalpur Address</label>
          <textarea id="bundleCustAddr" rows="2" required placeholder="House/Flat No., Colony, Landmark (e.g., Sharda Colony, New Kanchanpur)"></textarea>
        </div>
        <div class="eb-form-group">
          <label>Preferred Date & Time Slot</label>
          <select id="bundleCustSlot">
            <option>Today · Morning (9 AM – 12 PM)</option>
            <option>Today · Afternoon (12 PM – 4 PM)</option>
            <option>Today · Evening (4 PM – 7 PM)</option>
            <option>Tomorrow · Morning (9 AM – 12 PM)</option>
            <option>Tomorrow · Afternoon (12 PM – 4 PM)</option>
          </select>
        </div>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px;">
          <strong>Summary (Total: ₹${totalAmount.toLocaleString("en-IN")})</strong>
          ${bundleCart.map(i => `<div>• ${i.name} × ${i.qty} — ₹${(i.price * i.qty).toLocaleString("en-IN")}</div>`).join("")}
        </div>
        <button type="submit" class="eb-checkout-btn">Confirm & Open WhatsApp ↗</button>
      </form>
    `;

    document.getElementById("bundleCheckoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bundleCustName").value.trim();
      const phone = document.getElementById("bundleCustPhone").value.trim();
      const addr = document.getElementById("bundleCustAddr").value.trim();
      const slot = document.getElementById("bundleCustSlot").value;

      const itemsList = bundleCart.map(i => `- ${i.name} x ${i.qty} (₹${i.price * i.qty})`).join("\n");
      const msg = [
        `Hi Nivas Care, I want to book ${def.title} in Jabalpur:`,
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
          <p style="font-size:13.5px;color:#475569;margin:0 0 16px;">If WhatsApp didn't open automatically, click below to send your booking.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="eb-checkout-btn" style="display:block;text-decoration:none;text-align:center;margin-bottom:10px;">Open WhatsApp Again ↗</a>
          <button type="button" class="eb-back-btn" id="bundleDoneClearBtn" style="width:100%;">Close & Clear Cart</button>
        </div>
      `;
      document.getElementById("bundleDoneClearBtn").addEventListener("click", () => {
        bundleCart = [];
        renderBundleServices();
        renderBundleCart();
        modal.classList.remove("open");
      });
    });

    modal.classList.add("open");
  }

  function openBundleView(bundleKey) {
    if (!document.body.className.includes("booking-mode")) {
      window.__nivasSavedScrollY = window.scrollY || window.pageYOffset || 0;
      if (window.history && window.history.pushState) {
        try { window.history.pushState({ nivasView: true }, "", "#services-view"); } catch (e) {}
      }
    }
    activeBundleKey = bundleKey;
    const def = BUNDLE_DEFS[bundleKey];
    bundleCategories = loadBundleCategories(bundleKey);
    activeBundleCatId = bundleCategories.length ? bundleCategories[0].uid : "";

    document.getElementById("bundleBrandTitle").textContent = def.title;
    document.getElementById("bundleOfferBanner").textContent = def.offer;

    document.body.classList.remove("booking-mode", "ac-booking-mode", "pl-booking-mode", "cl-booking-mode", "gr-booking-mode", "cw-booking-mode");
    ["electrician-booking-view", "ac-booking-view", "plumbing-booking-view", "cleaning-booking-view", "grooming-booking-view", "carwash-booking-view"].forEach(vid => {
      const el = document.getElementById(vid);
      if (el) { el.classList.remove("active"); el.setAttribute("aria-hidden", "true"); }
    });

    renderBundleCategories();
    renderBundleServices();
    renderBundleCart();

    document.body.classList.add("bundle-booking-mode");
    const view = document.getElementById("bundle-booking-view");
    view.classList.add("active");
    view.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closeBundleView() {
    document.body.classList.remove("bundle-booking-mode");
    const view = document.getElementById("bundle-booking-view");
    view.classList.remove("active");
    view.setAttribute("aria-hidden", "true");
    const savedY = window.__nivasSavedScrollY || 0;
    window.__nivasSavedScrollY = null;
    window.scrollTo({ top: savedY, behavior: "instant" });
  }

  document.getElementById("exploreRepairsBtn").addEventListener("click", () => openBundleView("repairs"));
  document.getElementById("exploreCleaningWashBtn").addEventListener("click", () => openBundleView("cleaning"));
  document.getElementById("exploreGroomingBtn").addEventListener("click", () => openBundleView("grooming"));
  window.NIVAS_CART_SOURCES = window.NIVAS_CART_SOURCES || [];
  window.NIVAS_CART_SOURCES.push({
    id: "bundle",
    label: "Service Bundle",
    getItems: () => bundleCart.map(i => ({ key: i.key, name: i.name, price: i.price, qty: i.qty })),
    inc: (k) => updateBundleQty(k, 1),
    dec: (k) => updateBundleQty(k, -1),
    clear: () => { bundleCart.length = 0; renderBundleServices(); renderBundleCart(); }
  });
  document.getElementById("bundleTopCartBtn").addEventListener("click", () => {
    if (window.openHomeGlobalCartModal) window.openHomeGlobalCartModal();
  });
})();
