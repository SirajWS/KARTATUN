// This observer reveals card placeholders with a soft entrance animation.
const revealCards = () => {
  const cards = document.querySelectorAll(".reveal-on-scroll");

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  cards.forEach((card) => observer.observe(card));
};

// This function keeps the WhatsApp links in sync with one placeholder number.
const setupWhatsAppLinks = () => {
  const number = "21600000000";
  const defaultMessage = encodeURIComponent("Salam, ich moechte Karten bestellen.");
  const href = `https://wa.me/${number}?text=${defaultMessage}`;

  const links = document.querySelectorAll("[data-whatsapp-link]");
  links.forEach((link) => {
    link.setAttribute("href", href);
  });
};

// This utility provides smooth anchor scrolling for internal navigation.
const setupSmoothScrolling = () => {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId.length < 2) {
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
};

document.addEventListener("DOMContentLoaded", () => {
  revealCards();
  setupWhatsAppLinks();
  setupSmoothScrolling();
});
