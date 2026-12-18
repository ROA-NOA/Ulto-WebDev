// ===== Mobile nav toggle =====
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu after a nav link is tapped (mobile)
siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== Rituals carousel =====
const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

if (track && prevBtn && nextBtn) {
  const slideCount = track.children.length;
  let index = 0;

  const render = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
  };

  const go = (step) => {
    index = (index + step + slideCount) % slideCount;
    render();
  };

  nextBtn.addEventListener("click", () => go(1));
  prevBtn.addEventListener("click", () => go(-1));

  // Auto-advance, pause on hover
  let timer = setInterval(() => go(1), 5500);
  const carousel = document.getElementById("carousel");
  carousel.addEventListener("mouseenter", () => clearInterval(timer));
  carousel.addEventListener("mouseleave", () => {
    timer = setInterval(() => go(1), 5500);
  });

  render();
}

// ===== Active click feedback on buttons =====
// Briefly flag a button as "pressed" so touch devices (which don't get
// :hover) still show a clear colour/scale change on tap.
document.querySelectorAll(".btn").forEach((btn) => {
  const press = () => {
    btn.classList.add("is-pressed");
    window.setTimeout(() => btn.classList.remove("is-pressed"), 220);
  };
  btn.addEventListener("pointerdown", press);
});

// ===== Parallax (opt-in, respects reduced-motion) =====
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

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}
