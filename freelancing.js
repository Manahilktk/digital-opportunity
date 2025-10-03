// Typing effect for hero title
document.addEventListener("DOMContentLoaded", function () {
    const text = "🌐 Digital Marketing";
    const typingElement = document.querySelector(".animate-text");
    let index = 0;
  
    function typeEffect() {
      if (index < text.length) {
        typingElement.innerHTML = text.substring(0, index + 1) + "<span class='cursor'>|</span>";
        index++;
        setTimeout(typeEffect, 100);
      } else {
        typingElement.innerHTML = text;
      }
    }

    typeEffect();
  });
  
  