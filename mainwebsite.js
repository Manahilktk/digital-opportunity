// Typing animation for hero text
document.addEventListener("DOMContentLoaded", function () {
    const text = "Welcome to Digital E-Com Freelancer Hub";
    const typingElement = document.querySelector(".animate-text");
    let index = 0;
  
    function typeEffect() {
      if (index < text.length) {
        typingElement.innerHTML = text.substring(0, index + 1) + "<span class='cursor'>|</span>";
        index++;
        setTimeout(typeEffect, 80); // typing speed
      } else {
        typingElement.innerHTML = text; // remove cursor
      }
    }
  
    typeEffect();
  });
  
  // Fade-in effect on scroll for cards
  window.addEventListener("scroll", function () {
    const cards = document.querySelectorAll(".card");
    const triggerBottom = window.innerHeight * 0.8;
  
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
  
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      } else {
        card.classList.remove("show");
      }
    });
  });
  
  // Navbar background change on scroll
  window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
  
  // Smooth scroll for navbar links
  document.querySelectorAll("nav ul li a").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    });
  });
  
  // Logout button logic
  function logout() {
    window.location.href = "index.html";
  }
  
  