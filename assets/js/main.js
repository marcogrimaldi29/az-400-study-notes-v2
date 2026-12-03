/* =====================================================================
   AZ-400 Study Notes v2 — shared behaviour
   Injects header/footer, builds TOC, animates progress bars,
   handles theme toggle, mobile nav, Mermaid rendering, and makes
   sideways-scrolling blocks reachable by keyboard.
   ===================================================================== */
(function () {
  "use strict";

  // ---- path helper: resolve asset/links relative to the site root ----
  // The home page lives at the site root; every other page lives in its own
  // folder (e.g. /domain-1-processes/) for clean, extensionless URLs. The
  // Domain 3 sub-objectives nest one level deeper. ROOT is the relative prefix
  // back to the site root ("", "../" or "../../"), derived from this script's
  // own src so it works at any depth.
  var ROOT = (function () {
    var s = document.currentScript;
    if (!s) {
      var all = document.getElementsByTagName("script");
      for (var i = 0; i < all.length; i++) {
        if (/assets\/js\/main\.js/.test(all[i].getAttribute("src") || "")) { s = all[i]; break; }
      }
    }
    var m = (s && (s.getAttribute("src") || "")).match(/^(.*?)assets\/js\/main\.js/);
    return m ? m[1] : "";
  })();

  // href: "" means the site root (resolved to "./" or "../" via ROOT below).
  // A page with `children` renders as a hover/focus dropdown in the top nav —
  // Domain 3 is 50–55% of the exam and splits into six sub-objectives, which
  // would otherwise overflow the header.
  var PAGES = [
    { id: "home",       href: "",                        label: "Home" },
    { id: "processes",  href: "domain-1-processes/",     label: "1 · Processes" },
    { id: "source",     href: "domain-2-source-control/", label: "2 · Source Control" },
    {
      id: "pipelines", href: "domain-3-pipelines/", label: "3 · Pipelines",
      children: [
        { id: "packages",    href: "domain-3-pipelines/package-management/",     label: "3.1 · Package management" },
        { id: "testing",     href: "domain-3-pipelines/testing/",                label: "3.2 · Testing strategy" },
        { id: "yaml",        href: "domain-3-pipelines/pipelines/",              label: "3.3 · Pipelines" },
        { id: "deployments", href: "domain-3-pipelines/deployments/",            label: "3.4 · Deployments" },
        { id: "iac",         href: "domain-3-pipelines/infrastructure-as-code/", label: "3.5 · Infrastructure as code" },
        { id: "maintain",    href: "domain-3-pipelines/maintain/",               label: "3.6 · Maintain pipelines" }
      ]
    },
    { id: "security",   href: "domain-4-security/",        label: "4 · Security" },
    { id: "instrument", href: "domain-5-instrumentation/", label: "5 · Instrumentation" },
    { id: "tips",       href: "exam-tips/",                label: "Exam Tips" },
    { id: "resources",  href: "resources/",                label: "Resources" }
  ];

  // Resolve a page href against ROOT, never yielding an empty href.
  function pageHref(href) { return (ROOT + href) || "./"; }

  var REPO_URL = "https://github.com/marcogrimaldi29/az-400-study-notes-v2";
  var LINKEDIN_URL = "https://www.linkedin.com/in/marco-grimaldi29/";
  var GITHUB_ICON = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  var LINKEDIN_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>';

  // ---------- THEME ----------
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("az400v2-theme", t); } catch (e) {}
    var btn = document.getElementById("theme-btn");
    if (btn) btn.textContent = t === "dark" ? "☀️" : "🌙";
    // re-render mermaid for theme change
    if (window.__mermaidReady) renderMermaid(true);
  }
  function initTheme() {
    var saved;
    try { saved = localStorage.getItem("az400v2-theme"); } catch (e) {}
    if (!saved) saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(saved);
  }

  // ---------- HEADER ----------
  function navLink(p, current, extraClass) {
    var cls = (p.id === current ? "active " : "") + (extraClass || "");
    return '<a class="' + cls.trim() + '" href="' + pageHref(p.href) + '">' + p.label + "</a>";
  }

  function buildHeader() {
    var current = document.body.getAttribute("data-page") || "home";

    var nav = PAGES.map(function (p) {
      if (!p.children) return navLink(p, current);
      // Group is highlighted when the active page is the hub or any child.
      var inGroup = p.id === current || p.children.some(function (c) { return c.id === current; });
      return '<span class="nav-group">' +
        '<button class="nav-group-btn' + (inGroup ? " active" : "") + '" type="button" aria-expanded="false" aria-controls="nav-drop-' + p.id + '">' + p.label + "</button>" +
        '<span class="nav-drop" id="nav-drop-' + p.id + '">' +
          navLink(p, current) +
          p.children.map(function (c) { return navLink(c, current, "sub"); }).join("") +
        "</span>" +
      "</span>";
    }).join("");

    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<button class="icon-btn nav-toggle" id="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="top-nav"><span aria-hidden="true">☰</span></button>' +
      '<a class="brand" href="' + pageHref("") + '">' +
        '<img src="' + ROOT + 'assets/images/site-mark-no-bg.png" alt="">' +
        '<span><span class="brand-full">AZ-400 </span>Study Notes</span>' +
      "</a>" +
      '<nav class="top-nav" id="top-nav" aria-label="Main">' + nav + "</nav>" +
      '<div class="header-tools">' +
        '<a class="ghub-link" href="' + REPO_URL + '/" target="_blank" rel="noopener" title="Star on GitHub">' +
          '<span aria-hidden="true">★ <span>on</span></span> ' + GITHUB_ICON +
          '<span class="visually-hidden">Star on GitHub</span>' +
        "</a>" +
      "</div>";
    document.body.insertBefore(header, document.body.firstChild);

    // Skip link: the first stop on every page, ahead of the header's links.
    var main = document.querySelector("main");
    if (main) {
      if (!main.id) main.id = "main";
      main.setAttribute("tabindex", "-1");
      var skip = document.createElement("a");
      skip.className = "skip-link";
      skip.href = "#" + main.id;
      skip.textContent = "Skip to content";
      document.body.insertBefore(skip, document.body.firstChild);
    }

    // Mobile menu drawer (below 1,180 px): reports its state, and Esc closes it.
    var toggle = document.getElementById("nav-toggle");
    var topNav = document.getElementById("top-nav");
    function setMenu(open) {
      topNav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    toggle.addEventListener("click", function () {
      setMenu(!topNav.classList.contains("open"));
    });

    // Domain 3 dropdown: opens on hover, focus or click. aria-expanded follows
    // whether it's showing, and Esc dismisses it until the pointer or focus
    // leaves (WCAG 1.4.13).
    var groups = header.querySelectorAll(".nav-group");
    function sync(g) {
      var shown = !g.classList.contains("dismissed") &&
        (g.classList.contains("open") || g.matches(":hover") || g.contains(document.activeElement));
      g.querySelector(".nav-group-btn").setAttribute("aria-expanded", shown ? "true" : "false");
    }
    groups.forEach(function (g) {
      var btn = g.querySelector(".nav-group-btn");
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var wasOpen = g.classList.contains("open") && !g.classList.contains("dismissed");
        groups.forEach(function (o) { o.classList.remove("open", "dismissed"); sync(o); });
        if (!wasOpen) g.classList.add("open");
        sync(g);
      });
      g.addEventListener("mouseenter", function () { sync(g); });
      g.addEventListener("mouseleave", function () {
        if (!g.contains(document.activeElement)) g.classList.remove("dismissed");
        sync(g);
      });
      g.addEventListener("focusin", function () { sync(g); });
      g.addEventListener("focusout", function (e) {
        if (!g.contains(e.relatedTarget)) { g.classList.remove("open", "dismissed"); }
        setTimeout(function () { sync(g); }, 0);
      });
    });
    document.addEventListener("click", function () {
      groups.forEach(function (g) { g.classList.remove("open"); sync(g); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      groups.forEach(function (g) {
        var btn = g.querySelector(".nav-group-btn");
        if (btn.getAttribute("aria-expanded") === "true") {
          g.classList.remove("open");
          g.classList.add("dismissed");
          if (g.contains(document.activeElement)) btn.focus();
          sync(g);
        }
      });
      if (topNav.classList.contains("open")) {
        var inside = topNav.contains(document.activeElement);
        setMenu(false);
        if (inside) toggle.focus();
      }
    });
  }

  // ---------- RETIREMENT BANNER ----------
  // Exam AZ-400, Microsoft Certified: DevOps Engineer Expert and its renewal
  // assessment retire on February 1, 2027, per the official study guide and
  // Microsoft's exam retirement list. The study guide gives no time of day, so
  // the banner only switches to past tense once February 1 has ended in every
  // US time zone (Feb 2 2027 12:00 UTC). Full details: Resources → #retirement.
  var RETIREMENT_PAST_UTC = Date.UTC(2027, 1, 2, 12, 0);
  function buildRetirementBanner() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var retired = Date.now() >= RETIREMENT_PAST_UTC;
    var bar = document.createElement("section");
    bar.className = "retire-banner";
    bar.setAttribute("aria-label", "Exam retirement notice");
    bar.innerHTML =
      '<span class="rb-icon" aria-hidden="true">📅</span>' +
      "<span>" +
        (retired
          ? "<strong>Exam AZ-400 retired on February 1, 2027.</strong> These notes stay online for reference. Its successor is "
          : "<strong>Exam AZ-400 retires on February 1, 2027</strong>, together with the DevOps Engineer Expert certification and its renewal. Its successor is ") +
        "<strong>Exam AZ-401</strong> (Agentic DevOps Engineer Expert). " +
        '<a href="' + pageHref("resources/") + '#retirement">What this means →</a>' +
      "</span>";
    header.parentNode.insertBefore(bar, header.nextSibling);
  }

  // ---------- FOOTER ----------
  function buildFooter() {
    var f = document.createElement("footer");
    f.className = "site-footer";
    f.innerHTML =
      '<div class="footer-inner">' +
        '<div class="footer-col footer-col-author">' +
          '<div class="author-card">' +
            '<img src="' + ROOT + 'assets/images/marcogrimaldi29.jpg" alt="Marco Grimaldi">' +
            '<div>' +
              '<span class="maintainer-badge">Maintainer</span>' +
              '<div class="ac-name">Marco Grimaldi</div>' +
              '<div class="ac-role">Cloud Solution Architect</div>' +
              '<div class="author-links">' +
                '<a href="https://github.com/marcogrimaldi29" target="_blank" rel="noopener">' + GITHUB_ICON + ' GitHub</a>' +
                '<a href="https://www.linkedin.com/in/marco-grimaldi29/" target="_blank" rel="noopener">in LinkedIn</a>' +
                '<a href="https://marcogrimaldi29.com/" target="_blank" rel="noopener"><img src="' + ROOT + 'assets/images/site-mark-no-bg.png" alt="" width="16" height="16" style="display:block"> Website</a>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="star-cta">' +
            '<p>⭐ <strong>Found these notes helpful?</strong> Starring the repo on GitHub helps other AZ-400 candidates find them, or connect with me on LinkedIn.</p>' +
            '<div class="support-actions">' +
              '<a class="support-btn support-btn--star" href="' + REPO_URL + '" target="_blank" rel="noopener">' + GITHUB_ICON + ' Star the repo on GitHub</a>' +
              '<a class="support-btn support-btn--linkedin" href="' + LINKEDIN_URL + '" target="_blank" rel="noopener">' + LINKEDIN_ICON + ' Connect on LinkedIn</a>' +
            "</div>" +
          "</div>" +
          '<div class="issue-note">🐞 <strong>Spotted a mistake?</strong> Azure DevOps and GitHub change fast, so if something here is wrong or out of date, please <a href="' + REPO_URL + '/issues" target="_blank" rel="noopener">report an issue on GitHub</a>.</div>' +
        "</div>" +
        '<div class="footer-col">' +
          '<h2 class="footer-title">Skill Domains</h2>' +
          '<a href="' + ROOT + 'domain-1-processes/">1 · Processes &amp; communications</a>' +
          '<a href="' + ROOT + 'domain-2-source-control/">2 · Source control strategy</a>' +
          '<a href="' + ROOT + 'domain-3-pipelines/">3 · Build &amp; release pipelines</a>' +
          '<a href="' + ROOT + 'domain-4-security/">4 · Security &amp; compliance</a>' +
          '<a href="' + ROOT + 'domain-5-instrumentation/">5 · Instrumentation strategy</a>' +
          '<a href="' + ROOT + 'exam-tips/">Exam tips &amp; caveats</a>' +
          '<a href="' + ROOT + 'resources/">Resources &amp; study plan</a>' +
        "</div>" +
        '<div class="footer-col">' +
          '<h2 class="footer-title">Official Resources</h2>' +
          '<a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-400" target="_blank" rel="noopener">AZ-400 Study Guide</a>' +
          '<a href="https://aka.ms/AZ400-PA" target="_blank" rel="noopener">Practice assessment</a>' +
          '<a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-401" target="_blank" rel="noopener">AZ-401 Study Guide (successor)</a>' +
          '<a href="https://learn.microsoft.com/en-us/azure/devops/" target="_blank" rel="noopener">Azure DevOps docs</a>' +
          '<a href="https://docs.github.com/en/actions" target="_blank" rel="noopener">GitHub Actions docs</a>' +
          '<a href="https://learn.microsoft.com/en-us/azure/azure-monitor/" target="_blank" rel="noopener">Azure Monitor docs</a>' +
          '<a href="https://learn.microsoft.com/en-us/devops/" target="_blank" rel="noopener">DevOps resource center</a>' +
        "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
        "<span>© " + new Date().getFullYear() + " Marco Grimaldi · For study &amp; learning purposes only. Always verify against the official Microsoft documentation.</span>" +
        "<span>Built with HTML · CSS · JS · Mermaid · Cookieless analytics by Umami</span>" +
      "</div>";
    document.body.appendChild(f);
  }

  // ---------- TOC ----------
  function buildTOC() {
    var tocNav = document.getElementById("toc-list");
    var content = document.querySelector(".content");
    if (!tocNav || !content) return;
    var heads = content.querySelectorAll("h2, h3:not(.card-title)");
    var ul = document.createElement("ul");
    heads.forEach(function (h) {
      if (!h.id) h.id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.replace(/^\s*\d+(\.\d+)*\s*/, "");
      a.className = h.tagName === "H3" ? "toc-h3" : "toc-h2";
      li.appendChild(a);
      ul.appendChild(li);
    });
    tocNav.appendChild(ul);

    // scrollspy
    var links = tocNav.querySelectorAll("a");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          if (map[e.target.id]) map[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
    heads.forEach(function (h) { obs.observe(h); });
  }

  // ---------- PROGRESS BARS ----------
  function animateProgress() {
    var bars = document.querySelectorAll(".progress > span[data-pct]");
    if (!bars.length) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.width = e.target.getAttribute("data-pct") + "%";
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(function (b) { obs.observe(b); });
  }

  // ---------- FLOATING BUTTONS (home + theme + back to top) ----------
  function backToTop() {
    var buttons = [];
    var isHome = (document.body.getAttribute("data-page") || "home") === "home";

    // Back to top (bottom-most)
    var btn = document.createElement("button");
    btn.className = "icon-btn float-btn back-top";
    btn.innerHTML = "↑";
    btn.setAttribute("aria-label", "Back to top");
    btn.setAttribute("title", "Back to top");
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    buttons.push(btn);

    // Theme toggle (middle)
    var theme = document.createElement("button");
    theme.id = "theme-btn";
    theme.className = "icon-btn float-btn float-theme";
    theme.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";
    theme.setAttribute("aria-label", "Toggle theme");
    theme.setAttribute("title", "Toggle light/dark");
    theme.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    });
    buttons.push(theme);

    // Home (top-most) — omitted on the home page where it would be redundant
    if (!isHome) {
      var home = document.createElement("a");
      home.className = "icon-btn float-btn float-home";
      home.innerHTML = "🏠";
      home.href = pageHref("");
      home.setAttribute("aria-label", "Back to home");
      home.setAttribute("title", "Home");
      buttons.push(home);
    }

    // The buttons share one labelled region, so they aren't stray content
    // outside the page's landmarks.
    var tools = document.createElement("div");
    tools.className = "float-tools";
    tools.setAttribute("role", "region");
    tools.setAttribute("aria-label", "Page tools");
    buttons.forEach(function (b) { tools.appendChild(b); });
    document.body.appendChild(tools);

    window.addEventListener("scroll", function () {
      var show = window.scrollY > 600;
      buttons.forEach(function (b) { b.classList.toggle("show", show); });
    }, { passive: true });
  }

  // ---------- MERMAID ----------
  function mermaidTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "neutral";
  }
  // Mermaid's dark theme falls below 4.5:1 in places: edge labels are #ccc on
  // #585858 (4.43:1), and some git-graph branch names are light grey on a
  // mid-tone branch colour (down to 2.5:1). A darker edge-label background, and
  // black or white branch names (whichever contrasts more with each branch
  // colour, git0–git7), keep every label at 4.5:1 or more.
  function mermaidThemeVariables() {
    if (mermaidTheme() !== "dark") return {};
    return {
      edgeLabelBackground: "#3a3f4b",
      gitBranchLabel0: "#000000", gitBranchLabel1: "#ffffff",
      gitBranchLabel2: "#000000", gitBranchLabel3: "#ffffff",
      gitBranchLabel4: "#ffffff", gitBranchLabel5: "#ffffff",
      gitBranchLabel6: "#000000", gitBranchLabel7: "#000000",
      commitLabelColor: "#f0f0f0"
    };
  }
  // Name each diagram after its caption, so a screen reader announces what the
  // diagram shows (WCAG 1.1.1). Mermaid replaces the SVG on every theme switch.
  var capCount = 0;
  function labelDiagrams() {
    document.querySelectorAll(".mermaid-wrap").forEach(function (wrap) {
      var cap = wrap.querySelector(".mm-cap");
      var svg = wrap.querySelector(".mermaid svg");
      if (!cap || !svg) return;
      if (!cap.id) cap.id = "diagram-caption-" + (++capCount);
      wrap.setAttribute("role", "figure");
      wrap.setAttribute("aria-labelledby", cap.id);
      svg.setAttribute("aria-labelledby", cap.id);
    });
    observeScrollRegions();
  }
  // Each diagram's original source, kept as a detached DOM clone rather than an
  // HTML string. Restoring it re-attaches copies of the original nodes, so no
  // markup is ever re-parsed from page text (CodeQL js/xss-through-dom), escaped
  // text like &lt; stays text, and <br/> line breaks survive a theme switch.
  var mermaidSrc = new WeakMap();
  function renderMermaid(reRender) {
    if (!window.mermaid) return;
    var nodes = document.querySelectorAll(".mermaid");
    if (!nodes.length) return;
    if (reRender) {
      nodes.forEach(function (n) {
        var src = mermaidSrc.get(n);
        if (!src) return;
        n.removeAttribute("data-processed");
        n.textContent = "";
        n.appendChild(src.cloneNode(true));
      });
    } else {
      nodes.forEach(function (n) {
        if (mermaidSrc.has(n)) return;
        var range = document.createRange();
        range.selectNodeContents(n);
        mermaidSrc.set(n, range.cloneContents());
      });
    }
    window.mermaid.initialize({
      startOnLoad: false, theme: mermaidTheme(), themeVariables: mermaidThemeVariables(), securityLevel: "strict",
      fontFamily: '"Segoe UI", system-ui, sans-serif',
      flowchart: { curve: "basis", useMaxWidth: true }
    });
    try {
      Promise.resolve(window.mermaid.run({ nodes: nodes }))
        .then(labelDiagrams, function (e) { console.warn("mermaid", e); });
    } catch (e) { console.warn("mermaid", e); }
    window.__mermaidReady = true;
  }
  // Pinned to an exact version with a Subresource Integrity hash: the browser
  // refuses to run the file if the CDN ever serves different bytes. When
  // upgrading, take the new hash from
  // https://data.jsdelivr.com/v1/packages/npm/mermaid@<version>?structure=flat
  function loadMermaid() {
    if (!document.querySelector(".mermaid")) return;
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/mermaid@10.9.8/dist/mermaid.min.js";
    s.integrity = "sha256-jWB9fvHQd6iqIC4Y5iISv6mSxov+q8XPRdUaEo/mZ10=";
    s.crossOrigin = "anonymous";
    s.onload = function () { renderMermaid(false); };
    document.head.appendChild(s);
  }

  // ---------- SCROLL REGIONS ----------
  // Wide tables, code blocks and diagrams scroll sideways on narrow screens.
  // Without a tab stop, someone who can't use a mouse or touch has no way to
  // scroll them (WCAG 2.1.1). Only containers that actually overflow become
  // focusable, so wide screens get no extra tab stops, and each one is labelled
  // as a region so a screen reader says what has received focus.
  var SCROLL_SELECTOR = ".table-wrap, pre.code, .mermaid-wrap";
  var scrollObserver = window.ResizeObserver ? new ResizeObserver(function (entries) {
    entries.forEach(function (entry) { updateScrollRegion(entry.target); });
  }) : null;

  function scrollLabel(el) {
    if (el.classList.contains("mermaid-wrap")) {
      var cap = el.querySelector(".mm-cap");
      return cap ? "Diagram: " + cap.textContent.trim() : "Diagram";
    }
    if (el.matches("pre")) {
      var head = el.parentElement && el.parentElement.querySelector(".code-head");
      return head ? "Code: " + head.textContent.replace(/\s+/g, " ").trim() : "Code";
    }
    var heading = "";
    var hs = document.querySelectorAll("main h2, main h3");
    for (var i = 0; i < hs.length; i++) {
      if (!(hs[i].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) break;
      heading = hs[i].textContent.replace(/\s+/g, " ").trim();
    }
    return heading ? "Table: " + heading : "Table";
  }

  // Several tables or code blocks can sit under one heading, so number repeats
  // ("Table: Key Vault (2)") to keep every region's name unique.
  function uniqueLabel(el) {
    var base = scrollLabel(el), name = base, n = 1;
    var taken = {};
    document.querySelectorAll("[data-scroll-region][aria-label]").forEach(function (o) {
      if (o !== el) taken[o.getAttribute("aria-label")] = true;
    });
    while (taken[name]) name = base + " (" + (++n) + ")";
    return name;
  }

  function updateScrollRegion(el) {
    var scrolls = el.scrollWidth > el.clientWidth + 1;
    var managed = el.hasAttribute("data-scroll-region");
    if (scrolls && !managed && !el.hasAttribute("tabindex")) {
      el.setAttribute("data-scroll-region", "");
      el.tabIndex = 0;
      // A diagram wrapper is already a named figure; it only needs the stop.
      if (!el.classList.contains("mermaid-wrap")) {
        el.setAttribute("role", "region");
        el.setAttribute("aria-label", uniqueLabel(el));
      }
    } else if (!scrolls && managed) {
      el.removeAttribute("data-scroll-region");
      el.removeAttribute("tabindex");
      if (!el.classList.contains("mermaid-wrap")) {
        el.removeAttribute("role");
        el.removeAttribute("aria-label");
      }
    }
  }

  function observeScrollRegions() {
    document.querySelectorAll(SCROLL_SELECTOR).forEach(function (el) {
      updateScrollRegion(el);
      if (scrollObserver) scrollObserver.observe(el);
    });
  }

  // ---------- UMAMI (cookieless analytics) ----------
  // The website ID is injected at deploy time from the UMAMI_WEBSITE_ID secret
  // (see .github/workflows/deploy-pages.yml). The placeholder below is split when
  // compared so the build-time replace never touches the guard string.
  function loadUmami() {
    var id = "__UMAMI_WEBSITE_ID__";
    var unreplaced = "__UMAMI" + "_WEBSITE_ID__";
    if (!id || id === unreplaced) return; // not configured (local dev / secret unset)
    var s = document.createElement("script");
    s.defer = true;
    s.src = "https://cloud.umami.is/script.js";
    s.setAttribute("data-website-id", id);
    document.head.appendChild(s);
  }

  // ---------- INIT ----------
  initTheme();
  loadUmami();
  document.addEventListener("DOMContentLoaded", function () {
    buildHeader();
    buildRetirementBanner();
    buildFooter();
    buildTOC();
    animateProgress();
    backToTop();
    loadMermaid();
    observeScrollRegions();
  });
})();
