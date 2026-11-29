"use strict";

/* SHARED HAMBURGER NAVIGATION — USED ON ALL PAGES */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  document.addEventListener("click", (event) => {
    if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}

/* HOMEPAGE HERO SLIDESHOW — 7 SECOND INTERVAL */
const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
const heroIndicators = document.getElementById("heroIndicators");
let currentHeroSlide = 0;
let heroTimer = null;

function showHeroSlide(index) {
  if (!heroSlides.length) return;
  currentHeroSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentHeroSlide);
  });
  if (heroIndicators) {
    heroIndicators.querySelectorAll("button").forEach((button, buttonIndex) => {
      button.classList.toggle("active", buttonIndex === currentHeroSlide);
      button.setAttribute("aria-current", buttonIndex === currentHeroSlide ? "true" : "false");
    });
  }
}

function startHeroSlideshow() {
  if (heroSlides.length < 2) return;
  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(() => showHeroSlide(currentHeroSlide + 1), 7000);
}

if (heroIndicators && heroSlides.length) {
  heroSlides.forEach((slide, index) => {
    const indicator = document.createElement("button");
    indicator.type = "button";
    indicator.setAttribute("aria-label", `Show hero image ${index + 1}`);
    indicator.addEventListener("click", () => {
      showHeroSlide(index);
      startHeroSlideshow();
    });
    heroIndicators.appendChild(indicator);
  });
  showHeroSlide(0);
  startHeroSlideshow();
}

/* GALLERY PAGE — ONLY BUILDS IF THE GALLERY CONTAINERS EXIST */
const galleryCategories = [
  { id: "residentialGallery", title: "Residential Epoxy Flooring", prefix: "residential" },
  { id: "commercialGallery", title: "Commercial Epoxy Flooring", prefix: "commercial" },
  { id: "industrialGallery", title: "Industrial Epoxy Flooring", prefix: "industrial" },
  { id: "metallicGallery", title: "Metallic & Decorative Epoxy", prefix: "metallic" }
];
const galleryImages = [];

function buildGallery() {
  let visibleImageCount = 0;
  galleryCategories.forEach((category) => {
    const gallery = document.getElementById(category.id);
    if (!gallery) return;

    for (let imageNumber = 1; imageNumber <= 6; imageNumber++) {
      const imagePath = `images/${category.prefix}-${imageNumber}.jpg`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gallery-image";
      button.setAttribute("aria-label", `View ${category.title}, photograph ${imageNumber}`);

      const image = document.createElement("img");
      image.src = imagePath;
      image.alt = `${category.title} — project photograph ${imageNumber}`;
      image.loading = "lazy";

      const galleryItem = { src: imagePath, title: `${category.title} — Image ${imageNumber}` };
      button.addEventListener("click", () => {
        const index = galleryImages.findIndex((item) => item.src === galleryItem.src);
        openLightbox(index);
      });
      image.addEventListener("load", () => { visibleImageCount += 1; });
      image.addEventListener("error", () => {
        button.remove();
        const categorySection = gallery.closest(".gallery-category");
        if (categorySection && !categorySection.querySelector(".gallery-image")) {
          categorySection.hidden = true;
        }
      });

      button.appendChild(image);
      gallery.appendChild(button);
      galleryImages.push(galleryItem);
    }
  });
}
buildGallery();

/* GALLERY LIGHTBOX */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
let currentGalleryIndex = 0;

function openLightbox(index) {
  if (!lightbox || !galleryImages.length || index < 0) return;
  currentGalleryIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (lightboxClose) lightboxClose.focus();
}
function updateLightbox() {
  const selectedImage = galleryImages[currentGalleryIndex];
  if (!selectedImage || !lightboxImage) return;
  lightboxImage.src = selectedImage.src;
  lightboxCaption.textContent = selectedImage.title;
}
function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function changeGalleryImage(direction) {
  if (!galleryImages.length) return;
  currentGalleryIndex = (currentGalleryIndex + direction + galleryImages.length) % galleryImages.length;
  updateLightbox();
}
if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxPrev) lightboxPrev.addEventListener("click", () => changeGalleryImage(-1));
if (lightboxNext) lightboxNext.addEventListener("click", () => changeGalleryImage(1));
if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}
document.addEventListener("keydown", (event) => {
  if (!lightbox || !lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") changeGalleryImage(-1);
  if (event.key === "ArrowRight") changeGalleryImage(1);
});

/* CONTACT FORM — OPENS A PREPARED WHATSAPP ENQUIRY */
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const service = document.getElementById("contactService").value;
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !phone || !service) {
      alert("Please complete your name, phone number and enquiry type.");
      return;
    }
    const whatsappMessage = [
      "Hello Epoxy Spell Kenya,", "",
      "I would like to make an enquiry.", "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Project details: ${message || "Not provided"}`, "",
      "Please get back to me with more information."
    ].join("\n");
    const whatsappUrl = `https://wa.me/254734055529?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

/* AUTOMATIC FOOTER YEAR */
const yearElement = document.getElementById("currentYear");
if (yearElement) yearElement.textContent = new Date().getFullYear();
