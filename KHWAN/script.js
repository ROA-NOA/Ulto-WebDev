// ===== 1. Loading sequence (kept) =====
(function () {
  const loader = document.getElementById("loader");
  const page = document.getElementById("main");
  if (!loader || !page) return;

  const MIN_PLAY = 1600;
  const start = performance.now();

  const finish = () => {
    loader.classList.add("is-hiding");               // 0.5s fade
    window.setTimeout(() => {
      loader.classList.add("is-gone");
      window.setTimeout(() => page.classList.add("is-ready"), 200); // blank beat
    }, 500);
  };

  const begin = () => {
    const elapsed = performance.now() - start;
    window.setTimeout(finish, Math.max(0, MIN_PLAY - elapsed));
  };

  if (document.readyState === "complete") begin();
  else window.addEventListener("load", begin);

  window.setTimeout(() => { if (!loader.classList.contains("is-gone")) finish(); }, 6000);
})();

// ===== Mobile nav toggle =====
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  siteNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    })
  );
}

// ===== Rituals carousel =====
const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

if (track && prevBtn && nextBtn) {
  const slideCount = track.children.length;
  let index = 0;
  const render = () => { track.style.transform = `translateX(-${index * 100}%)`; };
  const go = (step) => { index = (index + step + slideCount) % slideCount; render(); };

  nextBtn.addEventListener("click", () => go(1));
  prevBtn.addEventListener("click", () => go(-1));

  let timer = setInterval(() => go(1), 5500);
  const carousel = document.getElementById("carousel");
  carousel.addEventListener("mouseenter", () => clearInterval(timer));
  carousel.addEventListener("mouseleave", () => { timer = setInterval(() => go(1), 5500); });
  render();
}

// ===== Active click feedback on buttons (touch-friendly) =====
document.querySelectorAll(".btn").forEach((btn) => {
  const press = () => {
    btn.classList.add("is-pressed");
    window.setTimeout(() => btn.classList.remove("is-pressed"), 220);
  };
  btn.addEventListener("pointerdown", press);
});

// ===== Parallax (respects reduced-motion) =====
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));

if (!reduceMotion && parallaxItems.length) {
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    parallaxItems.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.2;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}
