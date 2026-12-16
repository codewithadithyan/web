(() => {
  const root = document.body.getAttribute("data-root") || "./";
  const waNumber = window.NEXUS_WHATSAPP_NUMBER || "917306387009";

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function contactLink(programTitle) {
    return `${root}contact/index.html?program=${encodeURIComponent(programTitle)}#register`;
  }

  function waLink(message) {
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  }

  // 1. Render 10-Program Preview Grid on Home Page
  const homeProgramsEl = document.getElementById("homeProgramsPreview");
  const programs = Array.isArray(window.NEXUS_PROGRAMS) ? window.NEXUS_PROGRAMS : [];
  if (homeProgramsEl && programs.length) {
    homeProgramsEl.innerHTML = programs
      .map(
        (p) => `
        <a href="${root}programs/index.html#${escapeHtml(p.slug)}" class="glass glass-hover card-pad program-card ${p.flagship ? "is-flagship" : ""}">
          <div>
            <div class="news-meta">
              <span class="program-num">${escapeHtml(p.number)}</span>
              <span class="tag-badge">${escapeHtml(p.badge)}</span>
            </div>
            <h3 style="margin:0.75rem 0 0;font-size:1.15rem;font-weight:800;line-height:1.3;">${escapeHtml(p.title)}</h3>
            <p class="text-muted" style="margin:0.5rem 0 0;font-size:0.9rem;">${escapeHtml(p.summary)}</p>
          </div>
          <div class="program-footer">
            <span class="link-arrow" style="font-size:0.86rem;">View Modules &rarr;</span>
            <span class="text-muted" style="font-size:0.78rem;font-weight:600;">${p.items.length} ${p.items.length === 1 ? "focus" : "modules"}</span>
          </div>
        </a>
      `
      )
      .join("");
  }

  // 2. Render Full Filterable 10-Program Catalog on /programs/index.html (No per-program subpages)
  const catalogEl = document.getElementById("programsCatalog");
  if (catalogEl && programs.length) {
    const filterButtons = document.querySelectorAll("[data-program-filter]");
    const searchInput = document.getElementById("programsSearch");
    const countEl = document.getElementById("programsCount");
    let activeGroup = "all";
    let searchTerm = "";

    function renderCatalog() {
      const filtered = programs.filter((p) => {
        const matchesGroup = activeGroup === "all" || p.group === activeGroup;
        if (!matchesGroup) return false;
        if (!searchTerm) return true;
        const hay = `${p.title} ${p.summary} ${p.badge} ${p.items.join(" ")}`.toLowerCase();
        return hay.includes(searchTerm);
      });

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${programs.length} programs`;
      }

      catalogEl.innerHTML = filtered.length
        ? filtered
            .map(
              (p) => `
              <article id="${escapeHtml(p.slug)}" class="glass glass-hover card-pad program-card ${p.flagship ? "is-flagship" : ""}">
                <div>
                  <div class="news-meta">
                    <span class="program-num">${escapeHtml(p.number)}</span>
                    <span class="tag-badge">${escapeHtml(p.badge)}</span>
                  </div>
                  <h2 style="margin:0.85rem 0 0;font-size:1.35rem;font-weight:800;line-height:1.25;">${escapeHtml(p.title)}</h2>
                  <p class="text-muted" style="margin:0.55rem 0 0;font-size:0.94rem;">${escapeHtml(p.summary)}</p>
                  <ul class="bullet-list">
                    ${p.items.map((item) => `<li><span class="bullet-dot"></span><span>${escapeHtml(item)}</span></li>`).join("")}
                  </ul>
                </div>
                <div class="program-footer">
                  <a href="${contactLink(p.title)}" class="btn-primary btn-sm ripple">Register / Enquire &rarr;</a>
                  <a href="${waLink(`Hello NEXUS Academy, I would like details about: ${p.title}`)}" target="_blank" rel="noopener noreferrer" class="link-arrow" style="font-size:0.86rem;">WhatsApp Enquiry</a>
                </div>
              </article>
            `
            )
            .join("")
        : `<div class="glass card-pad" style="grid-column:1/-1;text-align:center;"><p style="margin:0;font-weight:700;">No matching programs found</p><p class="text-muted" style="margin:0.35rem 0 0;">Try clearing your search or choosing another category.</p></div>`;
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGroup = btn.getAttribute("data-program-filter") || "all";
        filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderCatalog();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value.trim().toLowerCase();
        renderCatalog();
      });
    }

    renderCatalog();
  }

  // 3. Render Team & Trainers
  const teamEl = document.getElementById("teamGrid");
  const team = Array.isArray(window.NEXUS_TEAM) ? window.NEXUS_TEAM : [];
  if (teamEl && team.length) {
    teamEl.innerHTML = team
      .map(
        (m) => `
        <article class="glass glass-hover card-pad">
          <div class="team-avatar" aria-hidden="true">${escapeHtml(m.initials)}</div>
          <h3 style="margin:0;font-size:1.12rem;font-weight:800;">${escapeHtml(m.name)}</h3>
          <p class="team-role">${escapeHtml(m.role)}</p>
          <p class="text-muted" style="margin:0.65rem 0 0;font-size:0.9rem;">${escapeHtml(m.bio)}</p>
        </article>
      `
      )
      .join("");
  }

  // 4. Render Institutional Partnerships
  const partnersEl = document.getElementById("partnersGrid");
  const partners = Array.isArray(window.NEXUS_PARTNERS) ? window.NEXUS_PARTNERS : [];
  if (partnersEl && partners.length) {
    partnersEl.innerHTML = partners
      .map(
        (pt) => `
        <article class="glass glass-hover partner-card">
          <span class="partner-type">${escapeHtml(pt.type)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:800;">${escapeHtml(pt.title)}</h3>
          <p class="text-muted" style="margin:0;font-size:0.88rem;">${escapeHtml(pt.description)}</p>
        </article>
      `
      )
      .join("");
  }

  // 5. Render Testimonials
  const testimonialsEl = document.getElementById("testimonialsGrid");
  const testimonials = Array.isArray(window.NEXUS_TESTIMONIALS) ? window.NEXUS_TESTIMONIALS : [];
  if (testimonialsEl && testimonials.length) {
    testimonialsEl.innerHTML = testimonials
      .map(
        (t) => `
        <article class="glass glass-hover card-pad testimonial-card">
          <div>
            <div class="quote-mark" aria-hidden="true">&ldquo;</div>
            <blockquote class="testimonial-quote">${escapeHtml(t.quote)}</blockquote>
          </div>
          <div class="testimonial-author">
            <strong>${escapeHtml(t.author)}</strong>
            <span>${escapeHtml(t.org)}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 6. Render Careers
  const careersEl = document.getElementById("careersGrid");
  const careers = Array.isArray(window.NEXUS_CAREERS) ? window.NEXUS_CAREERS : [];
  if (careersEl && careers.length) {
    careersEl.innerHTML = careers
      .map(
        (c) => `
        <article class="glass glass-hover card-pad career-card">
          <div>
            <div class="news-meta">
              <span class="tag-badge">${escapeHtml(c.type)}</span>
              <span class="text-muted" style="font-size:0.78rem;font-weight:600;">${escapeHtml(c.location)}</span>
            </div>
            <h3 style="margin:0.55rem 0 0;font-size:1.15rem;font-weight:800;">${escapeHtml(c.title)}</h3>
            <p class="text-muted" style="margin:0.5rem 0 0;font-size:0.9rem;">${escapeHtml(c.summary)}</p>
          </div>
          <div>
            <a href="${contactLink(`Career: ${c.title}`)}" class="btn-outline btn-sm">Apply / Enquire &rarr;</a>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 7. Wire up Registration / Enquiry WhatsApp Sender
  const waSendBtn = document.getElementById("whatsappFormBtn");
  const form = document.getElementById("enquiryForm");
  if (waSendBtn && form) {
    waSendBtn.addEventListener("click", () => {
      const name = (form.querySelector('[name="name"]') || {}).value || "";
      const email = (form.querySelector('[name="email"]') || {}).value || "";
      const phone = (form.querySelector('[name="phone"]') || {}).value || "";
      const inquiryType = (form.querySelector('[name="inquiry_type"]') || {}).value || "General Enquiry";
      const program = (form.querySelector('[name="program"]') || {}).value || "Not specified";
      const orgType = (form.querySelector('[name="organization_type"]') || {}).value || "Not specified";
      const message = (form.querySelector('[name="message"]') || {}).value || "";

      const lines = [
        "Hello NEXUS Academy,",
        `Enquiry Type: ${inquiryType}`,
        `Program / Service: ${program}`,
        `Category: ${orgType}`,
        name ? `Name: ${name}` : "",
        phone ? `Phone: ${phone}` : "",
        email ? `Email: ${email}` : "",
        message ? `Message: ${message}` : ""
      ].filter(Boolean);

      window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }
})();
