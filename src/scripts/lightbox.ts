/**
 * Opens the publication figure in a dialog.
 * Modified clicks keep the browser default, so the image file still opens
 * in a new tab. Without JavaScript the link goes straight to the file.
 */
export function setupLightbox(): void {
  const root = document.documentElement;
  if (root.dataset.lightboxReady === "true") return;
  root.dataset.lightboxReady = "true";

  const dialog = document.querySelector<HTMLDialogElement>("#lightbox");
  const image = dialog?.querySelector("img");
  const caption = dialog?.querySelector("figcaption");
  const closeButton = dialog?.querySelector<HTMLButtonElement>(".lightbox-close");
  if (!dialog || !image || !caption || !closeButton) return;

  closeButton.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  document.querySelectorAll<HTMLAnchorElement>("a.figure-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const source = link.querySelector("img");
      const figureCaption = link.closest("figure")?.querySelector("figcaption");
      if (!source) return;
      event.preventDefault();
      image.src = source.currentSrc || source.src;
      image.alt = source.alt;
      caption.textContent = figureCaption?.textContent?.trim() ?? "";
      if (!dialog.open) dialog.showModal();
      closeButton.focus();
    });
  });
}
