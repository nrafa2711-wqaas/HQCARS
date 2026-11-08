(() => {
  "use strict";
  const q = (s, c = document) => c.querySelector(s),
    qa = (s, c = document) => [...c.querySelectorAll(s)];
  const header = q(".header"),
    menu = q(".menu-toggle"),
    nav = q("#nav"),
    top = q(".back-top");
  q("#year") && (q("#year").textContent = new Date().getFullYear());
  q("#print-policy")?.addEventListener("click", () => window.print());
  const closeMenu = () => {
    nav?.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    nav?.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  qa("#nav a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  const onScroll = () => {
    header?.classList.toggle("scrolled", scrollY > 30);
    top?.classList.toggle("show", scrollY > 500);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  top?.addEventListener("click", () =>
    scrollTo({ top: 0, behavior: "smooth" }),
  );
  const form = q("#contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    qa(".field", form).forEach((f) => {
      f.classList.remove("invalid");
      q(".error", f).textContent = "";
    });
    let valid = true;
    const check = (id, msg, test = (v) => v.trim()) => {
      const el = q("#" + id),
        field = el.closest(".field");
      if (!test(el.value)) {
        field.classList.add("invalid");
        q(".error", field).textContent = msg;
        valid = false;
      }
    };
    check("name", "Veuillez indiquer votre nom.");
    check("email", "Saisissez une adresse e-mail valide.", (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    );
    const phone = q("#phone").value;
    if (phone && !/^[+\d\s().-]{7,20}$/.test(phone))
      check("phone", "Vérifiez le numéro de téléphone.", () => false);
    check(
      "message",
      "Décrivez votre besoin en au moins 15 caractères.",
      (v) => v.trim().length >= 15,
    );
    if (!q("#consent").checked) {
      q("#form-status").textContent =
        "Veuillez accepter la politique de confidentialité.";
      valid = false;
    } else q("#form-status").textContent = "";
    if (!valid) return;
    const data = new FormData(form),
      body = `Nom : ${data.get("name")}\nE-mail : ${data.get("email")}\nTéléphone : ${data.get("phone") || "Non indiqué"}\nDates : ${data.get("dates") || "Non indiquées"}\n\nBesoin :\n${data.get("message")}`;
    q("#form-status").textContent =
      "Votre message est prêt. Configurez l'adresse e-mail de HQ Car Rental dans main.js avant publication.";
    const configured = "[ADD COMPANY EMAIL]";
    if (!configured.startsWith("["))
      location.href = `mailto:${configured}?subject=${encodeURIComponent("Demande de location — " + data.get("name"))}&body=${encodeURIComponent(body)}`;
  });
})();
