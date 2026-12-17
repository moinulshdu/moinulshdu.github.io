(function () {
  // Mobile menu
  var t = document.querySelector(".nav-toggle"), nav = document.getElementById("site-nav");
  if (t && nav) t.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    t.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Light / dark theme switch (remembers your choice; otherwise follows the device setting)
  var tt = document.querySelector(".theme-toggle");
  if (tt) tt.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Show the "Private" menu item only on a device where you are signed in.
  try { if (localStorage.getItem("ms-private-nav") === "1") { var p = document.querySelector(".nav-private"); if (p) p.hidden = false; } } catch (e) {}

  // Download counts from GitHub Releases (cached for 6 hours per visitor).
  var USER = "moinulshdu", TTL = 6 * 3600 * 1000;
  function fmt(n) { return n >= 10000 ? Math.round(n / 1000) + "k" : n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n); }
  function getRepo(repo) {
    var key = "gh-dl-" + repo, cached = null;
    try { cached = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
    if (cached && Date.now() - cached.t < TTL) return Promise.resolve(cached);
    return fetch("https://api.github.com/repos/" + USER + "/" + repo + "/releases?per_page=100", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (rels) {
        var n = 0; rels.forEach(function (rel) { (rel.assets || []).forEach(function (a) { n += a.download_count || 0; }); });
        var latest = rels.filter(function (r) { return !r.draft && !r.prerelease; })[0];
        var out = { t: Date.now(), n: n, v: latest ? latest.tag_name : "" };
        try { localStorage.setItem(key, JSON.stringify(out)); } catch (e) {}
        return out;
      })
      .catch(function () { return cached; });
  }
  var repos = {};
  document.querySelectorAll("[data-repo],[data-repo-version]").forEach(function (el) { repos[el.dataset.repo || el.dataset.repoVersion] = 1; });
  Object.keys(repos).forEach(function (repo) {
    getRepo(repo).then(function (d) {
      document.querySelectorAll('[data-repo="' + repo + '"]').forEach(function (el) {
        var n = el.querySelector(".dl-n");
        if (!d) { el.classList.add("dl-unknown"); if (n) n.textContent = "–"; return; }
        if (n) n.textContent = fmt(d.n);
        el.title = d.n.toLocaleString() + " downloads";
        el.setAttribute("aria-label", d.n.toLocaleString() + " downloads");
      });
      document.querySelectorAll('[data-repo-version="' + repo + '"]').forEach(function (el) {
        if (d && d.v) { el.textContent = "Latest: " + d.v; el.hidden = false; }
      });
    });
  });

  // Screenshot lightbox
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var img = lb.querySelector("img");
    document.querySelectorAll("a.shot").forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); img.src = a.href; img.alt = a.querySelector("img").alt; lb.hidden = false; });
    });
    lb.addEventListener("click", function () { lb.hidden = true; img.src = ""; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.hidden = true; });
  }

  // Copy buttons (citation box): copy the text of the element named in data-copy
  document.querySelectorAll(".copy-btn[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = document.querySelector(b.dataset.copy); if (!el) return;
      var text = el.textContent.trim();
      var done = function () { b.textContent = "Copied \u2713"; b.classList.add("done"); setTimeout(function () { b.textContent = "Copy"; b.classList.remove("done"); }, 1800); };
      var fallback = function () {
        var r = document.createRange(); r.selectNodeContents(el);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        try { if (document.execCommand("copy")) { done(); sel.removeAllRanges(); return; } } catch (e) { /* leave it selected */ }
        b.textContent = "Press Ctrl+C";
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    });
  });

  // Share buttons (Learn › Links): the phone's share menu where there is one, else copy the link
  document.querySelectorAll(".share-btn[data-url]").forEach(function (b) {
    b.addEventListener("click", function () {
      var url = b.dataset.url, title = b.dataset.title || document.title;
      var label = b.textContent;
      var done = function (text) { b.textContent = text; b.classList.add("done"); setTimeout(function () { b.textContent = label; b.classList.remove("done"); }, 1800); };
      var copy = function () {
        var ok = function () { done("Link copied \u2713"); };
        var manual = function () { window.prompt("Copy this link:", url); };
        if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(ok, manual); return; }
        var t = document.createElement("textarea"); t.value = url; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        try { if (document.execCommand("copy")) ok(); else manual(); } catch (e) { manual(); }
        document.body.removeChild(t);
      };
      var phone = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      if (phone && navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); } else { copy(); }
    });
  });

  // Copy button on every code block in a page's text (guides, articles, courses)
  document.querySelectorAll(".prose pre").forEach(function (pre) {
    if (pre.closest(".cite-box")) return;  // the citation box has its own Copy button
    var box = document.createElement("div");
    box.className = "code-wrap";
    pre.parentNode.insertBefore(box, pre);
    box.appendChild(pre);
    var b = document.createElement("button");
    b.type = "button";
    b.className = "code-copy";
    b.textContent = "Copy";
    b.setAttribute("aria-label", "Copy this code");
    box.appendChild(b);
    b.addEventListener("click", function () {
      var text = (pre.querySelector("code") || pre).innerText.replace(/\n+$/, "");
      var done = function (t) { b.textContent = t; b.classList.add("done"); setTimeout(function () { b.textContent = "Copy"; b.classList.remove("done"); }, 1600); };
      var fallback = function () {
        var t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        try { done(document.execCommand("copy") ? "Copied \u2713" : "Press Ctrl+C"); } catch (e) { done("Press Ctrl+C"); }
        document.body.removeChild(t);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done("Copied \u2713"); }, fallback); else fallback();
    });
  });
})();
