/* =============================================
   VIVEK K — PORTFOLIO JS (vvek.dev)
   ============================================= */
"use strict";

/* ── 1. LOADER & HERO ORCHESTRATED REVEAL ── */
(function () {
  const loader = document.getElementById("loader");
  if (!loader) return;
  document.body.classList.add("locked");

  function finishLoad() {
    loader.classList.add("out");
    document.body.classList.remove("locked");
    document.querySelectorAll("#hero .reveal-up, #hero .reveal-right").forEach((el, i) => {
      setTimeout(() => el.classList.add("in"), 80 + i * 70);
    });
  }

  window.addEventListener("load", () => {
    setTimeout(finishLoad, 450);
  });

  // Fallback in case external scripts (e.g. Turnstile) take long
  setTimeout(finishLoad, 1600);
})();

/* ── 2. THEME SWITCHER (NAVBAR + LIVE PLAYGROUND DEMO #4) ── */
(function () {
  const root = document.documentElement;
  const navBtn = document.getElementById("nav-theme-toggle");
  const navIcon = document.getElementById("nav-theme-icon");
  const demoToggle = document.getElementById("micro-toggle-input");

  // Check saved preference
  const saved = localStorage.getItem("vvek_theme");
  const initialTheme = saved === "dark" ? "dark" : "light";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("vvek_theme", theme);
    if (navIcon) {
      navIcon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
    }
    if (demoToggle) {
      demoToggle.checked = theme === "dark";
    }
  }

  applyTheme(initialTheme);

  if (navBtn) {
    navBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  if (demoToggle) {
    demoToggle.addEventListener("change", () => {
      const next = demoToggle.checked ? "dark" : "light";
      applyTheme(next);
    });
  }
})();

/* ── 3. NAVBAR SCROLL & ACTIVE SECTION TRACKING ── */
(function () {
  const nav = document.getElementById("navbar");
  const links = document.querySelectorAll(".nav-link");
  const secs = document.querySelectorAll("section[id]");

  function update() {
    if (nav) nav.classList.toggle("solid", window.scrollY > 30);

    let active = "";
    secs.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 130) active = s.id;
    });
    links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + active));
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
})();

/* ── 4. MOBILE HAMBURGER MENU ── */
(function () {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll(".mobile-link").forEach((l) =>
    l.addEventListener("click", () => {
      menu.classList.remove("open");
      btn.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }),
  );
})();

/* ── 5. HERO ROLE TYPING ROTATION ── */
(function () {
  const typedEl = document.getElementById("typed-text");
  if (!typedEl) return;

  const phrases = [
    "product-grade interfaces that scale with real users",
    "scalable React architectures from the ground up",
    "data-dense dashboards and assessment workflows",
    "design systems with engineering precision",
    "zero-knowledge applications like JoinCove",
  ];

  // Respect prefers-reduced-motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let phraseIdx = 0;
  let charIdx = phrases[0].length;
  let isDeleting = true;

  function tick() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      charIdx--;
      typedEl.textContent = currentPhrase.substring(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 320);
      } else {
        setTimeout(tick, 22);
      }
    } else {
      const nextPhrase = phrases[phraseIdx];
      charIdx++;
      typedEl.textContent = nextPhrase.substring(0, charIdx);
      if (charIdx === nextPhrase.length) {
        isDeleting = true;
        setTimeout(tick, 3200);
      } else {
        setTimeout(tick, 42);
      }
    }
  }

  setTimeout(tick, 3600);
})();

/* ── 6. SCROLL REVEAL ── */
(function () {
  const els = Array.from(document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right")).filter(
    (el) => !el.closest("#hero"),
  );

  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
  );

  els.forEach((el) => io.observe(el));
})();

/* ── 7. ANIMATED COUNTERS (ABOUT SECTION) ── */
(function () {
  const counters = document.querySelectorAll(".stat-num[data-count]");
  if (!("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = +el.getAttribute("data-count");
        const t0 = performance.now();
        const dur = 1100;

        (function step(now) {
          const p = Math.min((now - t0) / dur, 1);
          el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
          if (p < 1) requestAnimationFrame(step);
        })(t0);

        io.unobserve(el);
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((el) => io.observe(el));
})();

/* ── 8. SKILL BARS & TABS (TECHNOLOGICAL VS TECHNICAL) ── */
(function () {
  function fillVisibleBars() {
    document.querySelectorAll(".sk-bar[data-w]").forEach((bar) => {
      const fill = bar.querySelector(".sk-fill");
      const w = bar.getAttribute("data-w");
      if (fill && w) fill.style.width = w + "%";
    });
  }

  const bars = document.querySelectorAll(".sk-bar[data-w]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const fill = e.target.querySelector(".sk-fill");
          const w = e.target.getAttribute("data-w");
          if (fill) {
            setTimeout(() => {
              fill.style.width = w + "%";
            }, 60);
          }
          io.unobserve(e.target);
        });
      },
      { threshold: 0.2 },
    );
    bars.forEach((b) => io.observe(b));
  } else {
    fillVisibleBars();
  }

  const technologyCards = document.getElementById("technological-skills");
  const skillCards = document.getElementById("technical-skills");
  const techTab = document.getElementById("tab-technology");
  const skillTab = document.getElementById("tab-skills");

  if (technologyCards && skillCards && techTab && skillTab) {
    skillCards.style.display = "none";
    technologyCards.style.display = "block";

    techTab.addEventListener("click", () => {
      techTab.classList.add("active");
      techTab.setAttribute("aria-selected", "true");
      skillTab.classList.remove("active");
      skillTab.setAttribute("aria-selected", "false");
      technologyCards.style.display = "block";
      skillCards.style.display = "none";
      fillVisibleBars();
    });

    skillTab.addEventListener("click", () => {
      skillTab.classList.add("active");
      skillTab.setAttribute("aria-selected", "true");
      techTab.classList.remove("active");
      techTab.setAttribute("aria-selected", "false");
      skillCards.style.display = "block";
      technologyCards.style.display = "none";
      // Reveal cards inside newly opened tab and animate bars
      skillCards.querySelectorAll(".reveal-up").forEach((el) => el.classList.add("in"));
      fillVisibleBars();
    });
  }
})();

/* ── 9. JOINCOVE PRODUCT SHOWCASE SLIDESHOW + MANUAL TABS ── */
(function () {
  const slideshow = document.getElementById("product-slideshow");
  if (!slideshow) return;
  const slides = slideshow.querySelectorAll(".browser-ss");
  const stageTabs = document.querySelectorAll(".stage-tab[data-slide]");
  if (slides.length <= 1) return;

  let current = 0;
  let timer = null;

  function goToSlide(idx) {
    slides[current].classList.remove("active");
    if (stageTabs[current]) {
      stageTabs[current].classList.remove("active");
      stageTabs[current].setAttribute("aria-selected", "false");
    }

    current = (idx + slides.length) % slides.length;
    slides[current].classList.add("active");

    if (stageTabs[current]) {
      stageTabs[current].classList.add("active");
      stageTabs[current].setAttribute("aria-selected", "true");
    }
  }

  function startTimer() {
    stopTimer();
    timer = setInterval(() => {
      goToSlide(current + 1);
    }, 6000);
  }

  function stopTimer() {
    if (timer) clearInterval(timer);
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = +tab.getAttribute("data-slide");
      goToSlide(idx);
      startTimer();
    });
  });

  startTimer();
})();

/* ── 10. INTERACTIVE CASE STUDY PREVIEWS ── */
(function () {
  // Case Study 1: Interactive MCQ Option Selection
  const assessmentMock = document.getElementById("mockup-assessment");
  const saveBadge = document.getElementById("mock-save-badge");
  if (assessmentMock) {
    const opts = assessmentMock.querySelectorAll(".mock-opt");
    opts.forEach((opt) => {
      opt.addEventListener("click", () => {
        opts.forEach((o) => {
          o.classList.remove("selected");
          o.setAttribute("aria-checked", "false");
        });
        opt.classList.add("selected");
        opt.setAttribute("aria-checked", "true");

        if (saveBadge) {
          saveBadge.innerHTML = '<i class="fas fa-sync fa-spin"></i> Saving...';
          setTimeout(() => {
            saveBadge.innerHTML = '<i class="fas fa-check"></i> Saved locally';
          }, 420);
        }
      });
    });
  }

  // Case Study 2: Interactive Question Bank Filter Chips
  const qbankMock = document.getElementById("mockup-qbank");
  const qbankCount = document.getElementById("qbank-count-pill");
  if (qbankMock) {
    const chips = qbankMock.querySelectorAll(".mock-filter-chip");
    const rows = qbankMock.querySelectorAll(".mock-trow[data-skill]");
    const counts = {
      all: "5,241 questions",
      React: "1,840 questions",
      CSS: "1,120 questions",
      JavaScript: "2,281 questions",
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        const skill = chip.getAttribute("data-skill");
        if (qbankCount && counts[skill]) qbankCount.textContent = counts[skill];

        rows.forEach((row) => {
          const rSkill = row.getAttribute("data-skill");
          row.style.display = skill === "all" || rSkill === skill ? "grid" : "none";
        });
      });
    });
  }

  // Currently Building: RecastAI Format Preview Switcher
  const recastChips = document.querySelectorAll("#recast-format-chips .bm-chip");
  const recastOutLabel = document.getElementById("recast-out-label");
  const recastGenBtn = document.getElementById("recast-gen-btn");
  const recastGenText = document.getElementById("recast-gen-text");
  const recastLines = document.getElementById("recast-out-lines");

  recastChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      recastChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const fmt = chip.getAttribute("data-format");
      const icon = chip.getAttribute("data-icon");
      if (recastOutLabel && fmt) {
        recastOutLabel.innerHTML = `<i class="${icon}"></i> ${fmt}`;
      }
    });
  });

  if (recastGenBtn && recastGenText && recastLines) {
    recastGenBtn.addEventListener("click", () => {
      recastGenText.textContent = "Repurposing...";
      recastLines.style.opacity = "0.35";
      setTimeout(() => {
        recastGenText.textContent = "Generate Content";
        recastLines.style.opacity = "1";
      }, 650);
    });
  }
})();

/* ── 11. CASE STUDY MODALS ── */
(function () {
  const overlay = document.getElementById("cs-modal-overlay");
  if (!overlay) return;

  document.querySelectorAll(".cs-expand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const modal = document.getElementById(targetId);
      if (!modal) return;

      overlay.querySelectorAll(".cs-modal").forEach((m) => m.classList.remove("visible"));
      overlay.classList.add("open");
      modal.classList.add("visible");
      document.body.style.overflow = "hidden";
    });
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.closest("[data-close]")) {
      closeModals();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModals();
  });

  function closeModals() {
    overlay.classList.remove("open");
    overlay.querySelectorAll(".cs-modal").forEach((m) => m.classList.remove("visible"));
    document.body.style.overflow = "";
  }
})();

/* ── 12. CONTACT FORM (EMAILJS + VALIDATION) ── */
(function () {
  try {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const btn = document.getElementById("form-btn");
    const sText = btn.querySelector(".s-text");
    const sLoad = btn.querySelector(".s-load");
    const sDone = btn.querySelector(".s-done");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      let ok = true;
      form.querySelectorAll("[required]").forEach((f) => {
        f.style.borderColor = "";
        if (!f.value.trim()) {
          f.style.borderColor = "#BE123C";
          ok = false;
        }
      });

      if (!ok) {
        const kf = [
          { transform: "translateX(-5px)" },
          { transform: "translateX(5px)" },
          { transform: "translateX(-3px)" },
          { transform: "translateX(3px)" },
          { transform: "translateX(0)" },
        ];
        form.animate(kf, { duration: 300, easing: "ease-in-out" });
        return;
      }

      sText.style.display = "none";
      sLoad.style.display = "inline-flex";
      btn.disabled = true;

      const EMAILJS_USER_ID = "ibdPGGKPPyd5cSbLS";
      const EMAILJS_SERVICE_ID = "service_dgfsxuv";
      const EMAILJS_TEMPLATE_ID = "template_j4ruanv";

      function loadEmailJSSDK() {
        if (window.emailjs && window.emailjs.sendForm) return Promise.resolve();
        return new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
          s.async = true;
          s.onload = () => resolve();
          s.onerror = () => reject(new Error("Failed to load EmailJS SDK"));
          document.head.appendChild(s);
        });
      }

      try {
        await loadEmailJSSDK();
        if (!window.emailjs) throw new Error("EmailJS not available");
        if (EMAILJS_USER_ID && !EMAILJS_USER_ID.includes("YOUR_")) {
          try {
            window.emailjs.init(EMAILJS_USER_ID);
          } catch (e) {
            /* ignore */
          }
        }

        if (EMAILJS_SERVICE_ID.includes("YOUR_") || EMAILJS_TEMPLATE_ID.includes("YOUR_")) {
          await new Promise((r) => setTimeout(r, 1200));
        } else {
          await window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, "#contact-form");
        }

        sLoad.style.display = "none";
        sDone.style.display = "inline-flex";
        btn.style.background = "#047857";

        setTimeout(() => {
          form.reset();
          sDone.style.display = "none";
          sText.style.display = "inline-flex";
          btn.disabled = false;
          btn.style.background = "";
        }, 2200);
      } catch (err) {
        console.error("Contact (EmailJS) error:", err);
        sLoad.style.display = "none";
        sText.style.display = "inline-flex";
        btn.disabled = false;
        alert("Sorry — message failed to send. Please email hello@vvek.dev instead.");
      }
    });

    form.querySelectorAll("input, textarea").forEach((f) => {
      f.addEventListener("input", () => {
        if (f.value.trim()) f.style.borderColor = "";
      });
    });
  } catch (initErr) {
    console.error("[contact] init error", initErr);
  }
})();

/* ── 13. SMOOTH SCROLL FOR ANCHOR LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const t = document.querySelector(href);
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 68, behavior: "smooth" });
  });
});

/* ── 14. FOOTER YEAR ── */
const yearEl = document.getElementById("footer-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ==============================================
   15. INTERACTIVE UI DEMO SECTION
   ============================================== */

/* ─ Demo 1: Dashboard Widget ─ */
(function () {
  const container = document.getElementById("demo-dashboard");
  if (!container) return;

  const DATA = {
    week: { applied: 247, assessed: 164, shortlisted: 43 },
    month: { applied: 1820, assessed: 1140, shortlisted: 312 },
  };

  function animateNum(el, from, to) {
    const dur = 450;
    const t0 = performance.now();
    (function step(now) {
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * ease).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  function updateDashboard(period) {
    const d = DATA[period];
    const max = d.applied;

    animateNum(
      document.getElementById("dw-applied"),
      +document.getElementById("dw-applied").textContent.replace(/,/g, "") || 0,
      d.applied,
    );
    animateNum(
      document.getElementById("dw-assessed"),
      +document.getElementById("dw-assessed").textContent.replace(/,/g, "") || 0,
      d.assessed,
    );
    animateNum(
      document.getElementById("dw-shortlisted"),
      +document.getElementById("dw-shortlisted").textContent.replace(/,/g, "") || 0,
      d.shortlisted,
    );

    const fills = container.querySelectorAll(".dw-bar-fill");
    const labels = container.querySelectorAll(".dw-bar-row > span:last-child");
    const vals = [d.applied, d.assessed, d.shortlisted];
    fills.forEach((f, i) => {
      const pct = Math.round((vals[i] / max) * 100);
      f.style.width = pct + "%";
    });
    labels.forEach((l, i) => {
      l.textContent = vals[i].toLocaleString();
    });
  }

  container.querySelectorAll(".dw-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      container.querySelectorAll(".dw-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      updateDashboard(tab.getAttribute("data-period"));
    });
  });
})();

/* ─ Demo 2: Skill Slider ─ */
(function () {
  const slider = document.getElementById("skill-slider");
  if (!slider) return;
  const valEl = document.getElementById("sl-value");
  const labelEl = document.getElementById("sl-label");
  const descEl = document.getElementById("sl-desc");
  const compFill = document.getElementById("sl-comp-fill");
  const compMark = document.getElementById("sl-comp-marker");

  const levels = [
    {
      min: 0,
      max: 24,
      label: "Beginner",
      desc: "Just getting started. This is where every expert once stood — the important thing is to be curious and consistent.",
    },
    {
      min: 25,
      max: 49,
      label: "Learning",
      desc: "Building foundational knowledge. You can follow tutorials and understand basic patterns. Keep shipping small projects.",
    },
    {
      min: 50,
      max: 69,
      label: "Proficient",
      desc: "You understand the core concepts and can work independently on standard tasks. Ready for real team contribution.",
    },
    {
      min: 70,
      max: 84,
      label: "Advanced",
      desc: "You're comfortable with hooks, component patterns, and state management. You understand the why behind the how.",
    },
    {
      min: 85,
      max: 100,
      label: "Expert",
      desc: "Deep mastery. You can design systems, mentor others, debug edge cases, and make architectural decisions confidently.",
    },
  ];

  function getLevel(v) {
    return levels.find((l) => v >= l.min && v <= l.max) || levels[0];
  }

  function updateSlider(val) {
    const lv = getLevel(val);
    valEl.textContent = val;
    labelEl.textContent = lv.label;
    descEl.textContent = lv.desc;
    compFill.style.width = val + "%";
    compMark.style.left = val + "%";
  }

  slider.addEventListener("input", () => updateSlider(+slider.value));
  updateSlider(+slider.value);
})();

/* ─ Demo 3: Sortable Table ─ */
(function () {
  const tbody = document.getElementById("dt-body");
  if (!tbody) return;

  const rawData = [
    { name: "Priya Sharma", score: 87, time: "22m", status: "pass" },
    { name: "Rahul Gupta", score: 54, time: "38m", status: "fail" },
    { name: "Ananya Singh", score: 92, time: "18m", status: "pass" },
    { name: "Kiran Mehta", score: 71, time: "29m", status: "pass" },
    { name: "Aditya Kumar", score: 48, time: "41m", status: "pend" },
  ];

  let data = [...rawData];
  let sortCol = null;
  let sortDir = 1;
  let searchQ = "";

  const statusMap = { pass: "Passed", fail: "Failed", pend: "Pending" };

  function timeToMin(t) {
    return parseInt(t, 10);
  }

  function renderTable() {
    const filtered = data.filter((r) => r.name.toLowerCase().includes(searchQ.toLowerCase()));
    const countEl = document.getElementById("dt-count");
    if (countEl) countEl.textContent = `${filtered.length} of ${data.length}`;

    tbody.innerHTML = filtered
      .map(
        (r) => `
      <tr>
        <td>${r.name}</td>
        <td>${r.score}%</td>
        <td>${r.time}</td>
        <td><span class="dt-badge dt-${r.status}">${statusMap[r.status]}</span></td>
      </tr>
    `,
      )
      .join("");
  }

  function sortBy(col) {
    if (sortCol === col) sortDir *= -1;
    else {
      sortCol = col;
      sortDir = 1;
    }

    data.sort((a, b) => {
      let va = a[col],
        vb = b[col];
      if (col === "time") {
        va = timeToMin(va);
        vb = timeToMin(vb);
      }
      if (typeof va === "string") return va.localeCompare(vb) * sortDir;
      return (va - vb) * sortDir;
    });

    document.querySelectorAll(".dt-th.sortable").forEach((th) => {
      th.classList.remove("sort-asc", "sort-desc");
      if (th.getAttribute("data-col") === col) {
        th.classList.add(sortDir === 1 ? "sort-asc" : "sort-desc");
      }
    });

    renderTable();
  }

  document.querySelectorAll(".dt-th.sortable").forEach((th) => {
    th.addEventListener("click", () => sortBy(th.getAttribute("data-col")));
  });

  const searchEl = document.getElementById("dt-search");
  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      searchQ = e.target.value;
      renderTable();
    });
  }

  renderTable();
})();

/* ─ Demo 4: Micro-interactions ─ */
(function () {
  // Like button
  const likeBtn = document.getElementById("micro-like");
  const likeCount = document.getElementById("like-count");
  if (likeBtn && likeCount) {
    let liked = false;
    let count = 24;
    likeBtn.addEventListener("click", () => {
      liked = !liked;
      count = liked ? count + 1 : count - 1;
      likeBtn.classList.toggle("liked", liked);
      likeCount.textContent = count;

      if (liked) {
        const icon = likeBtn.querySelector("i");
        icon.animate([{ transform: "scale(1)" }, { transform: "scale(1.45)" }, { transform: "scale(1)" }], {
          duration: 300,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        });
      }
    });
  }

  // Copy button
  const copyBtn = document.getElementById("micro-copy");
  const copyIcon = document.getElementById("micro-copy-icon");
  if (copyBtn && copyIcon) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard
        .writeText("npm install vivek-ui")
        .then(() => {
          copyBtn.classList.add("copied");
          copyIcon.className = "fas fa-check";
          setTimeout(() => {
            copyBtn.classList.remove("copied");
            copyIcon.className = "fas fa-copy";
          }, 2000);
        })
        .catch(() => {
          copyBtn.classList.add("copied");
          copyIcon.className = "fas fa-check";
          setTimeout(() => {
            copyBtn.classList.remove("copied");
            copyIcon.className = "fas fa-copy";
          }, 2000);
        });
    });
  }

  // Progress button
  const progBtn = document.getElementById("micro-progress");
  if (progBtn) {
    let running = false;
    progBtn.addEventListener("click", () => {
      if (running) return;
      running = true;
      const bar = progBtn.querySelector(".mpb-bar");
      const text = progBtn.querySelector(".mpb-text");

      text.textContent = "Deploying…";
      bar.style.transition = "width 1.4s linear";
      bar.style.width = "100%";

      setTimeout(() => {
        text.textContent = "✓ Deployed!";
        progBtn.style.background = "#047857";
      }, 1450);

      setTimeout(() => {
        bar.style.transition = "none";
        bar.style.width = "0";
        text.textContent = "Deploy UI";
        progBtn.style.background = "";
        running = false;
      }, 2900);
    });
  }
})();
