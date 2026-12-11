// Party Pavilion interactions: mobile navigation, event galleries and testimonials.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Each event has its own image sequence. Replace these paths with your event photographs.
const eventGalleries = {
  kids: [
    ["images/kids-01.jpeg", "Colourful children's birthday party setup"],
    ["images/kids-02.jpeg", "Children's party entertainment and activity area"],
    ["images/kids-03.jpeg", "Playful birthday dessert and party table"],
  ],
  social: [
    ["images/social-01.jpeg", "Elegant social celebration with a styled table"],
    ["images/social-02.jpeg", "Milestone celebration with decorative details"],
    ["images/social-03.jpeg", "Beautifully styled special occasion venue"],
  ],
  corporate: [
    [
      "images/corporate-01.jpeg",
      "Professional corporate event and conference setup",
    ],
    ["images/corporate-02.jpeg", "Business networking and presentation space"],
    [
      "images/corporate-03.jpeg",
      "Corporate gala dinner and branded event setup",
    ],
  ],
  school: [
    ["images/school-01.jpeg", "School celebration with decorated stage"],
    ["images/school-02.jpeg", "Graduation and prize-giving event setup"],
    ["images/school-03.jpeg", "Family and community celebration"],
  ],
};

document.querySelectorAll("[data-gallery]").forEach((card) => {
  const galleryName = card.dataset.gallery;
  const images = eventGalleries[galleryName];
  const image = card.querySelector(".gallery-image");
  const count = card.querySelector(".gallery-count");
  let currentIndex = 0;

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    image.src = images[currentIndex][0];
    image.alt = images[currentIndex][1];
    count.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  }

  card
    .querySelector(".prev")
    .addEventListener("click", () => showImage(currentIndex - 1));
  card
    .querySelector(".next")
    .addEventListener("click", () => showImage(currentIndex + 1));
});

// Rotating customer feedback. Replace sample testimonials with verified customer reviews before launch.
const testimonials = [
  {
    quote:
      "Party Pavilion understood exactly what we wanted. The children had an amazing time, the setup was beautiful and we got to enjoy the day without worrying about every little detail.",
    name: "A happy parent",
    event: "Kids' birthday celebration",
  },
  {
    quote:
      "The planning felt organised from our first conversation. Our guests were comfortable, the programme flowed beautifully and the whole event reflected our brand.",
    name: "Corporate event client",
    event: "Business gathering",
  },
  {
    quote:
      "They helped us bring the family together for a truly special occasion. The details felt personal and the day was full of the moments we hoped for.",
    name: "A delighted family",
    event: "Family milestone celebration",
  },
];

let testimonialIndex = 0;
const quoteText = document.querySelector("#quote-text");
const quoteName = document.querySelector("#quote-name");
const quoteEvent = document.querySelector("#quote-event");
const testimonialCount = document.querySelector("#testimonial-count");

function showTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  const testimonial = testimonials[testimonialIndex];
  quoteText.textContent = testimonial.quote;
  quoteName.textContent = testimonial.name;
  quoteEvent.textContent = testimonial.event;
  testimonialCount.textContent = `${String(testimonialIndex + 1).padStart(2, "0")} / ${String(testimonials.length).padStart(2, "0")}`;
}

document
  .querySelector("#testimonial-prev")
  .addEventListener("click", () => showTestimonial(testimonialIndex - 1));
document
  .querySelector("#testimonial-next")
  .addEventListener("click", () => showTestimonial(testimonialIndex + 1));
