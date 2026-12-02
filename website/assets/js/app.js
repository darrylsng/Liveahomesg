(() => {
  "use strict";

  const S = window.SITE || {};
  const C = S.config || {};
  const TZ = "Asia/Singapore";
  const now = new Date();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ─────────── Helpers ─────────── */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (d, opts) => new Intl.DateTimeFormat("en-SG", { timeZone: TZ, ...opts }).format(new Date(d));
  const fmtDate = (d) => fmt(d, { day: "numeric", month: "short", year: "numeric" });
  const fmtDay = (d) => fmt(d, { day: "numeric" });
  const fmtMon = (d) => fmt(d, { month: "short" });
  const fmtTime = (d) => fmt(d, { hour: "numeric", minute: "2-digit" }).replace(" ", " ");
  const fmtWeekday = (d) => fmt(d, { weekday: "short" });
  const monthKey = (d) => { const p = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit" }).formatToParts(new Date(d)); return `${p.find((x) => x.type === "year").value}-${p.find((x) => x.type === "month").value}`; };
  const monthLabel = (d) => fmt(d, { month: "long", year: "numeric" });
  const daysUntil = (d) => Math.ceil((new Date(d) - now) / 86400000);
  const sample = (item) => (item && item.sample ? ' <span class="tag-sample">Sample</span>' : "");
  const isUrl = (u) => typeof u === "string" && /^https?:\/\//i.test(u);
  const ytId = (url) => {
    if (!url) return "";
    const m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : /^[\w-]{11}$/.test(url) ? url : "";
  };
  const icon = {
    play: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="currentColor"/></svg>',
    home: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 30 32 10l24 20M16 54V27M48 54V27M16 54h32M26 54V40h12v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    tower: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 56V10h20v46M38 56V24h12v32M10 56h46M24 18h8M24 26h8M24 34h8M24 42h8M43 32h3M43 40h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    block: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 56V14h40v42M8 56h48M20 22h6M38 22h6M20 32h6M38 32h6M20 42h6M38 42h6M28 56V48h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  };
  const stars = (n) => `<span class="stars" aria-hidden="true">${icon.star.repeat(Math.round(n))}</span>`;

  /* ─────────── Interest options (shared by form + CTAs) ─────────── */
  const upcomingClasses = (S.masterclasses || []).filter((m) => new Date(m.date) > now).sort((a, b) => new Date(a.date) - new Date(b.date));
  const interestValue = {
    launch: (l) => `Showflat preview — ${l.name}`,
    listing: (l) => `Viewing — ${l.title}, ${l.area}`,
    masterclass: (m) => `Masterclass — ${m.title} (${fmtDate(m.date)})`,
  };

  /* ─────────── Up next (hero) ─────────── */
  function renderUpNext() {
    const host = $("[data-upnext]");
    if (!host) return;
    const items = [];
    const launchEvents = (S.launches || []).flatMap((l) => [
      { kind: "Showflat preview", date: l.previewDate, name: l.name, meta: `${l.area} · ${l.district}`, href: "#launches", sample: l.sample },
      { kind: "Launch day", date: l.launchDate, name: l.name, meta: `${l.area} · ${l.district}`, href: "#launches", sample: l.sample },
    ]).filter((e) => e.date && new Date(e.date) > now).sort((a, b) => new Date(a.date) - new Date(b.date));
    if (launchEvents[0]) items.push(launchEvents[0]);
    const mc = upcomingClasses[0];
    if (mc) items.push({ kind: "Masterclass", date: mc.date, name: mc.title, meta: `${fmtWeekday(mc.date)} ${fmtTime(mc.date)} · ${mc.format}`, href: "#events", sample: mc.sample });
    if (!items.length) return;
    host.innerHTML = items.map((e) => {
      const d = daysUntil(e.date);
      const when = d <= 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d} days`;
      return `<a class="upnext-item" href="${e.href}">
        <span class="upnext-date"><b>${fmtDay(e.date)}</b><span>${fmtMon(e.date)}</span></span>
        <span><span class="upnext-kind">${esc(e.kind)} · ${when}</span><br>
        <span class="upnext-name">${esc(e.name)}</span>${sample(e)}<br>
        <span class="upnext-meta">${esc(e.meta)}</span></span>
      </a>`;
    }).join("");
  }

  /* ─────────── Listings ─────────── */
  const listingFilter = { deal: "all", type: "all" };
  function renderListings() {
    const host = $("[data-listings]");
    if (!host) return;
    const list = (S.listings || []).filter((l) => (listingFilter.deal === "all" || l.deal === listingFilter.deal) && (listingFilter.type === "all" || l.type === listingFilter.type));
    const count = $("[data-listing-count]");
    if (count) count.textContent = `${list.length} listing${list.length === 1 ? "" : "s"} shown`;
    if (!list.length) {
      host.innerHTML = `<li class="empty">No listings match these filters right now. <a href="#register">Tell us what you're looking for</a> and we'll keep watch.</li>`;
      return;
    }
    host.innerHTML = list.map((l) => {
      const ico = l.type === "Landed" ? icon.home : l.type === "HDB" ? icon.block : icon.tower;
      const media = l.image
        ? `<img src="${esc(l.image)}" alt="${esc(l.title)} in ${esc(l.area)}" loading="lazy" width="800" height="600">`
        : `${ico}<span class="ph-label">Photos on request</span>`;
      return `<li class="listing reveal">
        <div class="listing-media">${media}
          <div class="listing-badges"><span class="badge ${l.deal === "Rent" ? "" : "badge-gold"}">For ${l.deal === "Rent" ? "rent" : "sale"}</span><span class="badge">${esc(l.type)}</span></div>
        </div>
        <div class="listing-body">
          <p class="listing-loc">${esc(l.area)} · ${esc(l.district)}${sample(l)}</p>
          <h3 class="listing-title">${esc(l.title)}</h3>
          <p class="listing-price">${esc(l.price)}</p>
          <ul class="listing-specs">
            <li>${esc(l.beds)} bed</li><li>${esc(l.baths)} bath</li><li>${esc(l.size)}</li><li>${esc(l.tenure)}</li>
          </ul>
        </div>
        <div class="listing-foot"><a class="btn btn-outline btn-block" href="#register" data-interest="${esc(interestValue.listing(l))}">Arrange a viewing<span class="sr-only"> — ${esc(l.title)}, ${esc(l.area)}</span></a></div>
      </li>`;
    }).join("");
    observeReveals(host);
  }
  $$("[data-filter-group]").forEach((group) => {
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-value]");
      if (!btn) return;
      $$("button", group).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      listingFilter[group.dataset.filterGroup] = btn.dataset.value;
      renderListings();
    });
  });

  /* ─────────── Launches ─────────── */
  function launchStatus(l) {
    const p = new Date(l.previewDate), la = new Date(l.launchDate);
    if (now < p) { const d = daysUntil(p); return { state: "soon", text: d <= 1 ? "Preview opens tomorrow" : `Preview opens in ${d} days` }; }
    if (now < la) { const d = daysUntil(la); return { state: "live", text: `Previewing now · launch in ${d} day${d === 1 ? "" : "s"}` }; }
    return { state: "launched", text: "Launched — sales open" };
  }
  const levelText = { low: "Low", moderate: "Moderate", elevated: "Elevated" };
  function renderLaunches() {
    const host = $("[data-launches]");
    if (!host) return;
    const list = (S.launches || []).slice().sort((a, b) => new Date(a.launchDate) - new Date(b.launchDate));
    host.innerHTML = list.map((l) => {
      const st = launchStatus(l);
      const risks = (l.risks || []).map((r) => `<li class="risk-item">
          <div class="risk-item-head"><span>${esc(r.label)}</span><span class="risk-pill" data-level="${esc(r.level)}"><span class="risk-dots" aria-hidden="true"><i></i><i></i><i></i></span>${levelText[r.level] || esc(r.level)}<span class="sr-only"> risk</span></span></div>
          <p>${esc(r.note)}</p></li>`).join("");
      const ebook = l.ebookUrl
        ? `<a class="btn btn-outline-gold" href="${esc(l.ebookUrl)}" download>${icon.download} Download the ebook<span class="sr-only"> for ${esc(l.name)} (PDF)</span></a>`
        : `<span class="btn btn-outline-gold" aria-disabled="true">Ebook coming soon</span>`;
      return `<li class="launch reveal">
        <div class="launch-when">
          <span class="launch-status" data-state="${st.state}">${esc(st.text)}</span>
          <dl class="launch-dates">
            <div><dt>Showflat preview</dt><dd>${fmtDate(l.previewDate)}</dd></div>
            <div><dt>Launch date</dt><dd>${fmtDate(l.launchDate)}</dd></div>
          </dl>
        </div>
        <div class="launch-body">
          <div>
            <h3 class="launch-name">${esc(l.name)}${sample(l)}</h3>
            <p class="launch-loc">${esc(l.area)} · ${esc(l.district)}</p>
          </div>
          <ul class="launch-facts"><li>${esc(l.tenure)}</li><li>${esc(l.units)}</li><li>${esc(l.mix)}</li></ul>
          <p class="launch-summary">${esc(l.summary)}</p>
          <div>
            <h4 class="sr-only">Risk markers for ${esc(l.name)}</h4>
            <ul class="risk-grid">${risks}</ul>
          </div>
          <div class="launch-actions">
            ${st.state === "launched" ? `<a class="btn btn-gold" href="#register" data-interest="${esc(interestValue.launch(l))}">Enquire about units</a>` : `<a class="btn btn-gold" href="#register" data-interest="${esc(interestValue.launch(l))}">Register for the preview<span class="sr-only"> of ${esc(l.name)}</span></a>`}
            ${ebook}
          </div>
        </div>
      </li>`;
    }).join("");
    observeReveals(host);
  }

  /* ─────────── Register form ─────────── */
  const form = $("[data-register-form]");
  function populateForm() {
    const sel = $("[data-interest-select]");
    const mcSel = $("[data-mc-select]");
    const group = (label, opts) => opts.length ? `<optgroup label="${esc(label)}">${opts.map((o) => `<option>${esc(o)}</option>`).join("")}</optgroup>` : "";
    const launches = (S.launches || []).map(interestValue.launch);
    sel.insertAdjacentHTML("beforeend",
      group("Showflat previews", launches) +
      group("Listing viewings", (S.listings || []).map(interestValue.listing)) +
      group("Masterclasses", upcomingClasses.map(interestValue.masterclass)) +
      group("Something else", ["Selling my home", "A one-to-one planning review", "General enquiry"]));
    mcSel.innerHTML = upcomingClasses.length
      ? upcomingClasses.map((m) => `<option>${esc(interestValue.masterclass(m))}</option>`).join("")
      : "<option>Next available session</option>";
  }
  function setInterest(value) {
    const sel = $("[data-interest-select]");
    if (!sel || !value) return;
    const opt = Array.from(sel.options).find((o) => o.value === value);
    if (opt) { sel.value = value; clearError("interest"); }
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-interest]");
    if (!a) return;
    setInterest(a.dataset.interest);
    // Focus the first field after the scroll so keyboard users land in the form
    setTimeout(() => $("#f-name")?.focus({ preventScroll: true }), reduceMotion ? 0 : 600);
  });

  const optin = $("[data-mc-optin]");
  optin?.addEventListener("change", () => { $("[data-mc-wrap]").hidden = !optin.checked; });

  function showError(name, msg) {
    const p = $(`[data-error-for="${name}"]`);
    const input = form.elements[name];
    if (p) p.textContent = msg;
    if (input && input.setAttribute) input.setAttribute("aria-invalid", "true");
  }
  function clearError(name) {
    const p = $(`[data-error-for="${name}"]`);
    const input = form?.elements[name];
    if (p) p.textContent = "";
    if (input && input.removeAttribute) input.removeAttribute("aria-invalid");
  }
  function validateField(n) {
    const errs = validate(true).errors;
    errs[n] ? showError(n, errs[n]) : clearError(n);
  }
  function validate(silent) {
    const v = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    if (!v.name || v.name.trim().length < 2) errors.name = "Please enter your full name.";
    const mobile = (v.mobile || "").replace(/[\s-]/g, "").replace(/^\+?65/, "");
    if (!/^[3689]\d{7}$/.test(mobile)) errors.mobile = "Enter an 8-digit Singapore number, e.g. 9123 4567.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email || "")) errors.email = "Enter a valid email address, e.g. name@example.com.";
    if (!v.interest) errors.interest = "Choose what you'd like to register for.";
    if (!v.consent) errors.consent = "Please confirm we may contact you about your enquiry.";
    if (!silent) ["name", "mobile", "email", "interest", "consent"].forEach((n) => (errors[n] ? showError(n, errors[n]) : clearError(n)));
    return { errors, ok: !Object.keys(errors).length, first: Object.keys(errors)[0], data: { ...v, mobile: mobile ? `+65 ${mobile}` : "" } };
  }
  ["name", "mobile", "email", "interest", "consent"].forEach((n) => {
    // Re-check while typing so errors clear before blur (avoids layout jumps under the pointer)
    const el = form?.elements[n];
    el?.addEventListener(el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input", () => { if (el.getAttribute("aria-invalid")) validateField(n); });
  });

  function setStatus(state, html) {
    const s = $("[data-form-status]");
    s.dataset.state = state;
    s.innerHTML = html;
  }
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { ok, first, data } = validate();
    if (!ok) { form.elements[first]?.focus(); setStatus("error", "Please check the highlighted fields."); return; }
    const payload = {
      name: data.name.trim(), mobile: data.mobile, email: data.email.trim(), interest: data.interest,
      preferredTime: data.slot, masterclass: data.masterclassOptIn ? data.masterclass : "", source: location.href,
    };
    const summary = [
      `Hi ${C.brand || "team"}, I'd like to register.`,
      `Name: ${payload.name}`, `Mobile: ${payload.mobile}`, `Email: ${payload.email}`,
      `Interest: ${payload.interest}`, `Preferred time: ${payload.preferredTime}`,
      payload.masterclass ? `Masterclass seat: ${payload.masterclass}` : "",
    ].filter(Boolean).join("\n");
    const btn = $("[data-submit]");

    if (C.formEndpoint) {
      btn.dataset.loading = "true"; btn.disabled = true; btn.textContent = "Sending…";
      setStatus("info", "Sending your registration…");
      try {
        const res = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(String(res.status));
        form.reset(); $("[data-mc-wrap]").hidden = true;
        setStatus("success", `<strong>Thank you, ${esc(payload.name.split(" ")[0])}.</strong> We've received your registration and will confirm your slot personally.`);
      } catch {
        setStatus("error", "We couldn't send your registration just now. Please try again in a moment" + (C.whatsapp ? `, or <a href="https://wa.me/${esc(C.whatsapp)}?text=${encodeURIComponent(summary)}" target="_blank" rel="noopener">message us on WhatsApp</a>.` : "."));
      } finally {
        btn.dataset.loading = "false"; btn.disabled = false; btn.textContent = "Register my interest";
      }
      return;
    }
    if (C.whatsapp) {
      const url = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(summary)}`;
      const win = window.open(url, "_blank", "noopener");
      setStatus("info", win
        ? "We've opened WhatsApp with your details filled in. <strong>Tap send</strong> to complete your registration."
        : `Your browser blocked the new window. <a href="${esc(url)}" target="_blank" rel="noopener">Open WhatsApp to send your registration</a>.`);
      return;
    }
    if (C.email) {
      const url = `mailto:${C.email}?subject=${encodeURIComponent("Registration: " + payload.interest)}&body=${encodeURIComponent(summary)}`;
      location.href = url;
      setStatus("info", `Your email app should open with the details filled in — <strong>press send</strong> to complete your registration. If nothing opened, <a href="${esc(url)}">try again</a>.`);
      return;
    }
    setStatus("error", "Online registration isn't connected yet, so your details have <strong>not</strong> been sent. (Site owner: add a form endpoint, WhatsApp number or email in <code>assets/js/data.js</code>.)");
  });

  /* ─────────── Tabs (ARIA, roving tabindex) ─────────── */
  function wireTabs(tablist, onSelect) {
    const tabs = $$('[role="tab"]', tablist);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
      onSelect && onSelect(tab);
    };
    tablist.addEventListener("click", (e) => { const t = e.target.closest('[role="tab"]'); if (t) select(t); });
    tablist.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      let n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); select(tabs[n], true); }
    });
    return select;
  }

  /* ─────────── Masterclass schedule ─────────── */
  function renderSchedule() {
    const tabsHost = $("[data-month-tabs]");
    const panelsHost = $("[data-month-panels]");
    if (!tabsHost) return;
    // Show from the current month onwards; sessions earlier this month stay visible as "Ended"
    const thisMonth = monthKey(now);
    const sessions = (S.masterclasses || []).filter((m) => monthKey(m.date) >= thisMonth).sort((a, b) => new Date(a.date) - new Date(b.date));
    const months = [...new Set(sessions.map((m) => monthKey(m.date)))];
    if (!months.length) {
      panelsHost.innerHTML = `<p class="empty">The next masterclass dates are being finalised. <a href="#register">Register your interest</a> and we'll tell you first.</p>`;
      return;
    }
    tabsHost.innerHTML = months.map((k, i) => {
      const d = sessions.find((m) => monthKey(m.date) === k).date;
      return `<button class="tab" role="tab" id="mtab-${k}" aria-controls="mpanel-${k}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ""}>${monthLabel(d)}</button>`;
    }).join("");
    panelsHost.innerHTML = months.map((k, i) => {
      const rows = sessions.filter((m) => monthKey(m.date) === k).map((m) => {
        const ended = new Date(m.date) < now;
        const end = new Date(new Date(m.date).getTime() + (m.minutes || 90) * 60000);
        return `<li class="session${ended ? " session-ended" : ""}">
          <span class="session-date"><b>${fmtDay(m.date)}</b><span>${fmtWeekday(m.date)}</span></span>
          <div>
            <p class="session-topic">${esc(m.topic)}${sample(m)}</p>
            <h3 class="session-title">${esc(m.title)}</h3>
            <p class="session-meta">${fmtTime(m.date)} – ${fmtTime(end)} · ${esc(m.format)} · ${esc(m.venue)}</p>
          </div>
          <div class="session-cta">${ended
            ? `<span class="btn btn-outline" aria-disabled="true">Session ended</span>`
            : `<a class="btn btn-navy" href="#register" data-interest="${esc(interestValue.masterclass(m))}">Reserve a seat<span class="sr-only"> — ${esc(m.title)}</span></a>`}</div>
        </li>`;
      }).join("");
      return `<div class="tab-panel" role="tabpanel" id="mpanel-${k}" aria-labelledby="mtab-${k}" tabindex="0" ${i ? "hidden" : ""}><ul class="session-list" role="list">${rows}</ul></div>`;
    }).join("");
    wireTabs(tabsHost);
  }

  /* ─────────── Replays ─────────── */
  let replayTopic = "All";
  function renderReplays() {
    const host = $("[data-replays]");
    const filters = $("[data-replay-filters]");
    if (!host) return;
    const all = (S.replays || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    const topics = ["All", ...new Set(all.map((r) => r.topic))];
    filters.innerHTML = topics.map((t) => `<button class="chip" type="button" aria-pressed="${t === replayTopic}" data-topic="${esc(t)}">${esc(t)}</button>`).join("");
    const list = all.filter((r) => replayTopic === "All" || r.topic === replayTopic);
    host.innerHTML = list.map((r) => {
      const id = ytId(r.youtubeUrl);
      const thumb = id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">` : `<span class="play">${icon.play}</span>`;
      const link = isUrl(r.youtubeUrl)
        ? `<a class="link-arrow" href="${esc(r.youtubeUrl)}" target="_blank" rel="noopener">Watch on YouTube ${icon.ext}<span class="sr-only"> — ${esc(r.title)} (opens in a new tab)</span></a>`
        : `<span class="replay-pending">Replay link coming soon</span>`;
      return `<li class="replay reveal">
        <div class="replay-thumb">${thumb}<span class="badge topic">${esc(r.topic)}</span>${r.duration ? `<span class="duration">${esc(r.duration)}</span>` : ""}</div>
        <div class="replay-body">
          <p class="replay-date">Recorded ${fmtDate(r.date)}${sample(r)}</p>
          <h4 class="replay-title">${esc(r.title)}</h4>
          <p class="replay-summary">${esc(r.summary)}</p>
          <div class="replay-link">${link}</div>
        </div>
      </li>`;
    }).join("");
    observeReveals(host);
  }
  $("[data-replay-filters]")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-topic]");
    if (!b) return;
    replayTopic = b.dataset.topic;
    renderReplays();
    $(`[data-replay-filters] [data-topic="${CSS.escape(replayTopic)}"]`)?.focus();
  });

  /* ─────────── Reviews ─────────── */
  function renderReviews() {
    const R = S.reviews || {};
    const rating = $("[data-rating]");
    if (rating && R.rating) {
      rating.innerHTML = `<span class="rating-score">${Number(R.rating).toFixed(1)}</span>
        <div>${stars(R.rating)}<p class="rating-meta">${R.count ? `${esc(R.count)} reviews on Google` : "Average rating on Google"}${sample(R)}</p></div>`;
      rating.setAttribute("aria-label", `Rated ${R.rating} out of 5 on Google`);
    }
    const actions = $("[data-review-actions]");
    actions.innerHTML = [
      isUrl(C.googleReviewsUrl) ? `<a class="btn btn-navy" href="${esc(C.googleReviewsUrl)}" target="_blank" rel="noopener">Read all reviews on Google<span class="sr-only"> (opens in a new tab)</span></a>` : "",
      isUrl(C.googleWriteReviewUrl) ? `<a class="btn btn-outline" href="${esc(C.googleWriteReviewUrl)}" target="_blank" rel="noopener">Leave us a review<span class="sr-only"> (opens in a new tab)</span></a>` : "",
    ].join("") || `<p class="rating-meta">Google review links will appear here once connected.</p>`;
    const host = $("[data-reviews]");
    host.innerHTML = (R.items || []).map((r) => `<li class="review">
      <div class="review-head"><span class="avatar" aria-hidden="true">${esc((r.name || "?").trim().charAt(0))}</span>
        <div><p class="review-name">${esc(r.name)}${sample(r)}</p><p class="review-when">${esc(r.when)}</p></div></div>
      <div role="img" aria-label="${esc(r.rating)} out of 5 stars">${stars(r.rating)}</div>
      <p class="review-text">${esc(r.text)}</p>
      <p class="review-source">Posted on Google</p>
    </li>`).join("");
  }

  /* ─────────── Articles ─────────── */
  const articleDialog = $("[data-article-dialog]");
  function renderArticles() {
    const ins = $("[data-insights]");
    const list = (S.insights || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    ins.innerHTML = list.map((a) => `<li class="insight">
      <button class="insight-btn" type="button" data-open-article="${esc((S.insights || []).indexOf(a))}" aria-haspopup="dialog">
        <span class="insight-meta"><span>${fmtDate(a.date)} · ${esc(a.readMins)} min read</span><span class="ai-badge">AI-assisted research</span>${sample(a)}</span>
        <span class="insight-title">${esc(a.title)}</span>
        <span class="insight-excerpt">${esc(a.excerpt)}</span>
        <span class="insight-more">Read the article →</span>
      </button></li>`).join("");
    const press = $("[data-press]");
    press.innerHTML = (S.press || []).map((p) => `<li class="press">
      <p class="press-pub">${esc(p.publisher)}${sample(p)}</p>
      <h3 class="press-title">${esc(p.title)}</h3>
      <p class="replay-date">${fmtDate(p.date)}</p>
      ${isUrl(p.url) ? `<a class="link-arrow" href="${esc(p.url)}" target="_blank" rel="noopener">Read on ${esc(p.publisher)} ${icon.ext}<span class="sr-only"> (opens in a new tab)</span></a>` : `<span class="replay-pending">Link to be added</span>`}
    </li>`).join("") || `<li class="empty">Press coverage will appear here.</li>`;
  }
  function openArticle(i, opener) {
    const a = (S.insights || [])[i];
    if (!a || !articleDialog) return;
    $("[data-article-body]", articleDialog).innerHTML = `
      <p class="insight-meta"><span>${fmtDate(a.date)} · ${esc(a.topic)}</span><span class="ai-badge">AI-assisted research</span></p>
      <h2 id="article-dialog-title">${esc(a.title)}</h2>
      ${(a.body || []).map((p) => `<p>${esc(p)}</p>`).join("")}
      <p class="disclosure">Drafted with our AI research agent and reviewed by the ${esc(C.brand || "")} team. General information only — not financial advice.</p>`;
    articleDialog._opener = opener;
    articleDialog.showModal();
    articleDialog.querySelector(".modal-inner").scrollTop = 0;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open-article], [data-open-insight]");
    if (!b) return;
    e.preventDefault();
    openArticle(Number(b.dataset.openArticle ?? b.dataset.openInsight), b);
  });
  wireTabs($('#articles [role="tablist"]'));

  /* ─────────── Testimonials ─────────── */
  const videoDialog = $("[data-video-dialog]");
  function renderTestimonials() {
    const host = $("[data-testimonials]");
    host.innerHTML = (S.testimonials || []).map((t, i) => {
      const id = ytId(t.youtubeId);
      return `<li class="video-card reveal" style="--d:${i * 0.08}s">
        <button class="video-poster" type="button" ${id ? `data-video="${id}" aria-haspopup="dialog"` : "disabled"} aria-label="${id ? `Play video: ${esc(t.name)}, ${esc(t.context)}` : `Video for ${esc(t.name)} coming soon`}">
          ${id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">` : ""}
          ${!id ? `<span class="video-pending tag-sample">${t.sample ? "Sample · " : ""}Video coming soon</span>` : ""}
          <span class="play">${icon.play}</span>
          <span class="video-caption"><span class="video-quote">“${esc(t.quote)}”</span><span class="video-who">${esc(t.name)} · ${esc(t.context)}</span></span>
        </button>
      </li>`;
    }).join("");
    observeReveals(host);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-video]");
    if (!b || !videoDialog) return;
    $("[data-video-frame]", videoDialog).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0" title="Client testimonial video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    videoDialog._opener = b;
    videoDialog.showModal();
  });

  /* Dialog close + cleanup (native <dialog> handles Esc and focus trapping) */
  $$("dialog").forEach((d) => {
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close-dialog]")) d.close(); });
    d.addEventListener("close", () => {
      const frame = $("[data-video-frame]", d);
      if (frame) frame.innerHTML = ""; // stop playback
      d._opener?.focus();
    });
  });

  /* ─────────── Footer ─────────── */
  function renderFooter() {
    const fc = $("[data-footer-contact]");
    const items = [
      C.whatsapp && `<a href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener">WhatsApp the team</a>`,
      C.email && `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`,
      isUrl(C.youtubeChannelUrl) && `<a href="${esc(C.youtubeChannelUrl)}" target="_blank" rel="noopener">YouTube</a>`,
      isUrl(C.instagramUrl) && `<a href="${esc(C.instagramUrl)}" target="_blank" rel="noopener">Instagram</a>`,
    ].filter(Boolean);
    fc.innerHTML = `<p style="color:var(--on-navy);font-weight:600">Get in touch</p>` + (items.length ? items.join("") : `<a href="#register">Use the registration form</a>`);
    const cea = $("[data-cea]");
    if (cea) cea.textContent = C.ceaAgency || "CEA registration details to be added.";
    const yr = $("[data-year]");
    if (yr) yr.textContent = fmt(now, { year: "numeric" });
    if (isUrl(C.youtubeChannelUrl)) {
      const yc = $("[data-youtube-channel]");
      yc.hidden = false;
      yc.innerHTML = `<a class="link-arrow" href="${esc(C.youtubeChannelUrl)}" target="_blank" rel="noopener">See every replay on our YouTube channel ${icon.ext}<span class="sr-only"> (opens in a new tab)</span></a>`;
    }
  }

  /* ─────────── Header: solid on scroll, active link, mobile menu ─────────── */
  const header = $("[data-header]");
  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navLinks = $$('.primary-nav a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id === "register" ? "launches" : en.target.id;
        navLinks.forEach((a) => (a.getAttribute("href") === `#${id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => spy.observe(s));
  }

  const toggle = $("[data-menu-toggle]");
  const menu = $("[data-mobile-menu]");
  const setMenu = (open, returnFocus = true) => {
    toggle.setAttribute("aria-expanded", String(open));
    $(".sr-only", toggle).textContent = open ? "Close menu" : "Open menu";
    menu.hidden = !open;
    header.classList.toggle("is-solid", open || window.scrollY > 24);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) $("a", menu)?.focus();
    else if (returnFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false, false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });
  window.matchMedia("(min-width: 1080px)").addEventListener("change", (m) => { if (m.matches && !menu.hidden) setMenu(false, false); });

  /* ─────────── Reveal on scroll ─────────── */
  const revealer = !reduceMotion && "IntersectionObserver" in window
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); obs.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  function observeReveals(root = document) {
    $$(".reveal:not(.is-in)", root).forEach((el, i) => {
      if (!revealer) { el.classList.add("is-in"); return; }
      if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", `${Math.min(i, 5) * 0.06}s`);
      revealer.observe(el);
    });
  }

  /* ─────────── Boot ─────────── */
  $$(".section-head, .mission, .services, .process, .register-copy, .form-card, .reviews-summary, .risk-legend").forEach((el) => el.classList.add("reveal"));
  renderUpNext();
  renderListings();
  renderLaunches();
  populateForm();
  renderSchedule();
  renderReplays();
  renderReviews();
  renderArticles();
  renderTestimonials();
  renderFooter();
  observeReveals();
})();
