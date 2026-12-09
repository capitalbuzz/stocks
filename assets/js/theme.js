/* CapitalBuzz theme: light by default, persisted in localStorage "cb-theme". Loaded in <head> to avoid a flash. */
(function () {
  var KEY = "cb-theme";
  function get() {
    try { return localStorage.getItem(KEY) || "light"; } catch (e) { return "light"; }
  }
  function apply(theme) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem(KEY, theme); } catch (e) {}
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
        apply(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    }
    apply(get());
  });
})();
