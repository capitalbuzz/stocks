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
  fetch("briefs/index.json", { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(load)
    .catch(function () {
      page.textContent = "Briefs are unavailable right now.";
    });
})();
