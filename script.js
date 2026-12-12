
// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// Typing Animation

const typingElement = document.getElementById("typing");

const roles = [
  "IT Student",
  "ICT Technician NVQ Level 04",
  "Aspiring Front-End Developer",
  "Web Development Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

  const currentRole = roles[roleIndex];

  typingElement.textContent =
    currentRole.substring(0, charIndex);

  if (!deleting && charIndex < currentRole.length) {

    charIndex++;

    setTimeout(typeEffect, 90);

  } else if (deleting && charIndex > 0) {

    charIndex--;

    setTimeout(typeEffect, 45);

  } else {

    deleting = !deleting;

    if (!deleting) {
      roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, 800);
  }
}

typeEffect();


// Automatic Footer Year

document.getElementById("year").textContent =
  new Date().getFullYear();
