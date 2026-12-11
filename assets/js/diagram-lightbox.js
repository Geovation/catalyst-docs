const diagramContent = document.querySelector(".main-content");

if (diagramContent && typeof HTMLDialogElement !== "undefined" && HTMLDialogElement.prototype.showModal) {
  const dialog = document.createElement("dialog");
  dialog.className = "diagram-lightbox";
  dialog.setAttribute("aria-labelledby", "diagram-lightbox-title");
  dialog.innerHTML = '<div class="diagram-lightbox-header"><span id="diagram-lightbox-title"></span><button type="button" class="diagram-lightbox-close">Close</button></div><div class="diagram-lightbox-content" tabindex="0"></div>';
  diagramContent.appendChild(dialog);

  const title = dialog.querySelector("#diagram-lightbox-title");
  const content = dialog.querySelector(".diagram-lightbox-content");
  const closeButton = dialog.querySelector(".diagram-lightbox-close");
  let originalParent;
  let originalNextSibling;
  let activeDiagram;
  let activeButton;

  closeButton.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });

  dialog.addEventListener("close", function () {
    if (activeDiagram) {
      originalParent.insertBefore(activeDiagram, originalNextSibling);
      activeDiagram = null;
      activeButton.focus();
    }
  });

  function addDiagramButtons() {
    diagramContent.querySelectorAll("code.language-mermaid, .mermaid").forEach(function (diagram) {
      const svg = diagram.querySelector("svg");
      if (!svg || diagram.dataset.lightboxReady || dialog.contains(diagram)) return;

      const name = svg.querySelector("title")?.textContent || "Diagram";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "diagram-expand";
      button.textContent = "Expand diagram";
      button.setAttribute("aria-label", "Expand " + name);
      button.setAttribute("aria-haspopup", "dialog");
      button.addEventListener("click", function () {
        activeDiagram = diagram;
        activeButton = button;
        originalParent = diagram.parentNode;
        originalNextSibling = diagram.nextSibling;
        title.textContent = name;
        content.appendChild(diagram);
        dialog.showModal();
        closeButton.focus();
      });

      diagram.dataset.lightboxReady = "true";
      const container = diagram.closest("figure.diagram-figure") || diagram.closest("pre") || diagram;
      container.insertAdjacentElement("afterend", button);
    });
  }

  addDiagramButtons();
  new MutationObserver(addDiagramButtons).observe(diagramContent, { childList: true, subtree: true });
}
