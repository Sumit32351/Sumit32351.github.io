/* Theme toggle + footer year.
   NOTE: the *initial* theme is set by a tiny inline script in each page's
   <head> (see any HTML file) so there is no flash of the wrong theme before
   this file loads. This file only handles user interaction after load. */

(function () {
  "use strict";

  var root = document.documentElement;

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".theme-toggle")) return;
    var theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (err) {}
  });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
