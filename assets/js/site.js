/* CapitalBuzz shell: loads briefs/index.json, draws the newest-first navbar, and injects the selected brief. */
(function () {
  var nav = document.getElementById("dates");
  var page = document.getElementById("page");
  var briefCss = document.getElementById("brief-css");
  function bindCollapse() {
    var collapsed = {};
    try { collapsed = JSON.parse(localStorage.getItem("cb-collapsed") || "{}") || {}; } catch (e) {}
    var sections = Array.prototype.slice.call(page.querySelectorAll("section[id]"));
    function save() {
      try { localStorage.setItem("cb-collapsed", JSON.stringify(collapsed)); } catch (e) {}
    }
    function allClosed() {
      return sections.every(function (sec) {
        var d = sec.querySelector("details");
        return d && !d.open;
      });
    }
    function syncAllBtn() {
      var btn = document.getElementById("collapse-all");
      if (!btn) return;
      var closed = allClosed();
      btn.setAttribute("data-all", closed ? "closed" : "open");
      btn.setAttribute("aria-label", closed ? "Expand all" : "Collapse all");
      btn.title = closed ? "Expand all" : "Collapse all";
    }
    sections.forEach(function (sec) {
      var d = sec.querySelector("details");
      if (!d) return;
      if (collapsed[sec.id]) d.removeAttribute("open");
      d.addEventListener("toggle", function () {
        collapsed[sec.id] = !d.open;
        save();
        syncAllBtn();
      });
    });
    var allBtn = document.getElementById("collapse-all");
    if (allBtn) {
      allBtn.addEventListener("click", function () {
        var close = !allClosed();
        sections.forEach(function (sec) {
          var d = sec.querySelector("details");
          if (!d) return;
          if (close) d.removeAttribute("open");
          else d.setAttribute("open", "");
          collapsed[sec.id] = close;
        });
        save();
        syncAllBtn();
      });
    }
    syncAllBtn();
  }
  function show(file) {
    fetch(file, { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })
      .then(function (html) {
        var parsed = new DOMParser().parseFromString(html, "text/html");
        var css = "";
        Array.prototype.forEach.call(parsed.querySelectorAll("style"), function (s) { css += s.textContent + "\n"; });
        briefCss.textContent = css;
        var hdr = parsed.querySelector("header");
        if (hdr) hdr.remove();
        Array.prototype.forEach.call(parsed.querySelectorAll("script"), function (s) { s.remove(); });
        page.innerHTML = parsed.body.innerHTML;
        bindCollapse();
        window.CBTheme.apply(window.CBTheme.get());
      })
      .catch(function () {
        briefCss.textContent = "";
        page.textContent = "This brief is no longer available.";
      });
  }
  function hash() { return (location.hash || "").replace(/^#/, ""); }
  function pick(list) {
    var h = hash();
    if (!h || h === "current") return list[0];
    for (var i = 0; i < list.length; i++) if (list[i].date === h) return list[i];
    return list[0];
  }
  function fileOf(item) { return item.file || "briefs/" + item.date + ".html"; }
  function chip(href, label, on) {
    var a = document.createElement("a");
    a.className = "nav-btn";
    a.href = href;
    a.textContent = label;
    if (on) a.setAttribute("aria-current", "page");
    return a;
  }
  function draw(list, current) {
    nav.innerHTML = "";
    var latest = list[0];
    var onCurrent = current.date === latest.date;
    nav.appendChild(chip("#current", "Current", onCurrent));
    list.slice(1).forEach(function (item) {
      nav.appendChild(chip("#" + item.date, item.label, item.date === current.date));
    });
    var active = nav.querySelector('[aria-current="page"]');
    if (active && !onCurrent && active.scrollIntoView) active.scrollIntoView({ block: "nearest", inline: "nearest" });
    show(fileOf(current));
    document.title = onCurrent ? "CapitalBuzz" : "CapitalBuzz — " + current.label;
  }
  // Navbar order: newest first, left to right, regardless of index.json order.
  function newestFirst(list) {
    return list.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });
  }
  function load(list) {
    if (!list || !list.length) return;
    list = newestFirst(list);
    draw(list, pick(list));
    window.onhashchange = function () { draw(list, pick(list)); };
  }
  // Pattern tooltips: on narrow screens the desk tables scroll sideways inside .sheet, which also clips
  // anything above the rows. While a pattern is hovered/focused inside such a sheet, lift its tooltip into
  // #page and pin it with position: fixed just above the pattern (below it if there is no room).
  (function () {
    var active = null;
    function clippingSheet(el) {
      for (var n = el.parentElement; n && n !== page; n = n.parentElement) {
        var cs = getComputedStyle(n);
        if (/(auto|scroll|hidden|clip)/.test(cs.overflowX) || /(auto|scroll|hidden|clip)/.test(cs.overflowY)) return n;
      }
      return null;
    }
    function place() {
      if (!active) return;
      var a = active.pat.getBoundingClientRect();
      var t = active.tip;
      var w = t.offsetWidth, h = t.offsetHeight;
      var left = Math.min(Math.max(8, a.left), Math.max(8, window.innerWidth - 8 - w));
      var top = a.top - h - 8;
      if (top < 8) top = a.bottom + 8;
      t.style.left = Math.round(left) + "px";
      t.style.top = Math.round(top) + "px";
    }
    function show(pat) {
      var tip = pat.querySelector(".pat-tip");
      if (!tip || (active && active.pat === pat)) return;
      hide();
      if (!clippingSheet(pat)) return;
      active = { pat: pat, tip: tip, next: tip.nextSibling };
      page.appendChild(tip);
      tip.classList.add("cb-tip-float");
      place();
    }
    function hide() {
      if (!active) return;
      var t = active.tip;
      t.classList.remove("cb-tip-float");
      t.style.left = ""; t.style.top = "";
      if (active.next && active.next.parentNode === active.pat) active.pat.insertBefore(t, active.next);
      else active.pat.appendChild(t);
      active = null;
    }
    function patOf(e) {
      var n = e.target;
      return n && n.closest ? n.closest("#page .pat") : null;
    }
    page.addEventListener("pointerover", function (e) { var p = patOf(e); if (p) show(p); });
    page.addEventListener("pointerout", function (e) {
      if (!active) return;
      var to = e.relatedTarget;
      if (to && active.pat.contains(to)) return;
      if (patOf(e) === active.pat) hide();
    });
    page.addEventListener("focusin", function (e) { var p = patOf(e); if (p) show(p); });
    page.addEventListener("focusout", function (e) { if (active && patOf(e) === active.pat) hide(); });
    window.addEventListener("scroll", function () { if (active) place(); }, true);
    window.addEventListener("resize", function () { hide(); });
  })();

  fetch("briefs/index.json", { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(load)
    .catch(function () {
      page.textContent = "Briefs are unavailable right now.";
    });
})();
