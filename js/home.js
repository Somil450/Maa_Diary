const intro = document.getElementById("intro");
const home = document.getElementById("home");
const heart = document.getElementById("heart");

// Show intro only once
if (localStorage.getItem("maaIntroDone")) {
  intro.style.display = "none";
  home.classList.remove("hidden");
}

// Heart click
heart.addEventListener("click", () => {
  localStorage.setItem("maaIntroDone", "yes");

  intro.classList.add("fade-out");

  setTimeout(() => {
    intro.style.display = "none";
    home.classList.remove("hidden");
  }, 1200);
});

// Quotes
const quotes = [
  "Roz ka chhota hisaab mann ko shaant rakhta hai.",
  
  "Vyavastha se sukoon aata hai."
];

document.getElementById("quoteText").innerText =
  quotes[new Date().getDate() % quotes.length];

// Navigation
function go(page) {
  location.href = page;
}
