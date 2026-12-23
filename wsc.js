/* Westgar Sound Company page behaviour. Text and data live in content.js. */
(function () {
  "use strict";
  var W = window.WSC;
  if (!W) return;
  var STORE_KEY = "westgar-lang"; // shared with the other Westgar pages
  var t;
  var creditsOpen = false;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function pickLang() {
    var langs = W.languages;
    var q = new URLSearchParams(location.search).get("lang");
    if (q && langs.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem(STORE_KEY); if (s && langs.indexOf(s) > -1) return s; } catch (e) {}
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    return langs.indexOf(nav) > -1 ? nav : W.defaultLang;
  }

  // ---------- Hero style ----------
  var HERO = document.documentElement.getAttribute("data-hero") || W.heroStyle || "original";
  document.documentElement.setAttribute("data-hero", HERO);
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hoverable = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  var PEAK = 760;          // where the volcano stands, in horizon units (0-1000)
  var playX = null;        // scope style: playhead position in horizon units, or null

  // The horizon: a volcano rising out of a sine wave. In the scope style the wave swells
  // around the playhead, as if the audio under it were louder.
  function horizonPath() {
    var pts = [];
    for (var x = 0; x <= 1000; x += 2) {
      var d = Math.abs(x - PEAK);
      var y = 236 - 200 * Math.exp(-d / 58);
      var tt = Math.min(1, Math.max(0, (d - 70) / 60)), w = tt * tt * (3 - 2 * tt);
      var amp = 9 * Math.exp(-Math.max(0, d - 70) / 520);
      if (playX !== null) amp *= 1 + 2.6 * Math.exp(-Math.pow((x - playX) / 46, 2));
      y -= amp * Math.sin(2 * Math.PI * (d - 70) / 38) * w;
      if (d < 12) y = 236 - 200 * Math.exp(-12 / 58) + 9 * Math.exp(-Math.pow(d / 7, 2));
      pts.push(x + " " + y.toFixed(1));
    }
    return pts.join(" L");
  }
  function drawHorizon() {
    var svg = document.getElementById("horizon");
    if (!svg) return;
    var top = horizonPath();
    if (!svg.firstChild) {
      svg.innerHTML =
        '<line class="h-base" x1="0" y1="239.5" x2="1000" y2="239.5"/>' +
        '<path class="h-fill"/><path class="h-line" pathLength="100"/>';
    }
    svg.querySelector(".h-fill").setAttribute("d", "M0 240 L" + top + " L1000 240Z");
    svg.querySelector(".h-line").setAttribute("d", "M" + top);
  }

  // Split the hero name into letter spans so each letter can carry its own font axes
  var letters = [];
  function splitName() {
    var h1 = document.getElementById("hero-title");
    if (!h1 || HERO === "original") return;
    var lines = HERO === "fader" ? ["Westgar", "Sound Company"] : ["Westgar", "Sound Company"];
    h1.setAttribute("aria-label", "Westgar Sound Company");
    h1.innerHTML = "";
    letters = [];
    lines.forEach(function (line) {
      var row = el("span", "name-line"); row.setAttribute("aria-hidden", "true");
      line.split(" ").forEach(function (word, wi) {
        if (wi) row.appendChild(document.createTextNode(" "));
        var w = el("span", "name-word");
        word.split("").forEach(function (ch) { var c = el("span", "ch", ch); w.appendChild(c); letters.push(c); });
        row.appendChild(w);
      });
      h1.appendChild(row);
    });
  }

  // Map a letter's horizontal position to the matching spot on the horizon (0-1000)
  function letterX(c, heroRect) {
    var r = c.getBoundingClientRect();
    return ((r.left + r.width / 2 - heroRect.left) / heroRect.width) * 1000;
  }

  // Fader: letters swell (wider, heavier) around the pointer, like levels on a meter.
  // At rest every letter sits at the same level.
  var cur = 500, target = 500, gain = 0, gainTarget = 0, raf = 0;
  function applyFader() {
    var hero = document.querySelector(".hero"); if (!hero) return;
    var hr = hero.getBoundingClientRect();
    letters.forEach(function (c) {
      var d = letterX(c, hr) - cur;
      var k = gain * Math.exp(-Math.pow(d / 150, 2));
      c.style.setProperty("--w", (100 + 50 * k).toFixed(1));
      c.style.setProperty("--g", Math.round(360 + 500 * k));
    });
  }

  // Scope: a playhead scrubs across the hero; letters near it lift in weight and the wave swells.
  function applyScope() {
    var hero = document.querySelector(".hero"); if (!hero) return;
    var hr = hero.getBoundingClientRect();
    letters.forEach(function (c) {
      var k = playX === null ? 0 : Math.exp(-Math.pow((letterX(c, hr) - playX) / 90, 2));
      c.style.setProperty("--g", Math.round(300 + 420 * k));
      c.style.setProperty("--s", Math.round(100 - 100 * k));
    });
    var ph = document.getElementById("playhead");
    if (ph) {
      ph.classList.toggle("is-on", playX !== null);
      if (playX !== null) {
        ph.style.left = (playX / 10) + "%";
        // Timecode for a 2-minute stretch across the hero, at 24 fps
        var secs = (playX / 1000) * 120, ff = Math.floor((secs % 1) * 24);
        var pad = function (n) { return (n < 10 ? "0" : "") + n; };
        document.getElementById("timecode").textContent = "01:" + pad(Math.floor(secs / 60)) + ":" + pad(Math.floor(secs % 60)) + ":" + pad(ff);
      }
    }
    drawHorizon();
  }

  function tick() {
    raf = 0;
    if (HERO === "fader") {
      cur += (target - cur) * 0.16;
      gain += (gainTarget - gain) * 0.12;
      applyFader();
      if (Math.abs(target - cur) > 0.5 || Math.abs(gainTarget - gain) > 0.005) raf = requestAnimationFrame(tick);
    }
  }
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }

  function setupHero() {
    splitName();
    var hero = document.querySelector(".hero");
    if (!hero) return;
    if (HERO === "fader") {
      applyFader();
      if (reduceMotion) return;
      var touched = false;
      if (hoverable) {
        hero.addEventListener("pointermove", function (e) {
          touched = true;
          var r = hero.getBoundingClientRect();
          target = ((e.clientX - r.left) / r.width) * 1000; gainTarget = 1; wake();
        });
        hero.addEventListener("pointerleave", function () { gainTarget = 0; wake(); });
      }
      // One sweep on load: a swell runs through the name, then settles
      cur = -150; target = 650; gain = 0; gainTarget = 1; wake();
      setTimeout(function () { if (!touched) { gainTarget = 0; wake(); } }, 1500);
      window.addEventListener("resize", applyFader);
    }
    if (HERO === "scope") {
      applyScope();
      if (reduceMotion) return;
      var sweepTo = function (from, to, ms, done) {
        var t0 = performance.now();
        (function step(now) {
          var p = Math.min(1, (now - t0) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          playX = from + (to - from) * e; applyScope();
          if (p < 1) requestAnimationFrame(step); else if (done) done();
        })(t0);
      };
      var scrubbing = false;
      if (hoverable) {
        hero.addEventListener("pointermove", function (e) {
          scrubbing = true;
          var r = hero.getBoundingClientRect();
          playX = Math.max(0, Math.min(1000, ((e.clientX - r.left) / r.width) * 1000));
          if (!raf) raf = requestAnimationFrame(function () { raf = 0; applyScope(); });
        });
        hero.addEventListener("pointerleave", function () { scrubbing = false; playX = null; applyScope(); });
      }
      // One pass of the playhead on load, then it parks out of the way
      setTimeout(function () { if (!scrubbing) sweepTo(0, 1000, 2600, function () { if (!scrubbing) { playX = null; applyScope(); } }); }, 600);
      window.addEventListener("resize", applyScope);
    }
  }

  function render(lang) {
    t = W.text[lang] || W.text[W.defaultLang];
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t.metaDescription);

    document.querySelectorAll("[data-t]").forEach(function (n) {
      var v = t[n.getAttribute("data-t")];
      if (typeof v !== "string") return;
      n.textContent = v;
      if (n.hasAttribute("data-optional")) n.appendChild(el("span", "opt", " (" + t.optional + ")"));
    });
    document.querySelectorAll("[data-ph]").forEach(function (n) {
      var v = t[n.getAttribute("data-ph")];
      if (typeof v === "string") n.placeholder = v;
    });

    // Services
    var sl = document.getElementById("services-list");
    if (sl) {
      sl.innerHTML = "";
      (t.services || []).forEach(function (s) {
        var li = el("li", "service");
        li.appendChild(el("h3", null, s.title));
        li.appendChild(el("p", null, s.text));
        sl.appendChild(li);
      });
    }

    renderReel();
    renderFeatured();
    renderCredits();

    var cl = document.getElementById("clients-list");
    if (cl) { cl.innerHTML = ""; (W.clients || []).forEach(function (c) { cl.appendChild(el("li", null, c)); }); }

    // Format select + service checkboxes
    var sel = document.getElementById("format-select");
    if (sel) {
      var cur = sel.value; sel.innerHTML = "";
      var ph = el("option", null, t.fFormatPick); ph.value = ""; sel.appendChild(ph);
      t.fFormatOptions.forEach(function (o) { var op = el("option", null, o); op.value = o; sel.appendChild(op); });
      sel.value = cur;
    }
    var cg = document.getElementById("service-checks");
    if (cg) {
      var checked = Array.prototype.map.call(cg.querySelectorAll("input:checked"), function (i) { return i.value; });
      cg.innerHTML = "";
      t.fServiceOptions.forEach(function (o) {
        var lab = el("label", "check");
        var inp = el("input"); inp.type = "checkbox"; inp.name = "services"; inp.value = o;
        if (checked.indexOf(o) > -1) inp.checked = true;
        lab.appendChild(inp); lab.appendChild(el("span", null, o));
        cg.appendChild(lab);
      });
    }

    var fe = document.getElementById("foot-email");
    if (fe) { fe.href = "mailto:" + W.email; fe.textContent = W.email; }
    renderLangSwitch(lang);
  }

  function renderReel() {
    var sec = document.getElementById("reel"), box = document.getElementById("reel-frame");
    if (!sec || !box) return;
    var r = W.reel;
    if (!r || !r.id) { sec.hidden = true; return; }
    var src = r.type === "reelcrafter" ? "https://play.reelcrafter.com/embed/" + r.id
      : r.type === "vimeo" ? "https://player.vimeo.com/video/" + r.id
      : "https://www.youtube-nocookie.com/embed/" + r.id;
    box.innerHTML = "";
    var f = el("iframe"); f.src = src; f.title = t.reelTitle; f.loading = "lazy";
    f.setAttribute("allow", "autoplay; fullscreen; picture-in-picture"); f.allowFullscreen = true;
    box.appendChild(f);
    sec.hidden = false;
  }

  function renderFeatured() {
    var ul = document.getElementById("featured");
    if (!ul) return;
    ul.innerHTML = "";
    (W.featured || []).forEach(function (c) {
      var li = el("li", "feat");
      if (c.poster) { var img = el("img", "feat-poster"); img.src = c.poster; img.alt = c.title + " poster"; img.loading = "lazy"; img.width = 420; img.height = 630; li.appendChild(img); }
      li.appendChild(el("h3", "feat-title", c.title));
      li.appendChild(el("p", "feat-meta", c.format + ", " + c.year));
      li.appendChild(el("p", "feat-role", c.role));
      if (c.laurels && c.laurels.length) {
        var lw = el("div", "laurels");
        c.laurels.forEach(function (x) { var l = el("img"); l.src = x.src || x; l.alt = x.alt || ""; l.loading = "lazy"; lw.appendChild(l); });
        li.appendChild(lw);
      }
      ul.appendChild(li);
    });
  }

  function renderCredits() {
    var body = document.getElementById("credits-body"), more = document.getElementById("credits-more");
    if (!body) return;
    body.innerHTML = "";
    var shown = W.creditsShown || 10, list = W.credits || [];
    list.forEach(function (c, i) {
      var tr = el("tr");
      tr.appendChild(el("td", null, String(c.year)));
      tr.appendChild(el("td", null, c.title));
      tr.appendChild(el("td", null, c.format));
      tr.appendChild(el("td", null, c.role));
      if (i >= shown && !creditsOpen) tr.className = "is-hidden";
      body.appendChild(tr);
    });
    if (more) {
      more.hidden = list.length <= shown;
      more.textContent = creditsOpen ? t.showFewerCredits : t.showAllCredits.replace("{n}", list.length);
      more.setAttribute("aria-expanded", creditsOpen ? "true" : "false");
    }
  }

  var moreBtn = document.getElementById("credits-more");
  if (moreBtn) moreBtn.addEventListener("click", function () {
    creditsOpen = !creditsOpen;
    renderCredits();
    if (!creditsOpen) document.getElementById("credits").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function renderLangSwitch(lang) {
    var box = document.getElementById("lang");
    if (!box) return;
    if (W.languages.length < 2) { box.hidden = true; return; }
    box.hidden = false; box.innerHTML = "";
    W.languages.forEach(function (code) {
      var b = el("button", "lang-btn", code.toUpperCase());
      b.type = "button";
      b.setAttribute("aria-pressed", code === lang ? "true" : "false");
      b.setAttribute("aria-label", (W.text[code] && W.text[code].langName) || code);
      b.addEventListener("click", function () { try { localStorage.setItem(STORE_KEY, code); } catch (e) {} render(code); });
      box.appendChild(b);
    });
  }

  // ---------- Quote form: validate, then open an email with everything filled in ----------
  var form = document.getElementById("form-quote");

  function clearError(wrap) {
    if (!wrap) return;
    wrap.classList.remove("has-error");
    var e = wrap.querySelector(":scope > .err"); if (e) e.remove();
    wrap.querySelectorAll("[aria-invalid]").forEach(function (f) { f.removeAttribute("aria-invalid"); });
  }
  function setError(wrap, field, msg) {
    wrap.classList.add("has-error");
    if (field) field.setAttribute("aria-invalid", "true");
    var e = el("span", "err", msg); e.id = "err-" + (field ? field.name : "services");
    wrap.appendChild(e);
    if (field) field.setAttribute("aria-describedby", e.id);
  }

  if (form) {
    form.addEventListener("input", function (e) { clearError(e.target.closest(".field")); });
    form.addEventListener("change", function (e) { clearError(e.target.closest(".field")); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = null;
      form.querySelectorAll(".field").forEach(clearError);
      ["name", "email", "project", "format", "runtime", "delivery"].forEach(function (n) {
        var f = form.elements[n], v = f.value.trim(), msg = null;
        if (!v) msg = t.errRequired;
        else if (n === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = t.errEmail;
        if (msg) { setError(f.closest(".field"), f, msg); if (!first) first = f; }
      });
      var picked = Array.prototype.map.call(form.querySelectorAll('input[name="services"]:checked'), function (i) { return i.value; });
      if (!picked.length) {
        var fs = document.getElementById("services-field");
        setError(fs, null, t.errServices);
        if (!first) first = fs.querySelector("input");
      }
      var summary = form.querySelector(".form-error");
      if (first) { summary.textContent = t.errSummary; summary.hidden = false; first.focus(); return; }
      summary.hidden = true;

      var f = form.elements;
      var rows = [["fName", f.name.value], ["fEmail", f.email.value], ["fCompany", f.company.value], ["fProject", f.project.value],
        ["fFormat", f.format.value], ["fRuntime", f.runtime.value], ["fServices", picked.join(", ")], ["fLock", f.lock.value],
        ["fDelivery", f.delivery.value], ["fSpecs", f.specs.value], ["fBudget", f.budget.value]]
        .filter(function (r) { return r[1] && r[1].trim(); })
        .map(function (r) { return t[r[0]] + ": " + r[1].trim(); }).join("\n");
      var body = rows + (f.notes.value.trim() ? "\n\n" + t.fNotes + ":\n" + f.notes.value.trim() : "") + "\n";
      var subject = t.mailSubject + ": " + f.project.value.trim() + " (" + f.format.value + ")";
      var href = "mailto:" + W.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

      var sent = form.querySelector(".sent");
      sent.textContent = "";
      sent.appendChild(document.createTextNode(t.sentNote + " "));
      var a = el("a", null, W.email); a.href = "mailto:" + W.email; sent.appendChild(a);
      sent.appendChild(document.createTextNode("."));
      sent.hidden = false;
      form.setAttribute("data-mailto", href);
      window.location.href = href;
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  drawHorizon();
  render(pickLang());
  setupHero();
})();
