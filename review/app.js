(() => {
  const cfg = window.PRICING_CONFIG || {};

  // 1. Hydrate all pricing labels from single PRICING_CONFIG
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
  }
  document.querySelectorAll("[data-price-key]").forEach((el) => {
    const val = getByPath(cfg, el.getAttribute("data-price-key"));
    if (val) el.textContent = val;
  });

  // 2. Infrastructure Stack Tabs
  const stackData = {
    ops: {
      deliverables: [
        { t: "Growth Diagnostic & Plan", s: "We review each company's customers, revenue, marketing, and current costs. Then we create a prioritized growth plan for the Fellowship year." },
        { t: "Brand Guidelines", s: "We define each company's positioning, customer messaging, and visual guidelines. This helps founders present their company consistently to customers, operators, and investors." },
        { t: "Conversion Website", s: "We build or improve the company's website with clear offers and tracked calls to action. New contacts from SPARC can use the site to learn more and take the next step." },
        { t: "Measurement & Reporting", s: "Conversion tracking connects marketing spend to leads, customers, and revenue. We share monthly reports with the founder and The Source." },
      ],
      outcomeTitle: "A clear starting point for every fellow",
      outcomes: [
        "Each company starts January 2027 with its own growth priorities",
        "Founders have a consistent story after leaving the SPARC stage",
        "The Source can see progress across the Fellowship cohort",
      ],
    },
    growth: {
      deliverables: [
        { t: "Paid Acquisition & Direct Sales", s: "We run tested Meta and Google campaigns for consumer companies. For business-to-business companies, we use targeted outreach. Gil Marketing manages more than $30 million in ad spend annually." },
        { t: "Custom CRM & Follow-Up", s: "The CRM captures new leads and introductions from SPARC. Automated follow-ups help turn those connections into conversations." },
        { t: "Email & SMS Nurturing", s: "Automated welcome emails and messages help new prospects move toward a purchase. Retention campaigns bring existing customers back." },
        { t: "AI Operations & Automation", s: "We map the systems the company uses to run its daily business operations. Then we automate administrative work, such as invoicing, data entry, employee onboarding, scheduling, and internal reporting. This saves the team time and reduces operating costs." },
        { t: "Cost Reduction & Tool Consolidation", s: "We review software subscriptions, manual processes, and vendor spending. Then we replace overlapping tools with owned systems and automations. This lowers monthly operating costs." },
      ],
      outcomeTitle: "Drive your growth with efficient operations.",
      outcomes: [
        "Matches acquisition channels to each company's business model",
        "Keeps operator, customer, and investor introductions from going cold",
        "Cuts manual work and recurring software costs as the company grows",
      ],
    },
    content: {
      deliverables: [
        { t: "Founder Story Production", s: "We create short videos and written stories about each Fellowship company. They explain what the company does, whom it serves, and why customers should choose it." },
        { t: "Episodic Series & Documentaries", s: "Multi-episode series and short documentaries on SPARC Fellowship companies, produced by Gil Marketing and published as VURT content. Proposed as a new format alongside the SPARC event and founder videos The Source already shares." },
        { t: "Clips for Ads & Social", s: "Every story, episode, and documentary is cut into short clips for paid ads, LinkedIn, Instagram, TikTok, and YouTube." },
        { t: "Proposed VURT Spotlight", s: "A proposed Accelerator Spotlight row featuring SPARC Fellowship companies and their series, with tracked links leading viewers to each company's website." },
        { t: "Content Tied to Sales", s: "We add calls to action and tracked links to each piece of content. These connect content to inquiries, sign-ups, and sales in the company's CRM." },
      ],
      outcomeTitle: "Visibility that supports customer growth",
      outcomes: [
        "Gives each fellow a reusable library of company content",
        "Extends the visibility founders gained at SPARC Ignite",
        "Measures content by the customers and leads it brings in",
      ],
    },
  };

  function renderStack(key) {
    const d = stackData[key];
    if (!d) return;
    const delivEl = document.getElementById("stack-deliverables");
    const outTitle = document.getElementById("stack-outcome-title");
    const outList = document.getElementById("stack-outcome-list");
    delivEl.innerHTML = d.deliverables
      .map((item) => '<div class="deliv-item"><strong>' + item.t + "</strong><span>" + item.s + "</span></div>")
      .join("");
    outTitle.textContent = d.outcomeTitle;
    outList.innerHTML = d.outcomes.map((o) => "<li>" + o + "</li>").join("");
  }
  document.querySelectorAll(".stack-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".stack-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderStack(btn.dataset.stack);
    });
  });
  renderStack("ops");

  // 3. Sample Portfolio Revenue Dashboard (Illustrative Model)
  const dashModels = {
    cohort: {
      kpis: [
        { l: "Cohort Monthly Revenue (Sample)", v: "$418K", d: "+3.4x vs pre-cohort baseline" },
        { l: "Active Qualified Pipeline", v: "1,240", d: "Tracked in Source Custom CRM" },
        { l: "Sponsor & Brand Deals Closed", v: "14", d: "Across VURT + sponsored content" },
        { l: "VURT Spotlight Views", v: "1.9M", d: "Mobile + Apple TV / Android TV" },
      ],
      bars: [
        { m: "M1", v: 120 },
        { m: "M2", v: 165 },
        { m: "M3", v: 215 },
        { m: "M4", v: 280 },
        { m: "M5", v: 350 },
        { m: "M6", v: 418 },
      ],
      compare: [
        { n: "Avg. Lead Response Time", b: "38 hrs", a: "< 4 min" },
        { n: "Monthly SaaS & Ops Burn", b: "$6.8K/mo", a: "$2.1K/mo" },
        { n: "Email / SMS Revenue Share", b: "4%", a: "29%" },
        { n: "Weekly Clips Published", b: "3 / wk", a: "35 / wk" },
      ],
    },
    creator: {
      kpis: [
        { l: "Studio Monthly Revenue (Sample)", v: "$84K", d: "50/50 AVOD + Brand Sponsors" },
        { l: "Episodes Published on VURT", v: "90", d: "2 vertical micro-series live" },
        { l: "Social Clip Views / Mo", v: "620K", d: "TikTok, Reels & YT Shorts" },
        { l: "Direct Sponsor Integrations", v: "4", d: "Title + Between-Episode cards" },
      ],
      bars: [
        { m: "M1", v: 14 },
        { m: "M2", v: 26 },
        { m: "M3", v: 39 },
        { m: "M4", v: 54 },
        { m: "M5", v: 69 },
        { m: "M6", v: 84 },
      ],
      compare: [
        { n: "Distribution Turnaround", b: "6 months", a: "72 hours" },
        { n: "Sponsor Readiness", b: "No kit", a: "Live rate card" },
        { n: "Clip-to-VURT Clicks", b: "Unmeasured", a: "18.4K / mo" },
        { n: "Creator Retention", b: "Ad-hoc", a: "Automated CRM" },
      ],
    },
    dtc: {
      kpis: [
        { l: "Brand Monthly Revenue (Sample)", v: "$192K", d: "+2.8x in 120 days" },
        { l: "Blended Acquisition ROAS", v: "4.6x", d: "Meta + VURT sponsor lift" },
        { l: "Repeat Customer Rate", v: "34%", d: "Driven by email/SMS flows" },
        { l: "VURT Branded Series Lift", v: "+41%", d: "Branded search volume" },
      ],
      bars: [
        { m: "M1", v: 68 },
        { m: "M2", v: 90 },
        { m: "M3", v: 118 },
        { m: "M4", v: 142 },
        { m: "M5", v: 168 },
        { m: "M6", v: 192 },
      ],
      compare: [
        { n: "Site Conversion Rate", b: "1.4%", a: "3.3%" },
        { n: "Abandoned Cart Recovery", b: "0%", a: "19%" },
        { n: "Creative Testing Cadence", b: "2 / mo", a: "24 / mo" },
        { n: "CAC Payback Window", b: "95 days", a: "28 days" },
      ],
    },
    saas: {
      kpis: [
        { l: "B2B Monthly Recurring (Sample)", v: "$142K", d: "Illustrative B2B company" },
        { l: "Outbound Demos Booked", v: "64/mo", d: "Automated outreach engine" },
        { l: "Sales Cycle Length", v: "19 days", d: "Down from 44 days" },
        { l: "Investor Portal Score", v: "94/100", d: "Series A ready" },
      ],
      bars: [
        { m: "M1", v: 38 },
        { m: "M2", v: 55 },
        { m: "M3", v: 74 },
        { m: "M4", v: 96 },
        { m: "M5", v: 119 },
        { m: "M6", v: 142 },
      ],
      compare: [
        { n: "Outbound Reply Rate", b: "1.1%", a: "7.8%" },
        { n: "CRM Pipeline Hygiene", b: "Spreadsheets", a: "Live Source CRM" },
        { n: "Founder Content Reach", b: "400/wk", a: "48K/wk" },
        { n: "Investor Update Cadence", b: "Quarterly", a: "Live Dashboard" },
      ],
    },
  };

  function renderDash(key) {
    const m = dashModels[key];
    if (!m) return;
    document.getElementById("dash-kpis").innerHTML = m.kpis
      .map(
        (k) =>
          '<div class="kpi-card"><div class="kpi-label">' +
          k.l +
          '</div><div class="kpi-val">' +
          k.v +
          '</div><div class="kpi-delta">' +
          k.d +
          "</div></div>"
      )
      .join("");

    const maxV = Math.max(...m.bars.map((b) => b.v));
    const w = 520;
    const h = 190;
    const padX = 28;
    const padY = 22;
    const barW = 46;
    const gap = (w - padX * 2 - barW * m.bars.length) / (m.bars.length - 1);
    const rects = m.bars
      .map((b, i) => {
        const bh = Math.round(((b.v / maxV) * (h - padY * 2 - 18)));
        const x = padX + i * (barW + gap);
        const y = h - padY - bh;
        const fill = i === m.bars.length - 1 ? "#F08522" : "#12C6CC";
        return (
          '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + bh + '" rx="6" fill="' + fill + '" opacity="' + (i === m.bars.length - 1 ? "1" : "0.82") + '"/>' +
          '<text x="' + (x + barW / 2) + '" y="' + (y - 6) + '" text-anchor="middle" fill="#e6eaf2" font-size="11" font-family="DM Mono, monospace">$' + b.v + 'K</text>' +
          '<text x="' + (x + barW / 2) + '" y="' + (h - 4) + '" text-anchor="middle" fill="#8f98aa" font-size="11" font-family="DM Mono, monospace">' + b.m + "</text>"
        );
      })
      .join("");
    document.getElementById("dash-chart").innerHTML =
      '<svg viewBox="0 0 ' + w + " " + h + '" width="100%" height="195" role="img" aria-label="Sample 6-month revenue trajectory">' +
      '<line x1="16" y1="' + (h - padY) + '" x2="' + (w - 16) + '" y2="' + (h - padY) + '" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>' +
      rects +
      "</svg>";

    document.getElementById("dash-compare").innerHTML = m.compare
      .map(
        (c) =>
          '<div class="compare-row"><div class="cr-name">' +
          c.n +
          '</div><div class="cr-vals"><span class="cr-before">' +
          c.b +
          '</span><span>&rarr;</span><span class="cr-after">' +
          c.a +
          "</span></div></div>"
      )
      .join("");
  }

  document.querySelectorAll(".dash-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".dash-filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderDash(btn.dataset.dash);
    });
  });
  renderDash("cohort");

  // 4. Interactive Application Form & Live Founder CRM
  const applicants = [
    {
      id: 1,
      company: "Overtown Verticals Studio",
      founder: "Devon Brooks",
      track: "Media",
      rev: "$25K–$100K/mo",
      stage: "Growing",
      score: 92,
      need: "Sponsor outreach, customer CRM, and a SPARC founder story for VURT.",
    },
    {
      id: 2,
      company: "Biscayne Botanicals",
      founder: "Camila Reyes",
      track: "Consumer & DTC",
      rev: "$50K–$150K/mo",
      stage: "Growing",
      score: 95,
      need: "Meta paid acquisition, email retention, and conversion tracking.",
    },
    {
      id: 3,
      company: "SplitClear Audio",
      founder: "Marcus Grant",
      track: "B2B",
      rev: "$10K–$25K/mo",
      stage: "Building",
      score: 84,
      need: "Custom B2B CRM, automated outreach, and follow-up on SPARC introductions.",
    },
    {
      id: 4,
      company: "305 Field Services",
      founder: "Tasha Vance",
      track: "Services",
      rev: "Pre-revenue",
      stage: "Onboarding",
      score: 79,
      need: "Brand guidelines, conversion website, and lead-nurture emails.",
    },
  ];
  let currentStageFilter = "All";
  let selectedId = 1;

  function renderCrm() {
    const list = document.getElementById("crm-list");
    const detail = document.getElementById("crm-detail");
    const filtered =
      currentStageFilter === "All"
        ? applicants
        : applicants.filter((a) => a.stage === currentStageFilter);

    list.innerHTML = filtered
      .map(
        (a) =>
          '<div class="crm-row ' +
          (a.id === selectedId ? "selected" : "") +
          '" data-id="' +
          a.id +
          '"><div><strong>' +
          a.company +
          "</strong><span>" +
          a.founder +
          " · " +
          a.track +
          '</span></div><div class="crm-row-badges"><span class="score-pill">' +
          a.score +
          '/100</span><span class="stage-pill">' +
          a.stage +
          "</span></div></div>"
      )
      .join("");

    list.querySelectorAll(".crm-row").forEach((row) => {
      row.addEventListener("click", () => {
        selectedId = Number(row.dataset.id);
        renderCrm();
      });
    });

    const sel = applicants.find((a) => a.id === selectedId) || filtered[0];
    if (sel) {
      detail.innerHTML =
        "<h4>" +
        sel.company +
        " — " +
        sel.founder +
        "</h4>" +
        "<p><strong>Business:</strong> " +
        sel.track +
        " &nbsp;|&nbsp; <strong>Current Revenue:</strong> " +
        sel.rev +
        " &nbsp;|&nbsp; <strong>Readiness Score:</strong> " +
        sel.score +
        "/100</p>" +
        "<p style='margin:0'><strong>Fellowship Growth Plan:</strong> " +
        sel.need +
        "</p>";
    }
  }

  document.querySelectorAll(".crm-stage-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".crm-stage-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentStageFilter = btn.dataset.stage;
      renderCrm();
    });
  });

  const appForm = document.getElementById("accelerator-app-form");
  if (appForm) {
    appForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const company = document.getElementById("f-company").value.trim();
      const founder = document.getElementById("f-founder").value.trim();
      const track = document.getElementById("f-track").value;
      const rev = document.getElementById("f-rev").value;
      const need = document.getElementById("f-need").value.trim() || "Full SPARC Fellowship growth intake: brand, website, CRM, and customer acquisition.";
      if (!company || !founder) return;
      const score = rev.includes("100K") ? 94 : rev.includes("25K") ? 88 : 82;
      const newId = applicants.length + 1;
      applicants.unshift({
        id: newId,
        company,
        founder,
        track,
        rev,
        stage: "Onboarding",
        score,
        need,
      });
      selectedId = newId;
      currentStageFilter = "All";
      document.querySelectorAll(".crm-stage-btn").forEach((b) => b.classList.toggle("active", b.dataset.stage === "All"));
      renderCrm();
      const fb = document.getElementById("form-feedback");
      fb.textContent = "Sample fellow added to the SPARC Fellowship CRM with a readiness score of " + score + "/100.";
      fb.classList.add("show");
      appForm.reset();
    });
  }
  renderCrm();

  // 5. VURT Sponsor Placement Mockups
  const placements = {
    row: {
      eyebrow: "PLACEMENT 01 · CURATED ROW",
      title: '"Presented By" Curated Title Row',
      desc: "A brand sponsors a prominent curated shelf on the VURT homepage and in the mobile app. Examples include After Dark Thrillers and Romance Picks. The shelf features co-branded artwork and a clickable sponsor card.",
      bullets: [
        "100% share-of-voice on a marquee discovery row across Web, iOS, and Android",
        "Native look that elevates the VURT experience instead of generic search banners",
        "Ideal for beauty, beverage, haircare, fintech, and entertainment releases",
      ],
      render: () =>
        '<div class="mockup-viewport" style="padding:18px;background:#0b0b10;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:8px;flex-wrap:wrap;">' +
        '<div style="font-weight:700;font-size:15px;color:#fff;">After Dark Thrillers</div>' +
        '<span class="presented-chip">Presented by [Brand Sponsor]</span></div>' +
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;">' +
        '<img src="../assets/poster-love-under-fire.jpg" alt="Love Under Fire" style="border-radius:8px;aspect-ratio:2/3;object-fit:cover;width:100%"/>' +
        '<img src="../assets/poster-killer-stepdad.jpg" alt="Killer Stepdad" style="border-radius:8px;aspect-ratio:2/3;object-fit:cover;width:100%"/>' +
        '<img src="../assets/poster-bad-girl.jpg" alt="Bad Girl" style="border-radius:8px;aspect-ratio:2/3;object-fit:cover;width:100%"/>' +
        '<img src="../assets/poster-my-first-love.jpg" alt="My First Love" style="border-radius:8px;aspect-ratio:2/3;object-fit:cover;width:100%"/>' +
        "</div>" +
        '<div style="margin-top:12px;padding:10px 12px;border-radius:8px;background:rgba(230,185,77,0.12);border:1px solid rgba(230,185,77,0.35);display:flex;justify-content:space-between;align-items:center;font-size:12px;">' +
        '<span style="color:#f5d680;">Sponsored Collection · Exclusive 30-Day Takeover</span><span class="mockup-cta-chip">Shop Offer</span></div></div>',
    },
    between: {
      eyebrow: "PLACEMENT 02 · BETWEEN-EPISODE BREAK",
      title: 'High-Attention Sponsor Card at "Play Next"',
      desc: "Micro-drama episodes are 60 to 90 seconds long and often end on a cliffhanger. A six-second sponsor card appears at the natural Play Next transition. It captures viewer attention without interrupting a scene.",
      bullets: [
        "Shown on real VURT mobile playback (Love Under Fire Ep 1 → Ep 2)",
        "Drives direct tap-throughs for DTC brands with zero intrusive pop-ups",
        "Directly unlocks the 50/50 creator revenue split on every binge session",
      ],
      render: () =>
        '<div class="mockup-viewport phone-frame">' +
        '<img src="../assets/vurt-mobile-playnext.jpg" alt="VURT mobile playback Play Next screen" style="width:100%;display:block;"/>' +
        '<div class="mockup-overlay-bar"><div><span>SPONSORED · 0:06</span><strong>Next Episode Brought to You By [Brand]</strong></div><span class="mockup-cta-chip">Tap Offer</span></div></div>',
    },
    hero: {
      eyebrow: "PLACEMENT 03 · HOMEPAGE TAKEOVER",
      title: "Homepage Hero Premiere Takeover",
      desc: "A new series release is paired with one category-exclusive brand sponsor. The pairing appears at the top of VURT's web and mobile pages.",
      bullets: [
        "Built on VURT's real desktop hero layout (Featured Today)",
        "Includes co-branded trailer bumper, clickable sponsor CTA, and social clip tag",
        "High-margin flagship inventory for major launches and seasonal campaigns",
      ],
      render: () =>
        '<div class="mockup-viewport">' +
        '<img src="../assets/vurt-desktop-home.jpg" alt="VURT desktop homepage hero" style="width:100%;display:block;"/>' +
        '<div class="mockup-overlay-bar"><div><span>FEATURED PREMIERE · PRESENTED BY [BRAND PARTNER]</span><strong>Love Under Fire — Watch All 45 Episodes Free</strong></div><span class="mockup-cta-chip">Explore Partner</span></div></div>',
    },
    tv: {
      eyebrow: "PLACEMENT 04 · LIVING ROOM TV (CTV)",
      title: "Apple TV & Android TV Widescreen Sponsor Panel",
      desc: "VURT's vertical series leave empty space on the sides of widescreen TVs. Brands can place a static or QR-code ad in that space. The ad does not cover any part of the story.",
      bullets: [
        "Monetizes VURT's newly launched Apple TV and Android TV apps immediately",
        "Scan-to-shop QR code bridges living-room viewing directly to mobile checkout",
        "Distinct competitive edge no mobile-only micro-drama app can sell",
      ],
      render: () =>
        '<div class="mockup-viewport"><div class="tv-mockup">' +
        '<div class="tv-mockup-video"><img src="../assets/vurt-mobile-watch.jpg" alt="VURT vertical episode on TV"/></div>' +
        '<div class="tv-mockup-sponsor">' +
        '<span class="presented-chip" style="align-self:flex-start;">APPLE TV · ANDROID TV SPONSOR</span>' +
        '<h4 style="margin:0;font-size:20px;color:#fff;">Living-Room QR Companion</h4>' +
        '<p style="margin:0;font-size:13px;color:#a1a4b3;">Your brand’s ad appears beside the video while viewers watch vertical episodes in 4K. Viewers can scan the ad to shop.</p>' +
        '<div class="tv-qr-mock"><svg width="46" height="46" viewBox="0 0 46 46" fill="none"><rect width="46" height="46" rx="6" fill="#fff"/><rect x="5" y="5" width="12" height="12" fill="#09090d"/><rect x="8" y="8" width="6" height="6" fill="#fff"/><rect x="29" y="5" width="12" height="12" fill="#09090d"/><rect x="32" y="8" width="6" height="6" fill="#fff"/><rect x="5" y="29" width="12" height="12" fill="#09090d"/><rect x="8" y="32" width="6" height="6" fill="#fff"/><rect x="21" y="21" width="6" height="6" fill="#09090d"/><rect x="31" y="29" width="10" height="5" fill="#09090d"/><rect x="21" y="33" width="6" height="8" fill="#09090d"/></svg><div><strong style="display:block;font-size:13px;color:#fff;">Scan for Exclusive Offer</strong><span style="font-size:11.5px;color:#f5d680;">Tracked CTV Attribution</span></div></div>' +
        "</div></div></div>",
    },
  };

  function renderPlacement(key) {
    const p = placements[key];
    if (!p) return;
    document.getElementById("placement-visual").innerHTML = p.render();
    document.getElementById("placement-eyebrow").textContent = p.eyebrow;
    document.getElementById("placement-title").textContent = p.title;
    document.getElementById("placement-desc").textContent = p.desc;
    document.getElementById("placement-bullets").innerHTML = p.bullets.map((b) => "<li>" + b + "</li>").join("");
  }
  document.querySelectorAll(".pl-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pl-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPlacement(btn.dataset.placement);
    });
  });
  renderPlacement("row");

  // 6. Adaptive Top Nav & Mobile Drawer
  const topNav = document.getElementById("top-nav");
  const chapterPills = document.querySelectorAll(".nav-pill");
  const slides = Array.from(document.querySelectorAll("[data-slide]"));

  function updateNavForSlide(slideEl) {
    if (!slideEl) return;
    const chapter = slideEl.dataset.chapter || "accelerator";
    topNav.classList.toggle("theme-vurt", chapter === "vurt");
    chapterPills.forEach((p) => p.classList.toggle("active", p.dataset.chapter === chapter));
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (document.body.classList.contains("present-mode")) return;
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) updateNavForSlide(visible[0].target);
    },
    { threshold: [0.25, 0.55] }
  );
  slides.forEach((s) => observer.observe(s));

  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => drawer.classList.toggle("open"));
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => drawer.classList.remove("open")));
  }

  // 7. Guided Present Mode
  let presentIndex = 0;
  const presentBtn = document.getElementById("btn-present-mode");
  const prevBtn = document.getElementById("p-prev");
  const nextBtn = document.getElementById("p-next");
  const exitBtn = document.getElementById("p-exit");
  const pCount = document.getElementById("p-count");
  const pTitle = document.getElementById("p-title");
  const pProg = document.getElementById("p-progress");

  function showSlide(idx) {
    presentIndex = Math.max(0, Math.min(slides.length - 1, idx));
    slides.forEach((s, i) => s.classList.toggle("present-active", i === presentIndex));
    const active = slides[presentIndex];
    active.scrollTop = 0;
    updateNavForSlide(active);
    pCount.textContent = String(presentIndex + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    pTitle.textContent = active.dataset.title || "";
    pProg.style.width = ((presentIndex + 1) / slides.length) * 100 + "%";
  }

  function enterPresent(startIdx = 0) {
    document.body.classList.add("present-mode");
    drawer.classList.remove("open");
    showSlide(startIdx);
  }
  function exitPresent() {
    document.body.classList.remove("present-mode");
    slides.forEach((s) => s.classList.remove("present-active"));
    slides[presentIndex]?.scrollIntoView({ behavior: "instant" });
  }

  presentBtn.addEventListener("click", () => {
    if (document.body.classList.contains("present-mode")) exitPresent();
    else enterPresent(0);
  });
  prevBtn.addEventListener("click", () => showSlide(presentIndex - 1));
  nextBtn.addEventListener("click", () => showSlide(presentIndex + 1));
  exitBtn.addEventListener("click", exitPresent);

  chapterPills.forEach((pill) => {
    pill.addEventListener("click", (e) => {
      if (!document.body.classList.contains("present-mode")) return;
      e.preventDefault();
      const targetChapter = pill.dataset.chapter;
      const idx = slides.findIndex((s) => s.dataset.chapter === targetChapter);
      if (idx >= 0) showSlide(idx);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!document.body.classList.contains("present-mode")) return;
    if (e.target.matches("input, textarea, select")) return;
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      showSlide(presentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      showSlide(presentIndex - 1);
    } else if (e.key === "Escape") {
      exitPresent();
    }
  });
})();
