// GSAP Hero Animation
window.addEventListener("load", () => {
  gsap.from(".hero h1", { y: -50, opacity: 0, duration: 1 });
  gsap.from(".hero .tagline", { y: 50, opacity: 0, duration: 1, delay: 0.5 });
  gsap.from(".btn", { scale: 0, opacity: 0, duration: 1, delay: 1 });
});

// Scroll Animations for sections
gsap.utils.toArray("section").forEach((sec) => {
  gsap.from(sec.children, {
    scrollTrigger: {
      trigger: sec,
      start: "top 80%",
    },
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.2
  });
});

// Mobile nav toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Personalized greeting by time
const hour = new Date().getHours();
const greeting = document.querySelector(".hero h1");
if (hour < 12) greeting.innerHTML = "Good Morning, I'm <span class='accent'>SELVENDRAN</span>";
else if (hour < 18) greeting.innerHTML = "Good Afternoon, I'm <span class='accent'>SELVENDRAN</span>";
else greeting.innerHTML = "Good Evening, I'm <span class='accent'>SELVENDRAN</span>";
