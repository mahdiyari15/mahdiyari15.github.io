// Small progressive enhancements; every page works without JavaScript.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  // theme toggle (saved per visitor)
  var toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // mobile menu
  var menu = document.getElementById("menu-btn"), links = document.getElementById("nav-links");
  if (menu && links) {
    menu.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); menu.focus(); }
    });
  }

  // kinetic headings: split into letters (screen readers keep the plain text)
  document.querySelectorAll(".kinetic").forEach(function (h) {
    var text = h.textContent.trim();
    h.setAttribute("aria-label", text);
    h.textContent = "";
    var i = 0;
    text.split(/\s+/).forEach(function (word, w) {
      if (w) h.appendChild(document.createTextNode(" "));   // lines may break only between words
      var ws = document.createElement("span");
      ws.className = "word";
      ws.setAttribute("aria-hidden", "true");
      Array.from(word).forEach(function (c) {
        var s = document.createElement("span");
        s.className = "ch"; s.textContent = c; s.style.transitionDelay = Math.min(i++ * 24, 900) + "ms";
        ws.appendChild(s);
      });
      h.appendChild(ws);
      i++;
    });
  });

  // reveal blocks when they scroll into view
  var targets = document.querySelectorAll(".kinetic, .card, .mcard, .tile, .entry, .pubs > li, .honors li, .stat, .flow li, .fig, .two-col > div");
  targets.forEach(function (el) { if (!el.classList.contains("kinetic")) el.classList.add("reveal"); });
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  // spotlight that follows the cursor on cards
  document.querySelectorAll(".spot").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  // attention-weight heat map in the home hero: one "query row" lights up at a time
  var attn = document.getElementById("attn");
  if (attn) {
    var N = 8, cells = [];
    for (var i = 0; i < N * N; i++) { var c = document.createElement("i"); attn.appendChild(c); cells.push(c); }
    var paint = function () {
      for (var r = 0; r < N; r++) {
        var peak = Math.floor(Math.random() * N), w = [], sum = 0;   // a softmax-like row: one peak plus noise
        for (var k = 0; k < N; k++) { var v = Math.exp(-Math.abs(k - peak) * 1.3 + Math.random() * 0.6); w.push(v); sum += v; }
        for (var k2 = 0; k2 < N; k2++) cells[r * N + k2].style.opacity = (0.04 + 0.5 * w[k2] / sum).toFixed(3);
      }
    };
    paint();
    if (!reduce) setInterval(paint, 2600);
  }

  // project pages: highlight the table-of-contents entry of the section in view
  var tocLinks = Array.from(document.querySelectorAll(".side-toc a[href^='#']"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var setActive = function (id) {
      tocLinks.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("active", on);
        if (on && a.scrollIntoView && window.innerWidth <= 980) {
          var bar = a.closest("ol");
          if (bar) bar.scrollTo({ left: a.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
        }
      });
    };
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-30% 0px -60% 0px" });
    tocLinks.forEach(function (a) { var s = document.getElementById(a.getAttribute("href").slice(1)); if (s) so.observe(s); });
  }

  // copy buttons (BibTeX)
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var src = document.getElementById(btn.getAttribute("data-copy"));
      if (!src) return;
      var text = src.textContent;
      var done = function () { var t = btn.textContent; btn.textContent = "copied"; setTimeout(function () { btn.textContent = t; }, 1400); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
      else { var r = document.createRange(); r.selectNodeContents(src); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
    });
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
