/* Table of contents for this project's knowledge book.
 * Order here = reading order (drives prev/next). "children" nest as sub-sections.
 * To add a page: create the .html file (copy an existing one) and add an entry. */
window.BOOK = {
  title: "Example Project",
  home: "../../projects.html",
  chapters: [
    { title: "Introduction", href: "index.html" },
    { title: "Design", href: "design.html", children: [
        { title: "Data model",  href: "design-data.html" },
        { title: "Trade-offs",  href: "design-tradeoffs.html" }
      ]
    },
    { title: "What I learned", href: "learnings.html" }
  ]
};
