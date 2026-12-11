// Interações mínimas: menu mobile, sombra do cabeçalho e botão flutuante.
const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const drawer = document.getElementById("menu");
const drawerClose = document.querySelector(".drawer-close");
const overlay = document.querySelector(".overlay");
const header = document.querySelector(".site-header");
const fab = document.querySelector(".wa-fab");
const hero = document.getElementById("inicio");
const progress = document.querySelector(".scroll-progress");

function setMenu(open) {
  body.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  (open ? drawerClose : navToggle).focus();
}

navToggle.addEventListener("click", () => setMenu(true));
drawerClose.addEventListener("click", () => setMenu(false));
overlay.addEventListener("click", () => setMenu(false));

drawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && body.classList.contains("menu-open")) {
    setMenu(false);
  }
});

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 40);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
}

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);

// O botão flutuante entra depois que o hero sai da tela.
if ("IntersectionObserver" in window) {
  new IntersectionObserver(
    ([entry]) => fab.classList.toggle("is-visible", !entry.isIntersecting),
    { threshold: 0 }
  ).observe(hero);
} else {
  fab.classList.add("is-visible");
}

// Revelação suave ao rolar. Sem IntersectionObserver de propósito: assim âncoras e
// saltos de rolagem (ex.: menu) nunca deixam uma seção pulada invisível.
const revealEls = [
  ...document.querySelectorAll(
    ".section-head, .card, .step, .t-card, .about-copy, .contact-grid > div, .faq details, .note"
  ),
];

revealEls.forEach((el) => el.setAttribute("data-reveal", ""));

function revealOnScroll() {
  const limit = window.innerHeight * 0.92;
  revealEls.forEach((el) => {
    if (!el.classList.contains("is-in") && el.getBoundingClientRect().top < limit) {
      el.classList.add("is-in");
    }
  });
}

revealOnScroll();
window.addEventListener("scroll", revealOnScroll, { passive: true });
window.addEventListener("resize", revealOnScroll);
window.addEventListener("hashchange", revealOnScroll);

// Carrossel de depoimentos: cada seta rola um cartão e as pontas ganham degradê.
const track = document.querySelector(".testimonials");
const prevBtn = document.querySelector('.carousel-btn[data-dir="-1"]');
const nextBtn = document.querySelector('.carousel-btn[data-dir="1"]');

document.querySelectorAll(".carousel-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = track.querySelector(".t-card");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 24;
    track.scrollBy({ left: btn.dataset.dir * (card.offsetWidth + gap), behavior: "smooth" });
  });
});

function updateCarousel() {
  const max = track.scrollWidth - track.clientWidth;
  const atStart = track.scrollLeft <= 4;
  const atEnd = track.scrollLeft >= max - 4;
  track.classList.toggle("can-left", !atStart);
  track.classList.toggle("can-right", !atEnd && max > 0);
  prevBtn.disabled = atStart;
  nextBtn.disabled = atEnd;
}

track.addEventListener("scroll", updateCarousel, { passive: true });
window.addEventListener("resize", updateCarousel);
updateCarousel();
