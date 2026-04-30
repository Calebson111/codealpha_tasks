document.addEventListener("DOMContentLoaded", () => {

  const navLinks = document.querySelectorAll(".nav-links a");

  // highlight active link
  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });

});
function openCategory (category){
  window.location.href = `gallery.html?category=${encodeURIComponent(category)}`;
}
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

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }

  // ONLY homepage images
  document.querySelectorAll(".image-grid .image-card img").forEach(img => {
    img.addEventListener("click", () => {
      openLightbox(img.src);
    });
  });

  // close actions
  document.querySelector(".close").addEventListener("click", closeLightbox);

  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

});

document.addEventListener("DOMContentLoaded", () => {

  const heroImage = document.getElementById("heroImage");

  if (!heroImage) return;

  const images = [
    "https://picsum.photos/seed/h1/1200/600",
    "https://picsum.photos/seed/h2/1200/600",
    "https://picsum.photos/seed/h3/1200/600",
    "https://picsum.photos/seed/h4/1200/600"
  ];

  let index = 0;

  function changeHero() {
    index = (index + 1) % images.length;

    heroImage.style.opacity = 0;

    setTimeout(() => {
      heroImage.src = images[index];
      heroImage.style.opacity = 1;
    }, 300);
  }

  setInterval(changeHero, 5000);

});


document.addEventListener("DOMContentLoaded", () => {

  
  // ===== LATEST HIGHLIGHTS =====
  const highlightImages = document.querySelectorAll(".image-grid .image-card img");

  highlightImages.forEach((img, i) => {

    let count = 1;

    setInterval(() => {
      count++;

      img.style.opacity = 0;

      setTimeout(() => {
        img.src = `https://picsum.photos/seed/high${i}-${count}/400/400`;
        img.style.opacity = 1;
      }, 300);

    }, 7000 + (i * 500)); // slightly different timing

  });

});





document.addEventListener("DOMContentLoaded", () => {

  const browseBtn = document.querySelector(".browse-btn");
  const section = document.querySelector("#categories");

  if (browseBtn && section) {
    browseBtn.addEventListener("click", () => {
      section.scrollIntoView({ behavior: "smooth" });
    });
  }

});


document.addEventListener("DOMContentLoaded", () => {

  const heroImage = document.getElementById("heroImage");
  const nextBtn = document.querySelector(".hero-next");
  const prevBtn = document.querySelector(".hero-prev");

  const images = [
    "https://picsum.photos/seed/h1/1200/600",
    "https://picsum.photos/seed/h2/1200/600",
    "https://picsum.photos/seed/h3/1200/600"
  ];

  let index = 0;

  function updateHero() {
    heroImage.src = images[index];
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      index = (index + 1) % images.length;
      updateHero();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      index = (index - 1 + images.length) % images.length;
      updateHero();
    });
  }

});



