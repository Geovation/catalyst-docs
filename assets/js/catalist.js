if (window.location.pathname.includes("/catalist/")) {
  document.querySelectorAll(".main-content ul").forEach(function (list) {
    const items = Array.from(list.children);
    const isMetadata = items.some(function (item) {
      const label = item.querySelector(":scope > strong:first-child");
      return label && /^(Category|Secondary Category|Provider|Licensing|Data link \d+|Docs link):$/i.test(label.textContent.trim());
    });
    if (!isMetadata) return;

    list.classList.add("catalist-metadata");
    items.forEach(function (item) {
      const label = item.querySelector(":scope > strong:first-child");
      if (!label) return;
      const value = item.cloneNode(true);
      value.querySelector("strong").remove();
      if (!value.textContent.trim()) {
        item.remove();
        return;
      }

      item.classList.add("catalist-field");
      const link = item.querySelector("a");
      if (link && /^(Data link \d+|Docs link):$/i.test(label.textContent.trim())) {
        item.classList.add("catalist-field-link");
        link.textContent = /^Docs/i.test(label.textContent) ? "Documentation \u2197" : label.textContent.replace(":", "") + " \u2197";
        label.remove();
      }
    });

    // Synced Markdown has no wrapper: group only a complete dataset section.
    const section = [];
    let heading = list.previousElementSibling;
    while (heading && heading.tagName !== "H2") {
      section.unshift(heading);
      heading = heading.previousElementSibling;
    }
    if (!heading || heading.parentElement !== list.parentElement) return;
    const card = document.createElement("article");
    card.className = "catalist-entry";
    if (heading.id) card.setAttribute("aria-labelledby", heading.id);
    heading.before(card);
    card.append(heading, ...section, list);
  });

  document.querySelectorAll(".main-content table td a").forEach(function (link) {
    if (/^Data link/i.test(link.textContent.trim())) {
      link.textContent = link.textContent.replace("Data link", "Data") + " \u2197";
    } else if (/^Docs link/i.test(link.textContent.trim())) {
      link.textContent = "Docs \u2197";
    }
  });
}
