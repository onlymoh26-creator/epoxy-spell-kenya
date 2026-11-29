
"use strict";

/* MOBILE NAVIGATION */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.setAttribute(
      "aria-label",
      opened ? "Close navigation" : "Open navigation"
    );
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", event => {
    if (
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* HOMEPAGE HERO SLIDESHOW */
const heroSlides = [...document.querySelectorAll(".hero-slide")];
const heroIndicators = document.getElementById("heroIndicators");

let activeHero = 0;

function showHero(index) {
  if (!heroSlides.length) return;

  activeHero = (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, i) => {
    slide.classList.toggle("active", i === activeHero);
  });

  if (heroIndicators) {
    [...heroIndicators.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === activeHero);
    });
  }
}

if (heroSlides.length > 1) {
  if (heroIndicators) {
    heroSlides.forEach((_, i) => {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.setAttribute("aria-label", `Show hero image ${i + 1}`);

      dot.addEventListener("click", () => showHero(i));

      heroIndicators.appendChild(dot);
    });
  }

  showHero(0);

  window.setInterval(() => {
    showHero(activeHero + 1);
  }, 7000);
}

/* GALLERY PAGE */
const galleryCategories = [
  {
    id: "residentialGallery",
    title: "Residential Epoxy Flooring",
    prefix: "residential"
  },
  {
    id: "commercialGallery",
    title: "Commercial Epoxy Flooring",
    prefix: "commercial"
  },
  {
    id: "industrialGallery",
    title: "Industrial Epoxy Flooring",
    prefix: "industrial"
  },
  {
    id: "metallicGallery",
    title: "Metallic & Decorative Epoxy",
    prefix: "metallic"
  }
];

const galleryImages = [];

galleryCategories.forEach(category => {
  const container = document.getElementById(category.id);

  if (!container) return;

  for (let n = 1; n <= 6; n++) {
    const src = `images/${category.prefix}-${n}.jpg`;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-image";

    button.setAttribute(
      "aria-label",
      `View ${category.title}, photo ${n}`
    );

    const image = document.createElement("img");

    image.src = src;
    image.alt = `${category.title}, project photograph ${n}`;
    image.loading = "lazy";

    const item = {
      src,
      title: `${category.title} — Photograph ${n}`
    };

    button.addEventListener("click", () => {
      openLightbox(
        galleryImages.findIndex(x => x.src === src)
      );
    });

    image.addEventListener("error", () => {
      button.remove();

      if (!container.querySelector(".gallery-image")) {
        container.closest(".gallery-category").hidden = true;
      }
    });

    button.appendChild(image);
    container.appendChild(button);

    galleryImages.push(item);
  }
});

/* GALLERY LIGHTBOX */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

let lightboxIndex = 0;

function openLightbox(index) {
  if (!lightbox || index < 0 || !galleryImages[index]) return;

  lightboxIndex = index;

  updateLightbox();

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  lightboxImage.src = galleryImages[lightboxIndex].src;
  lightboxCaption.textContent = galleryImages[lightboxIndex].title;
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

function moveLightbox(step) {
  if (!galleryImages.length) return;

  lightboxIndex =
    (lightboxIndex + step + galleryImages.length) %
    galleryImages.length;

  updateLightbox();
}

document.getElementById("lightboxClose")?.addEventListener(
  "click",
  closeLightbox
);

document.getElementById("lightboxPrev")?.addEventListener(
  "click",
  () => moveLightbox(-1)
);

document.getElementById("lightboxNext")?.addEventListener(
  "click",
  () => moveLightbox(1)
);

lightbox?.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", event => {
  if (!lightbox?.classList.contains("open")) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

/* AUTOMATIC FOOTER YEAR */
document.querySelectorAll("#currentYear").forEach(el => {
  el.textContent = new Date().getFullYear();
});
