// ===== Loading sequence =====
// Globs spiral in (~2.8s of CSS animation). Once the window has loaded AND
// that minimum play time has elapsed, run: fade loader (0.5s) → blank hold
// (0.2s) → fade page content in (0.3s, via CSS transition on .is-ready).
(function () {
  const loader = document.getElementById("loader");
  const page = document.getElementById("page");
  if (!loader || !page) return;

  const MIN_PLAY = 2800; // let the whirlpool/logo animation finish
  const FADE_OUT = 500;  // matches --fade-out
  const BLANK = 200;     // matches --blank
  const start = performance.now();

  const finish = () => {
    loader.classList.add("is-hiding");            // 0.5s fade to blank
    window.setTimeout(() => {
      loader.classList.add("is-gone");            // remove from flow
      window.setTimeout(() => {
        page.classList.add("is-ready");           // 0.3s content fade-in
      }, BLANK);                                   // 0.2s blank beat
    }, FADE_OUT);
  };

  const begin = () => {
    const elapsed = performance.now() - start;
    window.setTimeout(finish, Math.max(0, MIN_PLAY - elapsed));
  };

  if (document.readyState === "complete") begin();
  else window.addEventListener("load", begin);

  // Safety net: never leave the loader stuck if something stalls
  window.setTimeout(() => {
    if (!loader.classList.contains("is-gone")) finish();
  }, 6000);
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

// ===== Scroll reveal for cards =====
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
}
