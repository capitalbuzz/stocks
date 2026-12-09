/* CapitalBuzz theme: light by default, persisted in localStorage "cb-theme". Loaded in <head> to avoid a flash. */
(function () {
  var KEY = "cb-theme";
  var COLORS = { light: "#ffffff", dark: "#0a0a0b" };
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
  function apply(theme) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    paintChrome(theme);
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
