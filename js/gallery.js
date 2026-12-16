document.addEventListener("DOMContentLoaded", () => {
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  const modal = document.getElementById("galleryLightbox");
  const modalImg = document.getElementById("lightboxImage");
  const modalCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (!triggers.length || !modal || !modalImg) return;

  let currentIndex = 0;

  function showAt(index) {
    currentIndex = (index + triggers.length) % triggers.length;
    const el = triggers[currentIndex];
    modalImg.src = el.getAttribute("data-lightbox-src") || "";
    modalImg.alt = el.getAttribute("data-lightbox-alt") || "NEXUS Academy Gallery";
    if (modalCaption) {
      modalCaption.textContent = `${el.getAttribute("data-lightbox-alt") || "Workshop Moment"} (${currentIndex + 1} / ${triggers.length})`;
    }
  }

  function openModal(index) {
    showAt(index);
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  triggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => openModal(idx));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (prevBtn) prevBtn.addEventListener("click", () => showAt(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showAt(currentIndex + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") showAt(currentIndex - 1);
    if (e.key === "ArrowRight") showAt(currentIndex + 1);
  });
});
