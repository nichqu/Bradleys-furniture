// Interactive Experience for Utah Rustic Furniture by Bradley's
(function () {
  const { products, finishTiers } = window.URF_DATA;

  // Application State
  const state = {
    activeRoom: "all",
    searchQuery: "",
    quoteItems: loadQuoteItems(),
    modalProduct: null,
    modalVariantIdx: 0,
    modalFinishKey: "standard",
    shipMode: "local"
  };

  function loadQuoteItems() {
    try {
      const saved = localStorage.getItem("urf_quote_items_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveQuoteItems() {
    try {
      localStorage.setItem("urf_quote_items_v1", JSON.stringify(state.quoteItems));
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
    }, 3000);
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

    // Mega menu & footer room filter links
    document.querySelectorAll("[data-filter-room]").forEach((link) => {
      link.addEventListener("click", () => {
        const room = link.getAttribute("data-filter-room");
        if (room === "custom") {
          document.getElementById("custom-studio")?.scrollIntoView({ behavior: "smooth" });
        } else {
          setRoomFilter(room);
        }
        if (megaItem) {
          megaItem.classList.remove("is-open");
          megaTrigger?.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Room bento tiles
    document.querySelectorAll("[data-jump-room]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const room = tile.getAttribute("data-jump-room");
        setRoomFilter(room);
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
  function setRoomFilter(room) {
    state.activeRoom = room || "all";
    document.querySelectorAll("#roomFilterBar .filter-pill").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-room") === state.activeRoom);
    });
    renderCatalog();
  }

  function renderCatalog() {
    const grid = document.getElementById("productGrid");
    const countEl = document.getElementById("catalogResultsCount");
    if (!grid) return;

    const q = state.searchQuery.toLowerCase();
    const filtered = products.filter((p) => {
      const matchRoom = state.activeRoom === "all" || p.room === state.activeRoom;
      const haystack = `${p.name} ${p.categoryLabel} ${p.description} ${p.badges.join(" ")}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchRoom && matchQuery;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "collection" : "collections"}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: #fff; border-radius: 12px; border: 1px solid var(--border-subtle);">
          <h3 style="font-family: var(--font-display); margin: 0 0 8px; color: var(--pine-800);">No matching pieces found</h3>
          <p style="margin: 0 0 18px; color: var(--ink-500);">We build custom pieces to order! Try clearing your filter or request a custom sketch quote below.</p>
          <button type="button" class="btn btn-primary btn-sm" id="resetCatalogFilterBtn">Show All Collections</button>
        </div>
      `;
      document.getElementById("resetCatalogFilterBtn")?.addEventListener("click", () => {
        state.searchQuery = "";
        const inline = document.getElementById("catalogSearchInput");
        if (inline) inline.value = "";
        setRoomFilter("all");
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
          <div class="product-footer">
            <div class="product-price">
              <span class="price-label">${p.startingPrice ? "Starting At" : "Pricing"}</span>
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
        const firstVar = prod.variants[0];
        addQuoteItem({
          id: `${prod.id}-${firstVar.label}-standard`,
          name: prod.name,
          variant: firstVar.label,
          finish: finishTiers.standard.label,
          price: firstVar.price,
          image: prod.image
        });
      });
    });
  }

  function initCatalogControls() {
    document.querySelectorAll("#roomFilterBar .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        setRoomFilter(btn.getAttribute("data-room"));
      });
    });

    document.getElementById("catalogSearchInput")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.trim();
      renderCatalog();
    });
  }

  // ---------- Product Configurator Modal ----------
  function openProductModal(productId) {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    state.modalProduct = prod;
    state.modalVariantIdx = 0;
    state.modalFinishKey = "standard";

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
    const variant = prod.variants[state.modalVariantIdx];
    const tier = finishTiers[state.modalFinishKey];
    const computedPrice = variant.price ? Math.round(variant.price * tier.multiplier) : null;

    body.innerHTML = `
      <div class="modal-media">
        <img src="${prod.image}" alt="${prod.name}" />
      </div>
      <div class="modal-info">
        <span class="product-meta">${prod.categoryLabel}</span>
        <h3 id="modalTitle">${prod.name}</h3>
        <div class="modal-price-row">
          <span class="modal-price">${computedPrice ? formatMoney(computedPrice) : "Custom Quote"}</span>
          <span class="modal-leadtime">${prod.leadTime}</span>
        </div>
        <p style="margin:0; font-size:14.5px; color:var(--ink-700);">${prod.description}</p>

        <label class="field">
          <span>Select Size / Piece Configuration</span>
          <select id="modalVariantSelect">
            ${prod.variants
              .map(
                (v, i) =>
                  `<option value="${i}" ${i === state.modalVariantIdx ? "selected" : ""}>${v.label}${
                    v.price ? ` (${formatMoney(v.price)} base)` : ""
                  }</option>`
              )
              .join("")}
          </select>
        </label>

        <label class="field">
          <span>Select Finish Tier</span>
          <select id="modalFinishSelect">
            ${Object.entries(finishTiers)
              .map(
                ([key, t]) =>
                  `<option value="${key}" ${key === state.modalFinishKey ? "selected" : ""}>${t.label} (${t.badge})</option>`
              )
              .join("")}
          </select>
        </label>

        <ul class="modal-specs">
          ${prod.specs.map((s) => `<li>${s}</li>`).join("")}
        </ul>

        <div style="display:flex; gap:10px; margin-top:6px;">
          <button type="button" class="btn btn-primary btn-full" id="modalAddQuoteBtn">Add Configuration to Quote List</button>
        </div>
      </div>
    `;

    document.getElementById("modalVariantSelect").addEventListener("change", (e) => {
      state.modalVariantIdx = parseInt(e.target.value, 10);
      renderModalContent();
    });

    document.getElementById("modalFinishSelect").addEventListener("change", (e) => {
      state.modalFinishKey = e.target.value;
      renderModalContent();
    });

    document.getElementById("modalAddQuoteBtn").addEventListener("click", () => {
      addQuoteItem({
        id: `${prod.id}-${variant.label}-${state.modalFinishKey}`,
        name: prod.name,
        variant: variant.label,
        finish: `${tier.label} (${tier.badge})`,
        price: computedPrice,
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

  // ---------- Quote List Slide-Over Drawer ----------
  function addQuoteItem(item) {
    const exists = state.quoteItems.find((x) => x.id === item.id);
    if (!exists) {
      state.quoteItems.push(item);
      saveQuoteItems();
      renderQuoteDrawer();
      showToast(`Added "${item.name}" to your Quote List`);
    } else {
      showToast(`"${item.name}" is already in your Quote List`);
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
      "Hello Utah Rustic Furniture by Bradley's Team,",
      "",
      "I would like an itemized quote & lead-time estimate for the following pieces:",
      ""
    ];
    state.quoteItems.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.name} — ${item.variant} | Finish: ${item.finish} | Est: ${
          item.price ? formatMoney(item.price) : "Quote on Request"
        }`
      );
    });
    lines.push("", "Delivery City / ZIP: [Please add]", "Preferred Phone / Contact: [Please add]");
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
          <h4>Your Quote List is Empty</h4>
          <p>Browse our handcrafted Utah collections and click <strong>+ Quote</strong> on any piece to build an itemized request for our Salt Lake City showroom team.</p>
        </div>
      `;
      if (totalEl) totalEl.textContent = "—";
      if (mailtoBtn) mailtoBtn.setAttribute("href", "mailto:Orders@UtahRusticFurniture.com?subject=Custom%20Furniture%20Quote%20Inquiry");
      return;
    }

    container.innerHTML = state.quoteItems
      .map(
        (item, idx) => `
      <div class="quote-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="quote-item-info">
          <h4>${item.name}</h4>
          <div class="quote-item-meta">${item.variant} · ${item.finish}</div>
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
        totalEl.textContent = `${formatMoney(pricedSum)} + Custom Items`;
      } else if (pricedSum > 0) {
        totalEl.textContent = `Est. ${formatMoney(pricedSum)}`;
      } else {
        totalEl.textContent = "Custom Quote";
      }
    }

    if (mailtoBtn) {
      const subject = encodeURIComponent("Itemized Furniture Quote Request — UtahRusticFurniture.com");
      const body = encodeURIComponent(buildQuotePlainText());
      mailtoBtn.setAttribute("href", `mailto:Orders@UtahRusticFurniture.com?subject=${subject}&body=${body}`);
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
        showToast("Add at least one piece to copy your quote list.");
        return;
      }
      try {
        await navigator.clipboard.writeText(txt);
        showToast("Itemized quote list copied to clipboard!");
      } catch {
        showToast("Use the Email Quote button to send directly.");
      }
    });

    // Organic mattress quote shortcut
    document.querySelector("[data-add-mattress-quote]")?.addEventListener("click", () => {
      addQuoteItem({
        id: "sleep-with-nature-organic",
        name: "Sleep with Nature™ Organic Mattress Consultation",
        variant: "Natural Latex / Organic Wool & Cotton",
        finish: "Showroom Sleep Specialist Fitting",
        price: null,
        image: "assets/images/mattress-organic.jpg"
      });
      openQuoteDrawer();
    });
  }

  // ---------- Finish Tier Explorer & Custom Build Form ----------
  function initCustomStudio() {
    const tierBtns = document.querySelectorAll("#finishTierSelector .finish-tier");
    const detailCopy = document.getElementById("finishDetailCopy");

    tierBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.classList.contains("is-active") ? "true" : "false");
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-tier");
        tierBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        if (detailCopy && finishTiers[key]) {
          detailCopy.textContent = finishTiers[key].detail;
        }
      });
    });

    const fileInput = document.getElementById("sketchFileInput");
    const fileLabel = document.getElementById("sketchFileLabel");
    fileInput?.addEventListener("change", () => {
      const name = fileInput.files?.[0]?.name;
      fileLabel.textContent = name
        ? `Attached: ${name}`
        : "Attach rough sketch or inspiration photo (optional)";
    });

    const form = document.getElementById("customQuoteForm");
    const successBox = document.getElementById("customQuoteSuccess");
    const summaryEl = document.getElementById("customQuoteSummary");
    const mailtoLink = document.getElementById("customMailtoLink");
    const copyBtn = document.getElementById("customCopyBtn");
    const resetBtn = document.getElementById("customResetBtn");
    let lastPreparedText = "";

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = fd.get("name");
      const contact = fd.get("contact");
      const pieceType = fd.get("pieceType");
      const wood = fd.get("wood");
      const notes = fd.get("notes") || "Please recommend dimensions and pricing.";
      const sketch = fileInput?.files?.[0]?.name;

      lastPreparedText = [
        `Name: ${name}`,
        `Contact: ${contact}`,
        `Piece Type: ${pieceType}`,
        `Wood / Style: ${wood}`,
        `Details & Dimensions: ${notes}`,
        sketch ? `Reference Sketch File (please attach): ${sketch}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      summaryEl.textContent = `Thank you, ${name}! Your custom ${pieceType} inquiry (${wood}) is ready to send to Orders@UtahRusticFurniture.com, or call Matt & our team directly at 801-484-1007.`;
      mailtoLink.setAttribute(
        "href",
        `mailto:Orders@UtahRusticFurniture.com?subject=${encodeURIComponent(
          `Custom Build Quote — ${pieceType}`
        )}&body=${encodeURIComponent(lastPreparedText)}`
      );

      form.hidden = true;
      successBox.hidden = false;
      showToast("Custom quote request prepared!");
    });

    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(lastPreparedText);
        showToast("Custom quote details copied!");
      } catch {
        showToast("Click Open in Email App to send.");
      }
    });

    resetBtn?.addEventListener("click", () => {
      form.reset();
      fileLabel.textContent = "Attach rough sketch or inspiration photo (optional)";
      successBox.hidden = true;
      form.hidden = false;
    });
  }

  // ---------- Delivery & Freight Estimator ----------
  function updateShippingEstimate() {
    const labelEl = document.getElementById("shipResultLabel");
    const noteEl = document.getElementById("shipResultNote");
    const priceEl = document.getElementById("shipResultPrice");

    if (state.shipMode === "local") {
      const val = document.getElementById("localZoneSelect").value;
      const [baseStr, label, note] = val.split("|");
      let total = parseInt(baseStr, 10);
      const extras = [];
      if (document.getElementById("optSetup").checked) {
        total += 10;
        extras.push("Setup from $10");
      }
      if (document.getElementById("optMattressRemoval").checked) {
        total += 20;
        extras.push("Mattress removal $20");
      }
      const plus = baseStr === "199" ? "+" : "";
      labelEl.textContent = label;
      noteEl.textContent = extras.length ? `${note} · Includes ${extras.join(" + ")}` : note;
      priceEl.textContent = `${formatMoney(total)}${plus}`;
    } else if (state.shipMode === "longhaul") {
      const miles = parseInt(document.getElementById("longhaulMiles").value, 10);
      document.getElementById("longhaulMilesReadout").textContent = `${miles} mi`;
      labelEl.textContent = `Two-Man Dedicated Truck (${miles} mi one-way)`;
      noteEl.textContent = "Direct Bradley’s crew at $5/mile one-way from Salt Lake City";
      priceEl.textContent = formatMoney(miles * 5);
    } else {
      const val = document.getElementById("freightSizeSelect").value;
      const [baseStr, label, note] = val.split("|");
      labelEl.textContent = label;
      noteEl.textContent = `${note} · No Utah sales tax out-of-state`;
      priceEl.textContent = `${formatMoney(parseInt(baseStr, 10))}+`;
    }
  }

  function initShippingCalc() {
    const tabs = document.querySelectorAll(".calc-tab");
    const panels = {
      local: document.getElementById("shipPanelLocal"),
      longhaul: document.getElementById("shipPanelLonghaul"),
      freight: document.getElementById("shipPanelFreight")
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

    ["localZoneSelect", "optSetup", "optMattressRemoval", "longhaulMiles", "freightSizeSelect"].forEach(
      (id) => {
        document.getElementById(id)?.addEventListener("input", updateShippingEstimate);
        document.getElementById(id)?.addEventListener("change", updateShippingEstimate);
      }
    );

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
  initCustomStudio();
  initShippingCalc();
})();
