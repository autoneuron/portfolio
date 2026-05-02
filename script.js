// Typing Effect
const typingText = document.querySelector(".typing-text");
const roles = ["Frontend Web Developer", "UI/UX Designer", "Web Architect"];
let roleIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < roles[roleIndex].length) {
        typingText.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        typingText.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 500);
    }
}

document.addEventListener("DOMContentLoaded", type);

// Scroll Reveal Animations
ScrollReveal().reveal('.hero-content, .heading', { origin: 'top', distance: '80px', duration: 2000, delay: 200 });
ScrollReveal().reveal('.skill-card, .project-card, .service-card', { interval: 200, origin: 'bottom', distance: '50px' });

// Sticky Navbar & Back to Top Logic
const backToTop = document.getElementById("backToTop");
window.onscroll = () => {
    if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
};

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    // Add CSS for .nav-links.active { display: flex; flex-direction: column; ... } 
});