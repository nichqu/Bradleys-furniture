// Interactive Experience for SaltLakeMattress.com (Bradley's Sleep Center)
(function () {
  const { products, baseOptions, materials } = window.SLM_DATA;

  // Application State
  const state = {
    activeCat: "all",
    searchQuery: "",
    quoteItems: loadQuoteItems(),
    modalProduct: null,
    modalVariantIdx: 2, // default to Queen when available
    modalBaseKey: "mattressOnly",
    shipMode: "local"
  };

  function loadQuoteItems() {
    try {
      const saved = localStorage.getItem("slm_quote_items_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveQuoteItems() {
    try {
      localStorage.setItem("slm_quote_items_v1", JSON.stringify(state.quoteItems));
    } catch {
      // ignore storage quota issues
    }
  }

  function formatMoney(num) {
    return "$" + Math.round(num).toLocaleString("en-US");
  }

  // ---------- Live Showroom Hours Status (Salt Lake City / Mountain Time) ----------
  function updateLiveHours() {
    const badge = document.getElementById("liveHoursBadge");
    if (!badge) return;
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Denver",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hour12: false
      }).formatToParts(now);

      const day = parts.find((p) => p.type === "weekday")?.value || "";
      const hour = parseInt(parts.find((p) => p.type === "hour")?.value || "0", 10);
      const minute = parseInt(parts.find((p) => p.type === "minute")?.value || "0", 10);
      const mins = hour * 60 + minute;

      let isOpen = false;
      let closeText = "";
      if (["Mon", "Tue", "Wed", "Thu"].includes(day)) {
        isOpen = mins >= 600 && mins < 1080; // 10:00 - 18:00
        closeText = "6 PM";
      } else if (["Fri", "Sat"].includes(day)) {
        isOpen = mins >= 600 && mins < 960; // 10:00 - 16:00
        closeText = "4 PM";
      }

      if (isOpen) {
        badge.textContent = `Open Today until ${closeText} MT`;
        badge.classList.add("is-open");
      } else {
        badge.textContent = "Mon–Thu 10–6 · Fri–Sat 10–4";
        badge.classList.remove("is-open");
      }
    } catch {
      badge.textContent = "Mon–Thu 10–6 · Fri–Sat 10–4";
    }
  }

  // ---------- Toast Notification ----------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3200);
  }

  // ---------- Sticky Header & Mega Menu ----------
  function initHeader() {
    const header = document.getElementById("siteHeader");
    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    const megaItem = document.querySelector(".nav-item.has-mega");
    const megaTrigger = megaItem?.querySelector(".nav-trigger");

    if (megaItem && megaTrigger) {
      megaTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = megaItem.classList.toggle("is-open");
        megaTrigger.setAttribute("aria-expanded", String(open));
      });

      document.addEventListener("click", (e) => {
        if (!megaItem.contains(e.target)) {
          megaItem.classList.remove("is-open");
          megaTrigger.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Mega menu & footer category filter links
    document.querySelectorAll("[data-filter-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        const cat = link.getAttribute("data-filter-cat");
        setCategoryFilter(cat);
        if (megaItem) {
          megaItem.classList.remove("is-open");
          megaTrigger?.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Category bento tiles
    document.querySelectorAll("[data-jump-cat]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const cat = tile.getAttribute("data-jump-cat");
        setCategoryFilter(cat);
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Expandable top search bar
    const searchToggleBtn = document.getElementById("searchToggleBtn");
    const searchDrawer = document.getElementById("searchDrawer");
    const searchCloseBtn = document.getElementById("searchCloseBtn");
    const globalSearchInput = document.getElementById("globalSearchInput");

    searchToggleBtn?.addEventListener("click", () => {
      searchDrawer.hidden = !searchDrawer.hidden;
      if (!searchDrawer.hidden) {
        globalSearchInput.focus();
      }
    });

    searchCloseBtn?.addEventListener("click", () => {
      searchDrawer.hidden = true;
    });

    globalSearchInput?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.trim();
      const inlineInput = document.getElementById("catalogSearchInput");
      if (inlineInput) inlineInput.value = state.searchQuery;
      renderCatalog();
    });

    globalSearchInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        searchDrawer.hidden = true;
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
      }
    });

    // Mobile drawer
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const mobileDrawerClose = document.getElementById("mobileDrawerClose");
    const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");

    const closeMobile = () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    };

    mobileMenuBtn?.addEventListener("click", () => {
      mobileDrawer.hidden = false;
      mobileMenuBtn.setAttribute("aria-expanded", "true");
    });

    mobileDrawerClose?.addEventListener("click", closeMobile);
    mobileDrawerBackdrop?.addEventListener("click", closeMobile);
    mobileDrawer?.querySelectorAll(".mobile-link").forEach((a) => {
      a.addEventListener("click", closeMobile);
    });
  }

  // ---------- Catalog Rendering & Filtering ----------
  function setCategoryFilter(cat) {
    state.activeCat = cat || "all";
    document.querySelectorAll("#catFilterBar .filter-pill").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-cat") === state.activeCat);
    });
    renderCatalog();
  }

  function renderFirmnessRow(product) {
    if (!product.firmness) {
      return `
        <div class="firmness-row">
          <span class="firmness-label">${product.firmnessLabel}</span>
          <span class="firmness-label" style="color:var(--sage-700);">${product.warranty}</span>
        </div>
      `;
    }
    const pct = Math.min(100, Math.max(15, (product.firmness / 10) * 100));
    return `
      <div class="firmness-row" aria-label="Firmness rating ${product.firmnessLabel}">
        <span class="firmness-label">${product.firmnessLabel}</span>
        <div class="firmness-bar"><div class="firmness-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }

  function renderCatalog() {
    const grid = document.getElementById("productGrid");
    const countEl = document.getElementById("catalogResultsCount");
    if (!grid) return;

    const q = state.searchQuery.toLowerCase();
    const filtered = products.filter((p) => {
      const matchCat = state.activeCat === "all" || p.category === state.activeCat;
      const haystack = `${p.name} ${p.categoryLabel} ${p.description} ${p.badges.join(" ")} ${p.firmnessLabel} ${p.specs.join(" ")}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchCat && matchQuery;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "collection" : "collections"}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: #fff; border-radius: 12px; border: 1px solid var(--border-subtle);">
          <h3 style="font-family: var(--font-display); margin: 0 0 8px; color: var(--pine-800);">No matching sleep collections found</h3>
          <p style="margin: 0 0 18px; color: var(--ink-500);">We also stock custom cabin, RV, and replacement remote items in our showroom. Clear your filter or call 801-484-1007.</p>
          <button type="button" class="btn btn-primary btn-sm" id="resetCatalogFilterBtn">Show All Sleep Collections</button>
        </div>
      `;
      document.getElementById("resetCatalogFilterBtn")?.addEventListener("click", () => {
        state.searchQuery = "";
        const inline = document.getElementById("catalogSearchInput");
        if (inline) inline.value = "";
        setCategoryFilter("all");
      });
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="product-badges">
            ${p.badges
              .map(
                (b, idx) =>
                  `<span class="badge ${idx === 1 ? "badge-warm" : ""}">${b}</span>`
              )
              .join("")}
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta">${p.categoryLabel}</div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          ${renderFirmnessRow(p)}
          <div class="product-footer">
            <div class="product-price">
              <span class="price-label">${p.startingPrice ? "Sale / Coupon" : "Pricing"}</span>
              <span class="price-value">${p.priceDisplay}</span>
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-ghost btn-sm" data-open-product="${p.id}">Configure</button>
              <button type="button" class="btn btn-primary btn-sm" data-quick-quote="${p.id}">+ Quote</button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("[data-open-product]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProductModal(btn.getAttribute("data-open-product"));
      });
    });

    grid.querySelectorAll("[data-quick-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = products.find((x) => x.id === btn.getAttribute("data-quick-quote"));
        if (!prod) return;
        const preferredIdx = prod.variants.findIndex((v) => v.label.toLowerCase().includes("queen"));
        const chosen = prod.variants[preferredIdx >= 0 ? preferredIdx : 0];
        addQuoteItem({
          id: `${prod.id}-${chosen.label}-mattressOnly`,
          name: prod.name,
          variant: chosen.label,
          pairing: prod.supportsBaseBundle ? baseOptions.mattressOnly.label : "Standard Configuration",
          price: chosen.price,
          savings: 0,
          image: prod.image
        });
      });
    });
  }

  function initCatalogControls() {
    document.querySelectorAll("#catFilterBar .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategoryFilter(btn.getAttribute("data-cat"));
      });
    });

    document.getElementById("catalogSearchInput")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.trim();
      renderCatalog();
    });
  }

  // ---------- Product & Base Bundle Configurator Modal ----------
  function openProductModal(productId) {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    state.modalProduct = prod;
    const queenIdx = prod.variants.findIndex((v) => v.label.toLowerCase().includes("queen"));
    state.modalVariantIdx = queenIdx >= 0 ? queenIdx : 0;
    state.modalBaseKey = "mattressOnly";

    renderModalContent();
    document.getElementById("productModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    document.getElementById("productModal").hidden = true;
    document.body.style.overflow = "";
  }

  function renderModalContent() {
    const prod = state.modalProduct;
    if (!prod) return;
    const body = document.getElementById("productModalBody");
    const variant = prod.variants[state.modalVariantIdx] || prod.variants[0];
    const baseOpt = prod.supportsBaseBundle ? baseOptions[state.modalBaseKey] : baseOptions.mattressOnly;

    let computedPrice = variant.price;
    let regTotal = variant.regPrice || null;
    let couponSavings = 0;

    if (computedPrice && prod.supportsBaseBundle) {
      computedPrice = computedPrice + baseOpt.addPrice - baseOpt.couponSavings;
      couponSavings = baseOpt.couponSavings;
      if (regTotal) {
        regTotal = regTotal + baseOpt.addPrice;
      }
    }

    body.innerHTML = `
      <div class="modal-media">
        <img src="${prod.image}" alt="${prod.name}" />
      </div>
      <div class="modal-info">
        <span class="product-meta">${prod.categoryLabel}</span>
        <h3 id="modalTitle">${prod.name}</h3>
        <div class="modal-price-row">
          <span class="modal-price">${computedPrice ? formatMoney(computedPrice) : "Custom Quote"}</span>
          ${regTotal ? `<span class="modal-reg-price">${formatMoney(regTotal)}</span>` : ""}
          ${couponSavings > 0 ? `<span class="modal-savings-pill">Includes $${couponSavings} Bundle Coupon</span>` : ""}
        </div>
        <span class="modal-leadtime">${prod.firmnessLabel} · ${prod.warranty}</span>
        <p style="margin:0; font-size:14.5px; color:var(--ink-700);">${prod.description}</p>

        <label class="field">
          <span>Select Size / Model Configuration</span>
          <select id="modalVariantSelect">
            ${prod.variants
              .map(
                (v, i) =>
                  `<option value="${i}" ${i === state.modalVariantIdx ? "selected" : ""}>${v.label}${
                    v.price ? ` (${formatMoney(v.price)})` : ""
                  }</option>`
              )
              .join("")}
          </select>
        </label>

        ${
          prod.supportsBaseBundle
            ? `
          <label class="field">
            <span>Optional Base / Adjustable Bundle (Instant Coupon)</span>
            <select id="modalBaseSelect">
              ${Object.entries(baseOptions)
                .map(
                  ([key, opt]) =>
                    `<option value="${key}" ${key === state.modalBaseKey ? "selected" : ""}>${opt.label} (${opt.badge})</option>`
                )
                .join("")}
            </select>
          </label>
          <p style="margin:-6px 0 0; font-size:12.5px; color:var(--sage-700);">${baseOpt.note}</p>
        `
            : ""
        }

        <ul class="modal-specs">
          ${prod.specs.map((s) => `<li>${s}</li>`).join("")}
        </ul>

        <div style="display:flex; gap:10px; margin-top:6px;">
          <button type="button" class="btn btn-primary btn-full" id="modalAddQuoteBtn">Add Configuration to Sleep Quote</button>
        </div>
      </div>
    `;

    document.getElementById("modalVariantSelect").addEventListener("change", (e) => {
      state.modalVariantIdx = parseInt(e.target.value, 10);
      renderModalContent();
    });

    document.getElementById("modalBaseSelect")?.addEventListener("change", (e) => {
      state.modalBaseKey = e.target.value;
      renderModalContent();
    });

    document.getElementById("modalAddQuoteBtn").addEventListener("click", () => {
      addQuoteItem({
        id: `${prod.id}-${variant.label}-${state.modalBaseKey}`,
        name: prod.name,
        variant: variant.label,
        pairing: prod.supportsBaseBundle ? `${baseOpt.label}${couponSavings ? ` (-$${couponSavings} coupon)` : ""}` : "Showroom / Shipping Item",
        price: computedPrice,
        savings: couponSavings,
        image: prod.image
      });
      closeProductModal();
      openQuoteDrawer();
    });
  }

  function initModal() {
    document.getElementById("productModalClose")?.addEventListener("click", closeProductModal);
    document.getElementById("productModalBackdrop")?.addEventListener("click", closeProductModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProductModal();
        closeQuoteDrawer();
      }
    });
  }

  // ---------- Sleep Quote & Coupon Slide-Over Drawer ----------
  function addQuoteItem(item) {
    const exists = state.quoteItems.find((x) => x.id === item.id);
    if (!exists) {
      state.quoteItems.push(item);
      saveQuoteItems();
      renderQuoteDrawer();
      showToast(`Added "${item.name}" to your Sleep Quote`);
    } else {
      showToast(`"${item.name}" is already in your Sleep Quote`);
    }
  }

  function removeQuoteItem(index) {
    state.quoteItems.splice(index, 1);
    saveQuoteItems();
    renderQuoteDrawer();
  }

  function buildQuotePlainText() {
    if (state.quoteItems.length === 0) return "";
    const lines = [
      "Hello SaltLakeMattress.com / Bradley's Sleep Center Team,",
      "",
      "I would like an itemized showroom quote & bundle coupon confirmation for:",
      ""
    ];
    state.quoteItems.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.name} — ${item.variant} | Setup: ${item.pairing} | Est: ${
          item.price ? formatMoney(item.price) : "Quote on Request"
        }`
      );
    });
    lines.push(
      "",
      "Showroom Coupon Code: SLM-SAVE300",
      "Delivery City / Pickup Preference: [Please add]",
      "Old Mattress Haul-Away Needed ($20)? [Yes / No]",
      "Preferred Phone / Contact: [Please add]"
    );
    return lines.join("\n");
  }

  function renderQuoteDrawer() {
    const badge = document.getElementById("quoteCountBadge");
    const container = document.getElementById("quoteListItems");
    const totalEl = document.getElementById("quoteEstimatedTotal");
    const mailtoBtn = document.getElementById("sendQuoteEmailBtn");

    if (badge) badge.textContent = String(state.quoteItems.length);
    if (!container) return;

    if (state.quoteItems.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty">
          <h4>Your Sleep Quote List is Empty</h4>
          <p>Explore Sleep with Nature™ organic latex, Serta®, or adjustable bases and click <strong>+ Quote</strong> to lock in instant showroom coupon pricing.</p>
        </div>
      `;
      if (totalEl) totalEl.textContent = "—";
      if (mailtoBtn) {
        mailtoBtn.setAttribute(
          "href",
          "mailto:Orders@SaltLakeMattress.com?subject=Mattress%20%26%20Sleep%20Quote%20Inquiry"
        );
      }
      return;
    }

    container.innerHTML = state.quoteItems
      .map(
        (item, idx) => `
      <div class="quote-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="quote-item-info">
          <h4>${item.name}</h4>
          <div class="quote-item-meta">${item.variant} · ${item.pairing}</div>
          <div class="quote-item-bottom">
            <span class="quote-item-price">${item.price ? formatMoney(item.price) : "Custom Quote"}</span>
            <button type="button" class="remove-btn" data-remove-quote="${idx}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    container.querySelectorAll("[data-remove-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeQuoteItem(parseInt(btn.getAttribute("data-remove-quote"), 10));
      });
    });

    const pricedSum = state.quoteItems.reduce((sum, item) => sum + (item.price || 0), 0);
    const hasUnpriced = state.quoteItems.some((item) => !item.price);

    if (totalEl) {
      if (pricedSum > 0 && hasUnpriced) {
        totalEl.textContent = `${formatMoney(pricedSum)} + Custom`;
      } else if (pricedSum > 0) {
        totalEl.textContent = `Est. ${formatMoney(pricedSum)}`;
      } else {
        totalEl.textContent = "Showroom Quote";
      }
    }

    if (mailtoBtn) {
      const subject = encodeURIComponent("Itemized Sleep Quote & Coupon Request — SaltLakeMattress.com");
      const body = encodeURIComponent(buildQuotePlainText());
      mailtoBtn.setAttribute("href", `mailto:Orders@SaltLakeMattress.com?subject=${subject}&body=${body}`);
    }
  }

  function openQuoteDrawer() {
    document.getElementById("quoteDrawer").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeQuoteDrawer() {
    document.getElementById("quoteDrawer").hidden = true;
    document.body.style.overflow = "";
  }

  function initQuoteDrawer() {
    document.getElementById("openQuoteDrawerBtn")?.addEventListener("click", openQuoteDrawer);
    document.getElementById("closeQuoteDrawerBtn")?.addEventListener("click", closeQuoteDrawer);
    document.getElementById("quoteDrawerBackdrop")?.addEventListener("click", closeQuoteDrawer);

    document.getElementById("copyQuoteListBtn")?.addEventListener("click", async () => {
      const txt = buildQuotePlainText();
      if (!txt) {
        showToast("Add at least one mattress or base to copy your list.");
        return;
      }
      try {
        await navigator.clipboard.writeText(txt);
        showToast("Sleep quote & coupon list copied!");
      } catch {
        showToast("Use the Email Sleep Quote button to send directly.");
      }
    });

    // Sister brand Utah Rustic Furniture pairing shortcut
    document.querySelector("[data-add-rustic-quote]")?.addEventListener("click", () => {
      addQuoteItem({
        id: "urf-rustic-bed-pairing",
        name: "Utah Rustic Furniture Bed Frame Pairing",
        variant: "Barnwood / Rough-Cut / Log Bed Consultation",
        pairing: "Coordinated Bradley's Showroom Delivery",
        price: null,
        savings: 0,
        image: "assets/images/rustic-bedroom.jpg"
      });
      openQuoteDrawer();
    });
  }

  // ---------- Material Explorer & 60-Second Sleep Finder ----------
  function renderSleepMatches() {
    const pos = document.getElementById("matchPosition")?.value || "combo";
    const feel = document.getElementById("matchFeel")?.value || "medium";
    const priority = document.getElementById("matchPriority")?.value || "organic";
    const container = document.getElementById("sleepMatchResults");
    if (!container) return;

    const scored = products
      .filter((p) => p.supportsBaseBundle)
      .map((p) => {
        let score = 0;
        if (p.sleepTags.includes(pos)) score += 3;
        if (p.sleepTags.includes(feel)) score += 4;
        if (p.sleepTags.includes(priority)) score += 5;
        return { product: p, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    container.innerHTML = `
      <span class="match-heading">Your Top Bradley’s Showroom Matches</span>
      ${scored
        .map(
          ({ product }, idx) => `
        <div class="match-card">
          <div class="match-card-info">
            <strong>${idx === 0 ? "★ Best Match: " : "Runner-Up: "}${product.name}</strong>
            <span>${product.firmnessLabel} · ${product.priceDisplay} · ${product.warranty}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-match-open="${product.id}">Configure</button>
        </div>
      `
        )
        .join("")}
    `;

    container.querySelectorAll("[data-match-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProductModal(btn.getAttribute("data-match-open"));
      });
    });
  }

  function initSleepStudio() {
    const matBtns = document.querySelectorAll("#materialSelector .finish-tier");
    const detailCopy = document.getElementById("materialDetailCopy");

    matBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.classList.contains("is-active") ? "true" : "false");
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-material");
        matBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        if (detailCopy && materials[key]) {
          detailCopy.textContent = materials[key].detail;
        }
      });
    });

    ["matchPosition", "matchFeel", "matchPriority"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", renderSleepMatches);
    });
    renderSleepMatches();

    document.getElementById("copyCouponBtn")?.addEventListener("click", async () => {
      const code = document.getElementById("couponCodeDisplay")?.textContent || "SLM-SAVE300";
      try {
        await navigator.clipboard.writeText(code);
        showToast(`Coupon code "${code}" copied! Mention at Bradley's Showroom.`);
      } catch {
        showToast(`Show coupon code "${code}" at 2255 S 300 W!`);
      }
    });

    document.getElementById("addCouponToQuoteBtn")?.addEventListener("click", () => {
      addQuoteItem({
        id: "slm-showroom-coupon-300",
        name: "Showroom Bundle Coupon (Code: SLM-SAVE300)",
        variant: "$100 Box Set · $200 Power Base · $300 Deluxe Bundle",
        pairing: "Valid In-Store, Phone & Email Orders",
        price: null,
        savings: 300,
        image: "assets/images/mattress-organic.jpg"
      });
      openQuoteDrawer();
    });
  }

  // ---------- Delivery, Haul-Away & Free Shipping Estimator ----------
  function updateShippingEstimate() {
    const labelEl = document.getElementById("shipResultLabel");
    const noteEl = document.getElementById("shipResultNote");
    const priceEl = document.getElementById("shipResultPrice");

    if (state.shipMode === "local") {
      const val = document.getElementById("localZoneSelect").value;
      const [baseStr, label, note] = val.split("|");
      const isDeluxeFree = document.getElementById("optDeluxeBundle").checked;
      let total = isDeluxeFree ? 0 : parseInt(baseStr, 10);
      const extras = [];
      if (isDeluxeFree) {
        extras.push("Free local bundle delivery");
      }
      if (document.getElementById("optSetup").checked) {
        total += 10;
        extras.push("Setup from $10");
      }
      if (document.getElementById("optMattressRemoval").checked) {
        total += 20;
        extras.push("Old mattress removal $20");
      }
      const plus = !isDeluxeFree && baseStr === "199" ? "+" : "";
      labelEl.textContent = label;
      noteEl.textContent = extras.length ? `${note} · ${extras.join(" + ")}` : note;
      priceEl.textContent = total === 0 ? "FREE" : `${formatMoney(total)}${plus}`;
    } else if (state.shipMode === "boxed") {
      const val = document.getElementById("boxedItemSelect").value;
      const [, label, note] = val.split("|");
      labelEl.textContent = label;
      noteEl.textContent = `${note} · 0% UT tax out-of-state`;
      priceEl.textContent = "FREE";
    } else {
      const val = document.getElementById("pickupServiceSelect").value;
      const [, label, note] = val.split("|");
      labelEl.textContent = label;
      noteEl.textContent = note;
      priceEl.textContent = "FREE";
    }
  }

  function initShippingCalc() {
    const tabs = document.querySelectorAll(".calc-tab");
    const panels = {
      local: document.getElementById("shipPanelLocal"),
      boxed: document.getElementById("shipPanelBoxed"),
      pickup: document.getElementById("shipPanelPickup")
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.shipMode = tab.getAttribute("data-ship-mode");
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        Object.entries(panels).forEach(([key, panel]) => {
          panel.hidden = key !== state.shipMode;
        });
        updateShippingEstimate();
      });
    });

    [
      "localZoneSelect",
      "optDeluxeBundle",
      "optSetup",
      "optMattressRemoval",
      "boxedItemSelect",
      "pickupServiceSelect"
    ].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateShippingEstimate);
      document.getElementById(id)?.addEventListener("change", updateShippingEstimate);
    });

    updateShippingEstimate();
  }

  // ---------- Bootstrap ----------
  updateLiveHours();
  initHeader();
  initCatalogControls();
  renderCatalog();
  initModal();
  initQuoteDrawer();
  renderQuoteDrawer();
  initSleepStudio();
  initShippingCalc();
})();
