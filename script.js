(() => {
  const intro = document.getElementById("intro");
  const shell = document.querySelector(".site-shell");
  const body = document.body;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealSite = () => {
    if (intro) intro.classList.add("done");
    if (shell) shell.classList.add("ready");
    body.classList.remove("locked");
  };
  body.classList.add("locked");
  window.addEventListener("load", () => window.setTimeout(revealSite, reducedMotion ? 0 : 1250), { once: true });
  if (document.readyState === "complete") window.setTimeout(revealSite, 0);
  window.setTimeout(revealSite, 6500);

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    };
    toggle.addEventListener("click", () => {
      const open = !nav.classList.contains("open");
      nav.classList.toggle("open", open);
      toggle.classList.toggle("active", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add("visible"));
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => img.classList.add("image-unavailable"), { once: true });
  });
})();