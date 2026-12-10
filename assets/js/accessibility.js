const scrollRegions = Array.from(document.querySelectorAll(".main-content pre, .main-content .table-wrapper, .main-content code.language-mermaid"))
  .filter(function (region) {
    return !region.hasAttribute("tabindex");
  });

function updateScrollFocus(region) {
  if (region.scrollWidth > region.clientWidth || region.scrollHeight > region.clientHeight) {
    region.setAttribute("tabindex", "0");
  } else {
    region.removeAttribute("tabindex");
  }
}

const scrollObserver = new ResizeObserver(function (entries) {
  entries.forEach(function (entry) {
    updateScrollFocus(entry.target);
  });
});

scrollRegions.forEach(function (region) {
  updateScrollFocus(region);
  scrollObserver.observe(region);
});
