/* Header state, mobile menu, booking bar and gentle fade-ins.
   The menu, footer and every link live in the HTML itself so search engines
   and AI assistants can read them without running JavaScript. */
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.querySelector(".drawer");
  const bar = document.querySelector(".book-bar");
  const footer = document.querySelector(".site-footer");

  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      header.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) { toggle.click(); toggle.focus(); }
    });
  }

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 40);
    if (bar) {
      const nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight - 40;
      bar.classList.toggle("show", y > window.innerHeight * 0.6 && !nearFooter);
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
  }

  // A pause button on every clip that plays by itself.
  document.querySelectorAll(".vid video, .cine > video, .chapter > video").forEach((v) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "vid-btn";
    const paint = () => {
      b.textContent = v.paused ? "Play" : "Pause";
      b.setAttribute("aria-label", (v.paused ? "Play" : "Pause") + " video: " + (v.getAttribute("aria-label") || "clip"));
    };
    b.addEventListener("click", () => { if (v.paused) { v.play(); } else { v.removeAttribute("autoplay"); v.pause(); } });
    v.addEventListener("play", paint);
    v.addEventListener("pause", paint);
    paint();
    v.after(b);
  });

  document.querySelectorAll("a.yt[data-yt]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.yt + "?autoplay=1&rel=0";
      f.title = a.getAttribute("aria-label");
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      a.replaceChildren(f);
      a.removeAttribute("href");
    }, { once: true });
  });

  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
});
