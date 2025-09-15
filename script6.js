// Dark/Light Mode Toggle
const modeToggle = document.getElementById("mode-toggle");
const body = document.body;

// Set initial button for dark mode default
modeToggle.textContent = "☀️"; // shows next mode

modeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Update button to show the mode the user will switch to
  if (body.classList.contains("dark-mode")) {
    modeToggle.textContent = "☀️"; // click to switch to light
  } else {
    modeToggle.textContent = "🌙"; // click to switch to dark
  }
});

// Highlight active section in navbar
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 60;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});
