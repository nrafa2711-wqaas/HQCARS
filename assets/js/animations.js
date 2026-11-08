(() => {
  "use strict";
  const loader = document.querySelector(".loader");
  const finish = () => {
    loader?.classList.add("done");
    try {
      sessionStorage.setItem("hq-loaded", "1");
    } catch {}
  };
  let seen = false;
  try {
    seen = sessionStorage.getItem("hq-loaded") === "1";
  } catch {}
  seen
    ? finish()
    : addEventListener("load", () => setTimeout(finish, 450), { once: true });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const els = document.querySelectorAll(".reveal");
  if (reduced) {
    els.forEach((e) => e.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  els.forEach((e) => observer.observe(e));
  if (matchMedia("(pointer:fine)").matches) {
    const car = document.querySelector(".car-stage");
    car?.addEventListener("pointermove", (e) => {
      const r = car.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      car.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
    });
    car?.addEventListener("pointerleave", () => (car.style.transform = ""));
  }
})();
