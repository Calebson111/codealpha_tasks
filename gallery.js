document.addEventListener("DOMContentLoaded", () => {

  const navLinks = document.querySelectorAll(".nav-links a");

  // highlight active link
  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });

});
document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!menuToggle || !navLinks) return;

  // toggle menu
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

});

document.addEventListener("DOMContentLoaded", () => {

  // 1. GET CATEGORY FROM URL
  const params = new URLSearchParams(window.location.search);
  let currentCategory = params.get("category") || "all";

  const images = document.querySelectorAll(".image-card");
  const buttons = document.querySelectorAll(".filter-buttons button");
  const searchInput = document.getElementById("searchInput");

  // 2. MAIN FILTER FUNCTION
  function applyFilter() {

    const searchValue = searchInput.value.trim().toLowerCase();

    images.forEach(img => {

      const imgCategory = img.getAttribute("data-category").toLowerCase();

      // CATEGORY FILTER (from buttons or homepage)
      const matchCategory =
        currentCategory === "all" ||
        imgCategory === currentCategory;

      // SEARCH FILTER (category only search)
      const matchSearch =
        searchValue === "" ||
        imgCategory.includes(searchValue);

      // FINAL DECISION
      if (matchCategory && matchSearch) {
        img.style.display = "";
      } else {
        img.style.display = "none";
      }

    });

  }

  // 3. BUTTON CLICK FILTERING
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {

      currentCategory = btn.getAttribute("data-filter");

      updateActiveButton();
      applyFilter();

    });
  });

  // 4. SEARCH INPUT FILTERING
  searchInput.addEventListener("input", () => {
    applyFilter();
  });

  // 5. ACTIVE BUTTON UI
  function updateActiveButton() {

    buttons.forEach(btn => {
      btn.classList.remove("active");

      if (btn.getAttribute("data-filter") === currentCategory) {
        btn.classList.add("active");
      }
    });

  }

  // 6. INITIAL LOAD (from homepage)
  updateActiveButton();
  applyFilter();

});

document.addEventListener("DOMContentLoaded", () => {

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const closeBtn = document.querySelector(".close");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");
  const zoomIn = document.querySelector(".zoom-in");
  const zoomOut = document.querySelector(".zoom-out");

  const images = Array.from(document.querySelectorAll(".image-card img"));

  let currentIndex = 0;
  let scale = 1;

  // OPEN LIGHTBOX
  function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = images[currentIndex].src;
    lightbox.classList.remove("hidden");
    scale = 1;
    lightboxImg.style.transform = "scale(1)";
  }

  // CLOSE LIGHTBOX
  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }

  // NEXT IMAGE
  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    openLightbox(currentIndex);
  }

  // PREV IMAGE
  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    openLightbox(currentIndex);
  }

  // ZOOM IN
  function zoomInFunc() {
    scale += 0.2;
    lightboxImg.style.transform = `scale(${scale})`;
  }

  // ZOOM OUT
  function zoomOutFunc() {
    scale = Math.max(1, scale - 0.2);
    lightboxImg.style.transform = `scale(${scale})`;
  }

  // IMAGE CLICK
  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  // BUTTON EVENTS
  closeBtn.addEventListener("click", closeLightbox);
  nextBtn.addEventListener("click", nextImage);
  prevBtn.addEventListener("click", prevImage);
  zoomIn.addEventListener("click", zoomInFunc);
  zoomOut.addEventListener("click", zoomOutFunc);

  // CLICK OUTSIDE TO CLOSE
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // KEYBOARD CONTROLS
  document.addEventListener("keydown", (e) => {

    if (lightbox.classList.contains("hidden")) return;

    switch (e.key) {
      case "Escape":
        closeLightbox();
        break;
      case "ArrowRight":
        nextImage();
        break;
      case "ArrowLeft":
        prevImage();
        break;
      case "+":
        zoomInFunc();
        break;
      case "-":
        zoomOutFunc();
        break;
    }

  });

});

