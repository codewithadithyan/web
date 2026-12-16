document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  const openIcon = document.getElementById("menuOpenIcon");
  const closeIcon = document.getElementById("menuCloseIcon");

  if (menuBtn && menu) {
    function setOpen(isOpen) {
      menu.classList.toggle("hidden", !isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      if (openIcon && closeIcon) {
        openIcon.classList.toggle("hidden", isOpen);
        closeIcon.classList.toggle("hidden", !isOpen);
      }
    }

    menuBtn.addEventListener("click", () => {
      setOpen(menu.classList.contains("hidden"));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  // Mobile Programs sub-menu toggle
  const subToggle = document.getElementById("mobileProgramsToggle");
  const subList = document.getElementById("mobileProgramsSub");
  if (subToggle && subList) {
    subToggle.addEventListener("click", () => {
      const hidden = subList.classList.toggle("hidden");
      subToggle.setAttribute("aria-expanded", String(!hidden));
    });
  }
});
