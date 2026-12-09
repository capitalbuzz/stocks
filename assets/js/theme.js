/* CapitalBuzz theme: light by default, persisted in localStorage "cb-theme". Loaded in <head> to avoid a flash.
   Also swaps the tab favicon by theme: light theme = deep red bolt (red-600), dark theme = bright red bolt (red-500). */
(function () {
  var KEY = "cb-theme";
  var COLORS = { light: "#f3f4f6", dark: "#0a0a0b" };
  var ICON_V = "5";
  function get() {
    try { return localStorage.getItem(KEY) || "light"; } catch (e) { return "light"; }
  }
  function paintChrome(theme) {
    // One theme-color meta that follows the chosen theme (the media-query pair only follows the OS).
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    var meta = metas[0];
    if (!meta) return;
    for (var i = 1; i < metas.length; i++) metas[i].parentNode.removeChild(metas[i]);
    meta.removeAttribute("media");
    meta.setAttribute("content", COLORS[theme]);
  }
  function paintIcons(theme) {
    // Before JS runs, the media-query link pairs follow the OS. Once the site theme is known, pin the links to it.
    var bolt = theme === "dark" ? "light" : "dark";
    var links = document.querySelectorAll('link[rel="icon"][data-bolt]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var base = link.getAttribute("data-href") || link.getAttribute("href").split("?")[0];
      link.setAttribute("data-href", base);
      var href = base + "?v=" + ICON_V + "-" + bolt;
      if (link.getAttribute("data-bolt") === bolt) {
        link.setAttribute("media", "all");
        if (link.getAttribute("href") !== href) link.setAttribute("href", href);
      } else {
        link.setAttribute("media", "not all");
      }
    }
  }
  function apply(theme) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    paintChrome(theme);
    paintIcons(theme);
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var dark = theme === "dark";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    btn.title = dark ? "Light" : "Dark";
  }
  window.CBTheme = { get: get, apply: apply };
  apply(get());
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var root = document.documentElement;
        root.classList.add("theme-anim");
        apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
        setTimeout(function () { root.classList.remove("theme-anim"); }, 260);
      });
    }
    apply(get());
  });
})();
