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

  /* ---------- Drawings used where there is no photo ---------- */
  var ART = {
    pitch: '<svg viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1000" height="800" fill="#1737a8"/><path d="M0 0h200v800H0zM400 0h200v800H400zM800 0h200v800H800z" fill="#1d41c0"/><g fill="none" stroke="#fff" stroke-width="7"><path d="M500-10v820"/><circle cx="500" cy="330" r="190"/><path d="M-10 90h190v480H-10M1010 90H820v480h190M180 240a120 120 0 010 180M820 240a120 120 0 000 180"/></g><circle cx="500" cy="330" r="12" fill="#fff"/><path d="M560 430C660 520 730 470 800 330" fill="none" stroke="#ff7a33" stroke-width="10" stroke-dasharray="22 18"/><circle cx="560" cy="430" r="24" fill="#ff7a33"/></svg>',
    court: '<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1200" height="800" fill="#1737a8"/><g fill="none" stroke="#fff" stroke-width="7"><path d="M130-10v330a470 470 0 00940 0V-10"/><path d="M440-10v390h320V-10"/><circle cx="600" cy="380" r="120"/><path d="M540 78h120M500 78a100 100 0 00200 0"/></g><circle cx="600" cy="104" r="24" fill="none" stroke="#ff7a33" stroke-width="9"/><g fill="#ff7a33"><circle cx="208" cy="520" r="20"/><circle cx="330" cy="660" r="20"/><circle cx="600" cy="735" r="20"/><circle cx="872" cy="662" r="20"/><circle cx="996" cy="512" r="20"/><circle cx="560" cy="170" r="20"/><circle cx="655" cy="196" r="20"/><circle cx="524" cy="232" r="20"/></g><g fill="none" stroke="#9db0f2" stroke-width="8" stroke-linecap="round"><path d="M258 420l28 28m0-28l-28 28M800 470l28 28m0-28l-28 28M470 560l28 28m0-28l-28 28M690 590l28 28m0-28l-28 28"/></g></svg>',
    chart: '<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1200" height="800" fill="#e9edfb"/><g fill="#0c1b4d"><path d="M90 640l22-110h140l-22 110zM310 640l44-220h140l-44 220z"/></g><path d="M530 640l72-360h140l-72 360z" fill="#1737a8"/><path d="M750 640l104-520h140L890 640z" fill="#ff7a33"/><path d="M0 646h1200" stroke="#0c1b4d" stroke-width="10"/></svg>',
    press: '<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1200" height="800" fill="#e9edfb"/><g transform="rotate(-7 600 400)"><path d="M190 90h430v680H190z" fill="#fff"/><path d="M230 130h350v220H230z" fill="#1737a8"/><path d="M230 385h350v30H230zM230 432h230v30H230z" fill="#0c1b4d"/><path d="M230 500h350v12H230zM230 532h350v12H230zM230 564h350v12H230zM230 596h260v12H230z" fill="#9db0f2"/><path d="M660 30h430v680H660z" fill="#fff"/><path d="M700 70h350v220H700z" fill="#ff7a33"/><path d="M700 325h350v30H700zM700 372h270v30H700z" fill="#0c1b4d"/><path d="M700 440h350v12H700zM700 472h350v12H700zM700 504h350v12H700zM700 536h200v12H700z" fill="#9db0f2"/></g></svg>'
  };
  var picture = function (o, lazy) {
    return o.thumb || o.photo ? '<img src="' + esc(o.thumb || o.photo) + '" alt="' + esc(o.alt) + '"' + (o.pos ? ' style="object-position:' + esc(o.pos) + '"' : "") + (lazy ? ' loading="lazy" decoding="async"' : "") + ">" : ART[o.art] || ART.pitch;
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
      '<figcaption class="plate">' + (j.logo ? '<img src="' + esc(j.logo) + '" alt="' + esc(j.org) + ' logo">' : "<b>" + esc(j.short) + "</b>") + "<span>" + esc(j.dates) + "</span></figcaption></figure><div><h3>" + esc(j.org) + '</h3><p class="meta"><b>' + esc(j.role) + "</b><br>" + esc(j.where) + "</p>" +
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
  if (S.showPlaceholders && S.waiting.length) $("waiting").innerHTML = '<div class="waiting"><h3>More videos on the way</h3><p>These files need a title, a description and public sharing before they can play here.</p><ul>' + list(S.waiting, function (w) { return "<li><b>" + esc(w.label) + "</b><span>Video to be added</span></li>"; }) + "</ul></div>";

  /* ---------- Media ---------- */
  $("press").innerHTML = list(S.media.filter(function (m) { return !m.placeholder || S.showPlaceholders; }), function (m) {
    var name = m.logo ? '<img src="' + esc(m.logo) + '" alt="' + esc(m.outlet) + '">' : esc(m.outlet);
    var text = '<div><p class="outlet">' + name + (m.date ? ", " + esc(m.date) : "") + "</p><h3>" + esc(m.title) + "</h3><p>" + esc(m.about) + "</p>" + (m.url ? '<a class="btn" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(m.linkLabel) + "</a>" : "") + "</div>";
    if (m.placeholder) return '<article class="tv empty"><div class="shot">' + esc(m.outlet) + "</div>" + text + "</article>";
    return '<article class="tv"><a class="shot" href="' + esc(m.url) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="' + esc(m.image) + '" alt="' + esc(m.alt) + '" loading="lazy"><i class="play"></i></a>' + text + "</article>";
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
