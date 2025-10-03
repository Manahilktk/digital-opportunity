// Button click
document.querySelector(".btn").addEventListener("click", () => {
    alert("✨ Explore creative designs with us!");
  });
  
  // Card hover animation
  const cards = document.querySelectorAll(".category-card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "scale(1.1)";
      card.style.background = "#004aad";
      card.style.color = "#fff";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "scale(1)";
      card.style.background = "#fff";
      card.style.color = "#004aad";
    });
  });
  