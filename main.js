/* Builds the page from content.js. You should not need to edit this file. */
(function () {
  var S = window.SITE, $ = function (id) { return document.getElementById(id); };
  var PREVIEW = document.documentElement.hasAttribute("data-preview");
  if (!S) {
    $("grid").textContent = "content.js has a typing mistake, so projects can't load. Undo your last edit to that file, or check for a missing comma or quote mark.";
    return;
  }
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var list = function (a, f) { return (a || []).map(f).join(""); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var picture = function (o, lazy) {
    return '<img src="' + esc(o.thumb || o.photo) + '" alt="' + esc(o.alt) + '"' + (o.pos ? ' style="object-position:' + esc(o.pos) + '"' : "") + (lazy ? ' loading="lazy" decoding="async"' : "") + ">";
  };

  /* ---------- Experience ---------- */
  var ym = function (s) { var p = s.split("-"); return p[0] * 12 + (+p[1] - 1); };
  var starts = S.experience.map(function (j) { return ym(j.start); });
  var now = new Date(), nowM = now.getFullYear() * 12 + now.getMonth();
  var first = Math.min.apply(null, starts), last = Math.max.apply(null, S.experience.map(function (j) { return j.end ? ym(j.end) : 0; }).concat(starts, nowM));
  var n = last - first + 1, years = "";
  for (var y = Math.floor(first / 12); y <= Math.floor(last / 12); y++) years += '<span style="grid-column:' + (Math.max(y * 12, first) - first + 1) + '">' + y + "</span>";
  var slug = function (s) { return "job-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-"); };
  $("timeline").innerHTML = '<div style="--n:' + n + '"><div class="years" aria-hidden="true">' + years + "</div>" +
    S.experience.slice().sort(function (a, b) { return ym(a.start) - ym(b.start); }).map(function (j) {
      var a = ym(j.start) - first + 1, b = (j.end ? ym(j.end) : last) - first + 2;
      return '<div class="track" data-l="' + esc(j.short) + '"><a class="' + (j.end ? "" : "on") + '" style="grid-column:' + a + "/" + b + '" href="#' + slug(j.short) + '" aria-label="' + esc(j.short + ", " + j.dates) + '" title="' + esc(j.dates) + '">' + esc(j.short) + "</a></div>";
    }).join("") + '</div><p class="tl-note">An arrow marks a current role.</p>';

  $("jobs").innerHTML = list(S.experience, function (j) {
    return '<article class="job" id="' + slug(j.short) + '"><figure class="shot">' + picture(j, true) +
      '<figcaption class="plate">' + "<b>" + esc(j.short) + "</b><span>" + esc(j.dates) + "</span></figcaption></figure><div>" + (j.logo ? '<img class="logo" src="' + esc(j.logo) + '" alt="' + esc(j.short) + ' logo" loading="lazy">' : "") + "<h3>" + esc(j.org) + '</h3><p class="meta"><b>' + esc(j.role) + "</b><br>" + esc(j.where) + "</p>" +
      (j.figure ? '<p class="fig"><b>' + esc(j.figure) + "</b><span>" + esc(j.figureNote) + "</span></p>" : "") +
      '<p class="sum">' + esc(j.summary) + "</p><ul>" + list(j.points, function (p) { return "<li>" + esc(p) + "</li>"; }) + "</ul>" +
      '<div class="rel">' + list(j.projects, function (id) {
        var w = S.work.find(function (x) { return x.id === id; });
        return w ? '<button type="button" data-open="' + esc(id) + '">See ' + esc(w.title) + "</button>" : "";
      }) + "</div></div></article>";
  });

  /* ---------- Work ---------- */
  var shown = S.work, active = "All work";
  var drawGrid = function () {
    shown = S.work.filter(function (w) { return active === "All work" || w.categories.indexOf(active) > -1; });
    $("grid").innerHTML = list(shown, function (w) {
      return '<button type="button" class="card' + (w.wide ? " wide" : "") + '" data-open="' + esc(w.id) + '"><span class="pic">' + picture(w, true) + (w.video ? '<i class="play"></i>' : "") + "</span><span class='t'>" + esc(w.title) + "</span><span class='l'>" + esc(w.line) + "</span></button>";
    });
    $("count").textContent = shown.length + (shown.length === 1 ? " project" : " projects") + " shown";
  };
  var cats = ["All work"].concat(S.categories.filter(function (c) { return S.work.some(function (w) { return w.categories.indexOf(c) > -1; }); }));
  $("filters").innerHTML = list(cats, function (c) { return '<button type="button" aria-pressed="' + (c === active) + '">' + esc(c) + "</button>"; });
  $("filters").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    active = b.textContent;
    $("filters").querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    if (document.startViewTransition && !calm) document.startViewTransition(drawGrid); else drawGrid();
  });
  drawGrid();

  /* ---------- Media ---------- */
  $("featured").innerHTML = list(S.media, function (m) {
    return '<li><a href="#clip-' + esc(m.id) + '" data-clip="' + esc(m.id) + '" aria-label="Play my ' + esc(m.outlet) + ' interview"><img src="' + esc(m.logo) + '" alt=""><span>Watch the interview</span></a></li>';
  });
  $("press").innerHTML = list(S.media, function (m) {
    return '<article class="clip" id="clip-' + esc(m.id) + '"><div class="screen"><video playsinline preload="none" poster="' + esc(m.poster) + '" aria-label="' + esc(m.outlet) + ' interview"><source src="' + esc(m.video) + '" type="video/mp4">' +
      (m.captions ? '<track kind="captions" srclang="en" label="English" src="' + esc(m.captions) + '">' : "") +
      '</video><button type="button" class="start" data-clip="' + esc(m.id) + '" aria-label="Play my ' + esc(m.outlet) + ' interview, ' + esc(m.length) + '"><i class="play"></i></button></div>' +
      '<div class="chyron"><img src="' + esc(m.logo) + '" alt="' + esc(m.outlet) + '"><span>' + esc(m.date) + "</span></div><h3>" + esc(m.title) + "</h3>" +
      (m.quote ? "<blockquote>\u201c" + esc(m.quote) + "\u201d</blockquote>" : "") + "<p>" + esc(m.about) + '</p><a class="more" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(m.linkLabel) + "</a></article>";
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-clip]"); if (!b) return;
    var c = $("clip-" + b.dataset.clip), v = c.querySelector("video");
    e.preventDefault();
    if (b.tagName === "A") c.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
    v.controls = true; v.focus({ preventScroll: true });
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  });
  document.querySelectorAll(".clip video").forEach(function (v) {
    v.addEventListener("play", function () {
      v.closest(".clip").classList.add("on"); v.controls = true;
      document.querySelectorAll(".clip video").forEach(function (o) { if (o !== v) o.pause(); });
    });
    v.addEventListener("ended", function () { v.controls = false; v.load(); v.closest(".clip").classList.remove("on"); });
  });

  /* ---------- Photos, honors, contact ---------- */
  $("wall").innerHTML = list(S.photos, function (p) {
    return '<button type="button" class="' + esc(p.shape) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async"' + (p.pos ? ' style="object-position:' + esc(p.pos) + '"' : "") + '><span class="cap">' + esc(p.caption) + "</span></button>";
  });
  $("honor-list").innerHTML = list(S.honors, function (h) { return "<li><b>" + esc(h.name) + "</b><span>" + esc(h.note) + "</span></li>"; });
  var C = S.contact;
  $("mail").href = "mailto:" + C.email; $("mail").textContent = C.email;
  $("links").innerHTML = list(C.links, function (l) { return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener"><b>' + esc(l.label) + "</b><span>" + esc(l.handle) + "</span></a></li>"; });
  $("year").textContent = now.getFullYear();
  document.querySelectorAll("[data-resume],[data-resume-open]").forEach(function (a) {
    a.href = C.resume;
    if (PREVIEW) a.addEventListener("click", function (e) { e.preventDefault(); toast("The resume download works on the published site, not in this private preview."); });
  });

  var tt;
  function toast(t) { var el = $("toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("on"); }, 3600); }
  $("copy").addEventListener("click", function () {
    var ok = function () { toast("Email copied"); }, no = function () { toast(C.email); };
    try { navigator.clipboard.writeText(C.email).then(ok, no); } catch (e) { no(); }
  });

  /* ---------- Project window ---------- */
  var V = {
    "youtube": function (i) { return ["https://www.youtube-nocookie.com/embed/" + i, "https://www.youtube.com/watch?v=" + i, "YouTube", "f-wide"]; },
    "youtube-short": function (i) { return ["https://www.youtube-nocookie.com/embed/" + i, "https://www.youtube.com/shorts/" + i, "YouTube", "f-short"]; },
    "instagram": function (i) { return ["https://www.instagram.com/p/" + i + "/embed/", "https://www.instagram.com/p/" + i + "/", "Instagram", "f-insta"]; },
    "drive": function (i) { return ["https://drive.google.com/file/d/" + i + "/preview", "https://drive.google.com/file/d/" + i + "/view", "Google Drive", "f-wide"]; }
  };
  var P = $("project"), H = $("photo"), cur = 0, opener = null;
  var ext = function (l, cls) { return '<a class="' + cls + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; };
  function fill(w) {
    var v = w.video && V[w.video.type] ? V[w.video.type](encodeURIComponent(w.video.id)) : null;
    var m = "";
    if (v && !PREVIEW) m = '<iframe class="' + v[3] + '" src="' + v[0] + '" title="' + esc(w.title) + '" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    else if (v) m = '<a class="still" href="' + v[1] + '" target="_blank" rel="noopener">' + picture(w) + '<span class="t"><u>Watch on ' + v[2] + "</u>The video plays right here on the published site.</span></a>";
    else if (!w.gallery) m = '<div class="art">' + picture(w) + "</div>";
    if (w.gallery) m += '<div class="gal">' + list(w.gallery, function (g) { return '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy">'; }) + "</div>";
    $("p-media").innerHTML = m;
    $("p-text").innerHTML = '<h2 id="p-title" tabindex="-1">' + esc(w.title) + '</h2><p class="cats">' + esc(w.categories.join(", ")) + "</p><p>" + esc(w.about) + "</p>" +
      ((w.did || []).length ? "<h3>What I did</h3><ul>" + list(w.did, function (d) { return "<li>" + esc(d) + "</li>"; }) + "</ul>" : "") +
      ((w.results || []).length ? '<h3>Results</h3><ul class="res">' + list(w.results, function (d) { return "<li>" + esc(d) + "</li>"; }) + "</ul>" : "") +
      (w.note ? '<p class="note">' + esc(w.note) + "</p>" : "") +
      (w.links ? "<h3>Read them</h3><ul>" + list(w.links, function (l) { return "<li>" + ext(l, "") + "</li>"; }) + "</ul>" : "") +
      (w.link ? ext(w.link, "btn") : "") +
      (v && !PREVIEW ? " " + ext({ url: v[1], label: "Open on " + v[2] }, "btn") : "");
    P.scrollTop = 0;
  }
  function openWork(id) {
    cur = shown.findIndex(function (w) { return w.id === id; });
    if (cur < 0) { shown = S.work; cur = shown.findIndex(function (w) { return w.id === id; }); }
    if (cur < 0) return;
    fill(shown[cur]);
    if (!P.open) { P.showModal(); $("p-title").focus({ preventScroll: true }); }
  }
  function step(d) { cur = (cur + d + shown.length) % shown.length; fill(shown[cur]); }
  $("p-prev").onclick = function () { step(-1); }; $("p-next").onclick = function () { step(1); };
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-open]"); if (b) { opener = b; openWork(b.dataset.open); }
  });

  var ph = 0;
  function showPhoto(i) { ph = (i + S.photos.length) % S.photos.length; var p = S.photos[ph]; $("ph-img").src = p.src; $("ph-img").alt = p.alt; $("ph-cap").textContent = p.caption; }
  $("wall").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; opener = b; showPhoto([].indexOf.call($("wall").children, b)); H.showModal(); });
  $("ph-prev").onclick = function () { showPhoto(ph - 1); }; $("ph-next").onclick = function () { showPhoto(ph + 1); };

  [[P, step], [H, function (d) { showPhoto(ph + d); }]].forEach(function (x) {
    var d = x[0];
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
    d.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") x[1](1); if (e.key === "ArrowLeft") x[1](-1); });
    d.addEventListener("close", function () { document.documentElement.style.overflow = ""; $("p-media").innerHTML = ""; if (opener && opener.isConnected) opener.focus({ preventScroll: true }); });
    new MutationObserver(function () { if (d.open) document.documentElement.style.overflow = "hidden"; }).observe(d, { attributes: true, attributeFilter: ["open"] });
  });

  /* ---------- Menu, current section, name plates ---------- */
  var nav = $("nav"), mb = document.querySelector(".menu");
  var setMenu = function (o) { nav.classList.toggle("open", o); mb.setAttribute("aria-expanded", o); mb.textContent = o ? "Close" : "Menu"; };
  mb.onclick = function () { setMenu(!nav.classList.contains("open")); };
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); mb.focus(); } });

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var a = nav.querySelector('a[href="#' + e.target.id + '"]'); if (!a) return;
        if (e.isIntersecting) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -54% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
    if (!calm) {
      var seen = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("wait"); e.target.classList.add("go"); seen.unobserve(e.target); } });
      }, { threshold: .35 });
      document.querySelectorAll("figure.shot").forEach(function (f) { f.classList.add("wait"); seen.observe(f); });
    }
  }
})();
