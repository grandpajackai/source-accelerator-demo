(() => {
  const data = window.REVIEW_CHANGES || [];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
  const norm = s => String(s ?? "").replace(/\s+/g, " ").trim();

  function markedText(text, parts, side) {
    let out = "";
    let pos = 0;
    for (const p of parts || []) {
      const [start, end] = p[side];
      if (end <= start) continue;
      out += esc(text.slice(pos, start));
      const chunk = esc(text.slice(start, end));
      out += side === "new"
        ? '<mark class="rv-word">' + chunk + "</mark>"
        : '<del class="rv-del">' + chunk + "</del>";
      pos = end;
    }
    return out + esc(text.slice(pos));
  }

  function hasRemoval(parts) {
    return (parts || []).some(p => p.old[1] > p.old[0]);
  }

  function activeTab() {
    const t = document.querySelector(".stack-tab.active");
    return t ? t.dataset.stack : "ops";
  }
  function activePlacement() {
    const t = document.querySelector(".pl-tab.active");
    return t ? t.dataset.placement : "row";
  }

  function target(c) {
    if (!c.tab) return document.querySelector(c.selector);
    if (c.field && c.field.startsWith("placement")) {
      if (activePlacement() !== c.tab) return null;
      if (c.field === "placementDesc") return document.getElementById("placement-desc");
      const i = Number(c.field.replace("placementVisual", ""));
      return document.querySelectorAll("#placement-visual p")[i] || null;
    }
    if (activeTab() !== c.tab) return null;
    if (c.field === "deliverables") return document.querySelectorAll("#stack-deliverables > .deliv-item")[c.index] || null;
    if (c.field === "outcomeTitle") return document.getElementById("stack-outcome-title");
    if (c.field === "outcomes") return document.querySelectorAll("#stack-outcome-list > li")[c.index] || null;
    return null;
  }

  function highlightMixed(el, c) {
    // Preserve inline formatting while highlighting changed words across text nodes.
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let normalized = "";
    const positions = [];
    nodes.forEach(node => {
      for (let i = 0; i < node.data.length; i++) {
        const ch = node.data[i];
        if (/\s/.test(ch)) {
          if (normalized.length && !normalized.endsWith(" ")) {
            normalized += " ";
            positions.push({node, i});
          }
        } else {
          normalized += ch;
          positions.push({node, i});
        }
      }
    });
    if (normalized.trim() !== c.new) {
      el.innerHTML = markedText(c.new, c.diff, "new");
      return;
    }
    const selected = new Map();
    (c.diff || []).forEach(d => {
      for (let k = d.new[0]; k < d.new[1]; k++) {
        const p = positions[k];
        if (!p) continue;
        if (!selected.has(p.node)) selected.set(p.node, new Set());
        selected.get(p.node).add(p.i);
      }
    });
    selected.forEach((set, node) => {
      const frag = document.createDocumentFragment();
      let i = 0;
      while (i < node.data.length) {
        const active = set.has(i);
        let j = i + 1;
        while (j < node.data.length && set.has(j) === active) j++;
        const value = node.data.slice(i, j);
        if (active && value.trim()) {
          const mark = document.createElement("mark");
          mark.className = "rv-word";
          mark.textContent = value;
          frag.appendChild(mark);
        } else {
          frag.appendChild(document.createTextNode(value));
        }
        i = j;
      }
      node.parentNode.replaceChild(frag, node);
    });
  }

  function apply(c) {
    const el = target(c);
    if (!el || el.dataset.reviewId) return;
    const id = "review-change-" + c.num;

    el.classList.add("rv-mark", c.type === "New" ? "rv-new" : "rv-changed");
    el.dataset.reviewId = String(c.num);
    if (!el.id) el.id = id;
    el.dataset.reviewAnchor = el.id;
    el.setAttribute("tabindex", "-1");

    let removed = "";
    if (c.sectionMove || c.type === "Moved" || c.preserve) {
      if (c.sectionMove) el.classList.add("rv-moved-section");
    } else if (c.type === "Changed") {
      if (c.field === "deliverables") {
        const title = el.querySelector("strong");
        const body = el.querySelector("span");
        if (c.oldCard.t !== c.newCard.t) title.innerHTML = markedText(c.newCard.t, c.titleDiff, "new");
        if (c.oldCard.s !== c.newCard.s) body.innerHTML = markedText(c.newCard.s, c.bodyDiff, "new");
        if (hasRemoval(c.titleDiff) || hasRemoval(c.bodyDiff)) {
          removed = "<strong>" + markedText(c.oldCard.t, c.titleDiff, "old") + "</strong><br>" +
            markedText(c.oldCard.s, c.bodyDiff, "old");
        }
      } else if (c.mixed) {
        highlightMixed(el, c);
        if (hasRemoval(c.diff)) removed = markedText(c.old, c.diff, "old");
      } else {
        el.innerHTML = markedText(c.new, c.diff, "new");
        if (hasRemoval(c.diff)) removed = markedText(c.old, c.diff, "old");
      }
    }

    let content = el;
    if (el.tagName === "SECTION") content = el.querySelector(".container") || el;

    const tag = document.createElement("span");
    tag.className = "rv-tag";
    tag.innerHTML = '<span class="rv-tag-num">' + c.num + "</span> " + esc(c.type);
    content.prepend(tag);

    if (c.sectionMove || c.note) {
      const info = document.createElement("span");
      info.className = "rv-move-info";
      if (c.sectionMove) {
        info.textContent = c.oldPosition !== c.newPosition
          ? "Previously section " + c.oldPosition + "; now section " + c.newPosition + "."
          : "This section's navigation group changed.";
      } else {
        info.textContent = c.note;
      }
      tag.insertAdjacentElement("afterend", info);
    }

    if (removed) {
      const note = document.createElement("details");
      note.className = "rv-removed";
      note.innerHTML = '<summary>Removed</summary><div class="rv-removed-body"><span class="rv-removed-label">Previous wording</span>' + removed + "</div>";
      // Details are not valid inside buttons or links; place the note beside them.
      if (el.closest(".nav-chapters")) {
        const indexLink = document.querySelector('[data-review-jump="' + c.num + '"]');
        const indexNote = note.cloneNode(true);
        indexNote.className = "rv-index-removed";
        indexLink.parentElement.appendChild(indexNote);
      } else if (el.matches("button, a")) {
        note.classList.add("rv-removed-external");
        el.insertAdjacentElement("afterend", note);
      } else {
        el.appendChild(note);
      }
    }
  }

  function applyAll() {
    // The outcome heading is reused across tabs; clear its annotation when the tab changes.
    const heading = document.getElementById("stack-outcome-title");
    if (heading && heading.dataset.reviewId) {
      const previous = data.find(c => String(c.num) === heading.dataset.reviewId);
      if (!previous || previous.tab !== activeTab()) {
        heading.classList.remove("rv-mark", "rv-new", "rv-changed", "rv-focus");
        delete heading.dataset.reviewId;
        delete heading.dataset.reviewAnchor;
        heading.removeAttribute("tabindex");
      }
    }
    document.querySelectorAll("#vurt-placements [data-review-id]").forEach(el => {
      const previous = data.find(c => String(c.num) === el.dataset.reviewId);
      if (previous && previous.field && previous.field.startsWith("placement") && previous.tab !== activePlacement()) {
        el.classList.remove("rv-mark", "rv-new", "rv-changed", "rv-focus");
        delete el.dataset.reviewId;
        delete el.dataset.reviewAnchor;
        el.removeAttribute("tabindex");
      }
    });
    data.forEach(apply);
  }

  const banner = document.getElementById("rv-banner");
  const nav = document.getElementById("top-nav");
  const drawer = document.getElementById("mobile-drawer");

  function measure() {
    const b = banner.offsetHeight;
    const n = nav ? nav.offsetHeight : 0;
    document.documentElement.style.setProperty("--rv-banner-h", b + "px");
    document.documentElement.style.setProperty("--rv-offset", (b + n + 14) + "px");
  }
  measure();
  window.addEventListener("resize", measure);
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(measure);
    ro.observe(banner);
    if (nav) ro.observe(nav);
  }

  applyAll();

  const observer = new MutationObserver(() => {
    // Reapply annotations whenever the existing tab controls redraw their content.
    observer.disconnect();
    applyAll();
    observe();
  });
  function observe() {
    ["stack-deliverables", "stack-outcome-title", "stack-outcome-list", "placement-visual", "placement-desc"].forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el, { childList: true });
    });
  }
  observe();

  function jump(c, smooth = true) {
    if (document.body.classList.contains("present-mode")) {
      document.getElementById("p-exit")?.click();
    }
    if (c.field && c.field.startsWith("placement")) {
      if (activePlacement() !== c.tab) {
        document.querySelector('.pl-tab[data-placement="' + c.tab + '"]')?.click();
      }
    } else if (c.tab && activeTab() !== c.tab) {
      document.querySelector('.stack-tab[data-stack="' + c.tab + '"]')?.click();
    }
    applyAll();
    const el = target(c);
    if (!el) return;

    if (el.closest(".nav-chapters") && el.getClientRects().length === 0) {
      const equivalent = [...(drawer?.querySelectorAll("a") || [])].find(a => a.getAttribute("href") === el.getAttribute("href"));
      if (equivalent) {
        drawer.classList.add("open");
        equivalent.classList.add("rv-focus");
        equivalent.scrollIntoView({block:"nearest"});
        setTimeout(() => equivalent.classList.remove("rv-focus"), 1600);
        history.replaceState(null, "", "#review-change-" + c.num);
        return;
      }
    }

    const inDrawer = !!el.closest("#mobile-drawer");
    drawer?.classList.toggle("open", inDrawer);

    measure();
    if (!inDrawer) {
      const offset = parseFloat(document.documentElement.style.getPropertyValue("--rv-offset")) || 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, top), behavior: smooth && !reduce ? "smooth" : "instant" });
    }
    el.focus({ preventScroll: true });
    document.querySelectorAll(".rv-focus").forEach(x => x.classList.remove("rv-focus"));
    el.classList.add("rv-focus");
    setTimeout(() => el.classList.remove("rv-focus"), 1600);
    history.replaceState(null, "", "#review-change-" + c.num);
  }

  document.querySelectorAll("[data-review-jump]").forEach(a => {
    a.addEventListener("click", e => {
      const c = data.find(x => String(x.num) === a.dataset.reviewJump);
      if (!c) return;
      e.preventDefault();
      jump(c);
    });
  });

  document.querySelectorAll("[data-review-index]").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      if (document.body.classList.contains("present-mode")) document.getElementById("p-exit")?.click();
      drawer?.classList.remove("open");
      measure();
      const index = document.getElementById("review-changes");
      const offset = parseFloat(document.documentElement.style.getPropertyValue("--rv-offset")) || 120;
      window.scrollTo({ top: Math.max(0, index.getBoundingClientRect().top + scrollY - offset), behavior: "instant" });
    });
  });

  function openHash() {
    const match = location.hash.match(/^#review-change-(\d+)$/);
    if (!match) return;
    const c = data.find(x => String(x.num) === match[1]);
    if (c) jump(c, false);
  }
  if (document.readyState === "complete") openHash();
  else window.addEventListener("load", openHash, { once: true });
  window.addEventListener("hashchange", openHash);
})();
