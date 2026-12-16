(() => {
  const items = Array.isArray(window.NEXUS_UPDATES) ? window.NEXUS_UPDATES : [];
  const root = document.body.getAttribute("data-root") || "./";

  const newsListEl = document.getElementById("newsList");
  const eventsListEl = document.getElementById("eventsList");
  if (!newsListEl || !eventsListEl) return;

  const newsCountEl = document.getElementById("newsCount");
  const eventsCountEl = document.getElementById("eventsCount");
  const filterButtons = document.querySelectorAll("[data-updates-filter]");
  const searchInput = document.getElementById("updatesSearch");

  // Ticker elements
  const tickerTextBtn = document.getElementById("tickerText");
  const tickerPrevBtn = document.getElementById("tickerPrev");
  const tickerNextBtn = document.getElementById("tickerNext");

  // Bulletin modal elements
  const modal = document.getElementById("updateModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalDate = document.getElementById("modalDate");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalBody = document.getElementById("modalBody");
  const modalCta = document.getElementById("modalCta");
  const modalClose = document.getElementById("modalClose");

  let activeFilter = "all";
  let searchTerm = "";
  let tickerIndex = 0;
  let tickerTimer = null;

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function resolveHref(href) {
    if (!href) return "";
    if (/^(https?:|mailto:|tel:|#)/i.test(href)) return href;
    return `${root}${href.replace(/^\/+/, "")}`;
  }

  function openBulletin(item) {
    if (!modal || !item) return;
    if (modalBadge) modalBadge.textContent = item.badge || item.category;
    if (modalDate) modalDate.textContent = item.date || "";
    if (modalTitle) modalTitle.textContent = item.title || "";
    if (modalBody) modalBody.textContent = item.details || item.summary || "";

    if (modalMeta) {
      const metaParts = [];
      if (item.time) metaParts.push(item.time);
      if (item.location) metaParts.push(item.location);
      modalMeta.textContent = metaParts.join(" · ");
      modalMeta.classList.toggle("hidden", metaParts.length === 0);
    }

    if (modalCta) {
      const href = resolveHref(item.ctaHref);
      if (href && item.ctaText) {
        modalCta.href = href;
        modalCta.textContent = item.ctaText;
        const isPdf = href.toLowerCase().endsWith(".pdf");
        if (isPdf || /^https?:/i.test(href)) {
          modalCta.setAttribute("target", "_blank");
          modalCta.setAttribute("rel", "noopener noreferrer");
        } else {
          modalCta.removeAttribute("target");
          modalCta.removeAttribute("rel");
        }
        modalCta.classList.remove("hidden");
      } else {
        modalCta.classList.add("hidden");
      }
    }

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeBulletin() {
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  if (modalClose) modalClose.addEventListener("click", closeBulletin);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeBulletin();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
      closeBulletin();
    }
  });

  // Live announcement ticker
  const tickerItems = items.filter((i) => i.featured);
  const tickerPool = tickerItems.length ? tickerItems : items;

  function renderTicker() {
    if (!tickerTextBtn || !tickerPool.length) return;
    const current = tickerPool[tickerIndex % tickerPool.length];
    tickerTextBtn.textContent = `${current.badge}: ${current.title} (${current.date})`;
    tickerTextBtn.onclick = () => openBulletin(current);
  }

  function stepTicker(delta) {
    if (!tickerPool.length) return;
    tickerIndex = (tickerIndex + delta + tickerPool.length) % tickerPool.length;
    renderTicker();
  }

  if (tickerPrevBtn) tickerPrevBtn.addEventListener("click", () => stepTicker(-1));
  if (tickerNextBtn) tickerNextBtn.addEventListener("click", () => stepTicker(1));

  if (tickerPool.length > 1) {
    tickerTimer = setInterval(() => stepTicker(1), 5000);
    const bar = tickerTextBtn && tickerTextBtn.closest(".ticker-bar");
    if (bar) {
      bar.addEventListener("mouseenter", () => clearInterval(tickerTimer));
      bar.addEventListener("mouseleave", () => {
        clearInterval(tickerTimer);
        tickerTimer = setInterval(() => stepTicker(1), 5000);
      });
    }
  }
  renderTicker();

  function matchesSearch(item) {
    if (!searchTerm) return true;
    const hay = `${item.title} ${item.summary} ${item.details || ""} ${item.location || ""} ${item.badge || ""}`.toLowerCase();
    return hay.includes(searchTerm);
  }

  function renderUpdates() {
    const filtered = items.filter((item) => {
      if (!matchesSearch(item)) return false;
      if (activeFilter === "news") return item.category === "news" || item.category === "workshop";
      if (activeFilter === "events") return item.category === "event" || item.category === "workshop";
      return true;
    });

    const newsItems = filtered.filter((i) => i.category === "news" || (activeFilter !== "events" && i.category === "workshop"));
    const eventItems = filtered.filter((i) => i.category === "event" || (activeFilter === "events" && i.category === "workshop") || (activeFilter === "all" && i.category === "workshop"));

    if (newsCountEl) newsCountEl.textContent = `${newsItems.length} ${newsItems.length === 1 ? "notice" : "notices"}`;
    if (eventsCountEl) eventsCountEl.textContent = `${eventItems.length} ${eventItems.length === 1 ? "event" : "events"}`;

    newsListEl.innerHTML = newsItems.length
      ? newsItems
          .map((item) => {
            const href = resolveHref(item.ctaHref);
            const isExternal = href.toLowerCase().endsWith(".pdf") || /^https?:/i.test(href);
            return `
              <article class="news-item ${item.featured ? "is-featured" : ""}">
                <div class="news-meta">
                  <span class="tag-badge">${escapeHtml(item.badge || "News")}</span>
                  <time class="text-muted" style="font-size:0.78rem;font-weight:600;">${escapeHtml(item.date)}</time>
                </div>
                <h4 class="news-title">${escapeHtml(item.title)}</h4>
                <p class="news-summary">${escapeHtml(item.summary)}</p>
                <div class="news-actions">
                  <button type="button" class="text-action-btn" data-read-id="${escapeHtml(item.id)}">
                    Read Bulletin &rarr;
                  </button>
                  ${
                    href && item.ctaText
                      ? `<a href="${escapeHtml(href)}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ""} class="text-action-btn">${escapeHtml(item.ctaText)}</a>`
                      : ""
                  }
                </div>
              </article>
            `;
          })
          .join("")
      : `<p class="text-muted" style="margin:0;">No news or announcements match your filter.</p>`;

    eventsListEl.innerHTML = eventItems.length
      ? eventItems
          .map((item) => {
            const href = resolveHref(item.ctaHref);
            const isExternal = href.toLowerCase().endsWith(".pdf") || /^https?:/i.test(href);
            const metaLine = [item.time, item.location].filter(Boolean).join(" · ");
            return `
              <article class="event-row">
                <div class="date-box" aria-hidden="true">
                  <span class="date-box-month">${escapeHtml(item.month || "SOON")}</span>
                  <span class="date-box-day">${escapeHtml(item.day || "--")}</span>
                </div>
                <div class="event-body">
                  <span class="tag-badge" style="margin-bottom:0.35rem;">${escapeHtml(item.badge || "Event")}</span>
                  <h4 class="event-title">${escapeHtml(item.title)}</h4>
                  ${metaLine ? `<p class="event-meta">${escapeHtml(metaLine)}</p>` : ""}
                  <div class="news-actions" style="margin-top:0.5rem;">
                    <button type="button" class="text-action-btn" data-read-id="${escapeHtml(item.id)}">Details</button>
                    ${
                      href && item.ctaText
                        ? `<a href="${escapeHtml(href)}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ""} class="text-action-btn">${escapeHtml(item.ctaText)} &rarr;</a>`
                        : ""
                    }
                  </div>
                </div>
              </article>
            `;
          })
          .join("")
      : `<p class="text-muted" style="margin:0;">No upcoming events match your filter.</p>`;

    document.querySelectorAll("[data-read-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-read-id");
        const found = items.find((it) => it.id === id);
        if (found) openBulletin(found);
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-updates-filter") || "all";
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderUpdates();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value.trim().toLowerCase();
      renderUpdates();
    });
  }

  renderUpdates();
})();
