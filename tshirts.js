document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector(".tshirts-main");
  const desktopTitle = document.querySelector(".page-title");

  // =========================
  // MOBILE PAGE TITLE
  // =========================
  function handleTitlePlacement() {
    if (!main || !desktopTitle) return;
    const mobileTitle = document.querySelector(".mobile-page-title");

    if (window.innerWidth <= 700) {
      if (!mobileTitle) {
        const clone = desktopTitle.cloneNode(true);
        clone.classList.remove("page-title");
        clone.classList.add("mobile-page-title");
        main.prepend(clone);
      }
    } else if (mobileTitle) {
      mobileTitle.remove();
    }
  }

  handleTitlePlacement();
  window.addEventListener("resize", handleTitlePlacement);

  // =========================
  // FADE SLIDE UP FOR INTRO + EACH PHOTO
  // =========================
  main?.querySelectorAll(".tshirts-sobre, .tshirt-item").forEach((item, index) => {
    item.style.animation = `fadeSlideUp 0.6s ease forwards ${index * 0.15}s`;
  });
});
