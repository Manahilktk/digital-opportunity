// Button click action
document.querySelector(".btn").addEventListener("click", () => {
    alert("Your online store journey starts now! 🛒🚀");
  });
  
  // Category hover effect
  const cards = document.querySelectorAll(".category-card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.background = "#004aad";
      card.style.color = "#fff";
    });
    card.addEventListener("mouseleave", () => {
      card.style.background = "#fff";
      card.style.color = "#004aad";
    });
  });
  