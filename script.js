// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Animated role text
const roles = ["Aspiring Developer", "BCA Student", "Python Programmer", "Web Development Learner"];
const typedText = document.getElementById("typedText");
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  const role = roles[roleIndex];
  typedText.textContent = role.slice(0, letterIndex);

  if (!deleting && letterIndex < role.length) {
    letterIndex++;
    setTimeout(typeRole, 85);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1300);
  } else if (letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 38);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 300);
  }
}
typeRole();

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Highlight the current navigation section
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// Contact form: prepares an email in the visitor's default mail application.
// Replace the placeholder address below with your real email address.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const portfolioEmail = "YOUR_EMAIL@example.com";

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (portfolioEmail === "YOUR_EMAIL@example.com") {
    formNote.textContent = "Please replace YOUR_EMAIL@example.com in script.js with your real email before using this form.";
    return;
  }

  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;
  formNote.textContent = "Your email app should open with the message prepared. Please review and send it.";
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
