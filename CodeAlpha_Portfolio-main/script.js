// Header shadow effect on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.6)";
  } else {
    header.style.boxShadow = "none";
  }
});

console.log("Harsh's Portfolio loaded successfully!");
