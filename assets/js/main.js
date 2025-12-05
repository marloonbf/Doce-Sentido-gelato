// MENU MOBILE
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("show");
  });

  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navList.classList.remove("show"));
  });
}

// HERO CAROUSEL (fade + dots dinâmicos)
function initHeroCarousel() {
  const carousel = document.getElementById("heroCarousel");
  const dotsContainer = document.getElementById("heroDots");
  if (!carousel || !dotsContainer) return;

  const slides = carousel.querySelectorAll(".hero-carousel__slide");
  if (!slides.length) return;

  // cria as bolinhas dinamicamente
  dotsContainer.innerHTML = "";
  const dots = [];
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className =
      "hero-dots__dot" + (i === 0 ? " hero-dots__dot--active" : "");
    dot.dataset.slide = i;
    dotsContainer.appendChild(dot);
    dots.push(dot);
  });

  let index = 0;
  let timer;

  function goToSlide(i) {
    slides[index].classList.remove("hero-carousel__slide--active");
    dots[index].classList.remove("hero-dots__dot--active");

    index = i;

    slides[index].classList.add("hero-carousel__slide--active");
    dots[index].classList.add("hero-dots__dot--active");
  }

  function nextSlide() {
    const next = (index + 1) % slides.length;
    goToSlide(next);
  }

  function startAuto() {
    timer = setInterval(nextSlide, 3500);
  }

  // clique nas bolinhas
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const i = Number(dot.dataset.slide);
      goToSlide(i);
      clearInterval(timer);
      startAuto();
    });
  });

  startAuto();
}


// SLIDER HORIZONTAL (parceiros / clientes / chocottones)
function initHorizontalSlider(trackId, intervalMs = 4000) {
  const track = document.getElementById(trackId);
  if (!track) return;

  const items = track.querySelectorAll(".slider__item");
  if (!items.length) return;

  let index = 0;
  let timer;

  function getItemsPerView() {
    const w = window.innerWidth;
    if (w >= 1024) return 3;
    if (w >= 720) return 2;
    return 1;
  }

  function updatePosition() {
    const perView = getItemsPerView();
    const maxIndex = Math.max(0, items.length - perView);
    if (index > maxIndex) index = 0;

    const step = 100 / perView;
    const offset = index * step;
    track.style.transform = `translateX(-${offset}%)`;
  }

  function nextSlide() {
    const perView = getItemsPerView();
    const maxIndex = Math.max(0, items.length - perView);
    index = index >= maxIndex ? 0 : index + 1;
    updatePosition();
  }

  function startAuto() {
    timer = setInterval(nextSlide, intervalMs);
  }

  track.addEventListener("mouseenter", () => clearInterval(timer));
  track.addEventListener("mouseleave", () => startAuto());
  window.addEventListener("resize", () => updatePosition());

  updatePosition();
  startAuto();
}

// REVEAL ON SCROLL
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ANO NO RODAPÉ
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// INICIALIZA TUDO
initHeroCarousel();
initHorizontalSlider("partnersSlider", 3800);
initHorizontalSlider("clientsSlider", 3600);
initHorizontalSlider("chocottonesSlider", 3400);
