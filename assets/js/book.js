/* Renders an mdBook-style sidebar + prev/next nav for a project "book".
 *
 * Each book defines a global BOOK in its own toc.js, e.g.:
 *
 *   window.BOOK = {
 *     title: "Project Name",
 *     home: "../../projects.html",        // "back to site" target
 *     chapters: [
 *       { title: "Introduction", href: "index.html" },
 *       { title: "Design", href: "design.html", children: [
 *           { title: "Data model", href: "design-data.html" },
 *           { title: "Trade-offs", href: "design-tradeoffs.html" },
 *       ]},
 *     ]
 *   };
 *
 * This file reads BOOK, builds the nav, marks the current page active, and
 * wires prev/next buttons + Left/Right arrow keys. No build step required.
 */
(function () {
  "use strict";
  var BOOK = window.BOOK;
  if (!BOOK) return;

  var here = location.pathname.split("/").pop() || "index.html";

  // Flatten chapters (depth-first) into linear reading order for prev/next.
  var flat = [];
  function walk(items, depth) {
    items.forEach(function (it) {
      if (it.href) flat.push({ title: it.title, href: it.href, depth: depth });
      if (it.children) walk(it.children, depth + 1);
    });
  }
  walk(BOOK.chapters, 0);

  /* ---- Build sidebar ---- */
  var nav = document.getElementById("book-nav");
  if (nav) {
    var ol = document.createElement("ol");
    var counter = 0;
    BOOK.chapters.forEach(function (ch) {
      var li = document.createElement("li");
      if (ch.href) {
        counter++;
        li.appendChild(makeLink(ch.href, ch.title, counter));
      } else {
        var label = document.createElement("div");
        label.className = "chapter-label";
        label.textContent = ch.title;
        li.appendChild(label);
      }
      if (ch.children) {
        var sub = document.createElement("ol");
        ch.children.forEach(function (c) {
          var sli = document.createElement("li");
          sli.className = "subsection";
          sli.appendChild(makeLink(c.href, c.title, null));
          sub.appendChild(sli);
        });
        li.appendChild(sub);
      }
      ol.appendChild(li);
    });
    nav.appendChild(ol);
  }

  function makeLink(href, title, num) {
    var a = document.createElement("a");
    a.href = href;
    if (num) {
      var n = document.createElement("span");
      n.className = "part-count";
      n.textContent = num + ".";
      a.appendChild(n);
    }
    a.appendChild(document.createTextNode(title));
    if (href === here) a.classList.add("active");
    return a;
  }

  /* ---- Prev / next ---- */
  var idx = flat.findIndex(function (p) { return p.href === here; });
  var container = document.getElementById("book-nav-buttons");
  if (container && idx !== -1) {
    var prev = flat[idx - 1], next = flat[idx + 1];
    if (prev) container.appendChild(navBtn(prev, "prev", "← Previous"));
    if (next) container.appendChild(navBtn(next, "next", "Next →"));

    // keyboard arrows, mdBook-style
    document.addEventListener("keydown", function (e) {
      if (e.target.closest("input, textarea")) return;
      if (e.key === "ArrowLeft" && prev) location.href = prev.href;
      if (e.key === "ArrowRight" && next) location.href = next.href;
    });
  }

  function navBtn(page, cls, dirLabel) {
    var a = document.createElement("a");
    a.href = page.href; a.className = cls;
    var d = document.createElement("span"); d.className = "dir"; d.textContent = dirLabel;
    var t = document.createElement("span"); t.className = "ttl"; t.textContent = page.title;
    a.appendChild(d); a.appendChild(t);
    return a;
  }

  /* ---- Mobile sidebar drawer ---- */
  var toggle = document.querySelector(".sidebar-toggle");
  var sidebar = document.getElementById("book-sidebar");
  if (toggle && sidebar) {
    var backdrop = document.createElement("div");
    backdrop.className = "book-backdrop";
    document.body.appendChild(backdrop);
    function setOpen(open) {
      sidebar.classList.toggle("open", open);
      backdrop.classList.toggle("show", open);
      toggle.setAttribute("aria-expanded", String(open));
    }
    toggle.addEventListener("click", function () { setOpen(!sidebar.classList.contains("open")); });
    backdrop.addEventListener("click", function () { setOpen(false); });
    sidebar.addEventListener("click", function (e) { if (e.target.tagName === "A") setOpen(false); });
  }

  /* ---- Set book title in the top bar ---- */
  var titleEl = document.querySelector("[data-book-title]");
  if (titleEl && BOOK.title) titleEl.textContent = BOOK.title;
})();
