// Carousel Java Script
document.addEventListener("DOMContentLoaded", () => {
  const carousels = document.querySelectorAll(".carousel");

  carousels.forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = carousel.querySelectorAll(".carousel-slide");
    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");

    let index = 0;

    const updateCarousel = () => {
      track.style.transform = `translateX(-${index * 100}%)`;
    };

    nextBtn.addEventListener("click", () => {
      index = (index + 1) % slides.length;
      updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
      index = (index - 1 + slides.length) % slides.length;
      updateCarousel();
    });
  });
});

// Form Submission Java Script
const form = document.querySelector(".contact-form");
const status = document.querySelector(".form-status");

if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const message = form.querySelector("#message").value.trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in all fields.";
      status.hidden = false;
      return;
    }

    if (!email.includes("@")) {
      status.textContent = "Please enter a valid email address.";
      status.hidden = false;
      return;
    }

    // Demo submission output
    console.group("📩 Demo Contact Submission");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);
    console.groupEnd();

    status.textContent = "Thank you! Your message has been received.";
    status.hidden = false;

    const button = form.querySelector(".submit-btn");
    button.disabled = true;

    setTimeout(() => {
    button.disabled = false;
    }, 1500);

    form.reset();
  });
}