// Scroll-reveal animations and header shadow. Pages work without this file.
(function () {
  const top = document.querySelector(".top");
  const onScroll = () => top && top.classList.toggle("scrolled", window.scrollY > 6);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  const els = document.querySelectorAll("main h1, main h2, main .lead, main .card:not(.dash), main .tablewrap, main .video, main .stat, main .hero .cta");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 });
  els.forEach((e, i) => { e.classList.add("reveal"); e.style.setProperty("--d", (i % 4) * 0.06 + "s"); io.observe(e); });
})();
