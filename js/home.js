// Home page slideshow (minimal JS)
(() => {
  const slides = document.querySelectorAll(".hero-slide");
  if (!slides.length) return;

  let currentSlide = 0;

  const showNextSlide = () => {
    slides[currentSlide].classList.remove("is-active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("is-active");
  };

  // Change every 5 seconds
  window.setInterval(showNextSlide, 5000);
})();

// Animated menu: open/close around the logo
(() => {
  const menu = document.querySelector(".compass-menu");
  if (!menu) return;

  const button = menu.querySelector(".compass-button");
  if (!button) return;

  let closeTimer = 0;

  const openMenu = () => {
    window.clearTimeout(closeTimer);
    menu.classList.add("is-open");
  };

  const closeMenu = () => {
    menu.classList.remove("is-open");
  };

  const scheduleClose = () => {
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      const hovering = menu.matches(":hover");
      const focusedWithin = menu.contains(document.activeElement);
      if (!hovering && !focusedWithin) closeMenu();
    }, 180);
  };

  button.addEventListener("pointerenter", openMenu);
  menu.addEventListener("pointerleave", scheduleClose);

  // Touch/click: tap the logo to toggle
  button.addEventListener("click", () => {
    menu.classList.toggle("is-open");
  });

  // Click outside closes
  document.addEventListener("pointerdown", (event) => {
    if (!menu.contains(event.target)) closeMenu();
  });

  // Escape closes
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
})();

