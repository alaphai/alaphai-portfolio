
document.addEventListener("DOMContentLoaded", () => {

  // ==================================
  // 1. ANNÉE AUTOMATIQUE DU FOOTER
  // ==================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // ==================================
  // 2. MODE SOMBRE / MODE CLAIR
  // ==================================

  const themeToggle = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  updateThemeIcon();

  themeToggle?.addEventListener("click", () => {

    const current =
      document.documentElement.getAttribute("data-theme") || "dark";

    const next = current === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", next);

    localStorage.setItem("portfolio-theme", next);

    updateThemeIcon();

  });


  function updateThemeIcon() {

    if (!themeToggle) return;

    const isLight =
      document.documentElement.getAttribute("data-theme") === "light";

    themeToggle.innerHTML = isLight
      ? '<i class="bi bi-sun"></i>'
      : '<i class="bi bi-moon-stars"></i>';

  }


  // ==================================
  // 3. ANIMATION AU DÉFILEMENT
  // ==================================

  const revealItems = document.querySelectorAll(
    ".section-heading",
    ".skill-card",
    ".project-card", 
    ".about-panel", 
    ".fact", 
    ".contact-form", 
    ".contact-method"
  );

  revealItems.forEach(item => {
    item.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => {
      observer.observe(item);
    });

  } else {

    revealItems.forEach(item => {
      item.classList.add("visible");
    });

  }


  // ==================================
  // 4. FORMULAIRE DE CONTACT
  // ==================================

  const form = document.getElementById("contactForm");

  form?.addEventListener("submit", event => {

    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    // Remplacer par ton adresse e-mail.
    const recipient = "alaphaibarry999@gmail.com";

    const subject = encodeURIComponent(data.get("subject"));

    const body = encodeURIComponent(
      `Nom : ${data.get("name")}
E-mail : ${data.get("email")}

${data.get("message")}`
    );

    document.getElementById("formFeedback").textContent =
      "Votre application e-mail va s'ouvrir pour envoyer le message.";

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;

  });


  // ==================================
  // 5. MENU RESPONSIVE
  // ==================================

  document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {

    link.addEventListener("click", () => {

      const menu = document.getElementById("navContent");

      if (menu?.classList.contains("show")) {

        bootstrap.Collapse.getOrCreateInstance(menu).hide();

      }

    });

  });

});
