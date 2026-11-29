const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const cards = [...document.querySelectorAll(".testimonial-card")];
const dots = [...document.querySelectorAll(".dot")];

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

function showTestimonial(index) {
  cards.forEach((card, cardIndex) => {
    card.classList.toggle("is-current", cardIndex === index);
  });
  dots.forEach((dot, dotIndex) => {
    const active = dotIndex === index;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-pressed", String(active));
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showTestimonial(index));
});

// Set the first slide immediately. Desktop still displays all three cards.
showTestimonial(0);
