const menuOpen = document.getElementById("menuOpen");
const menuClose = document.getElementById("menuClose");
const navLinks = document.getElementById("navLinks");
const overlay = document.getElementById("overlay");

menuOpen.addEventListener("click", () => {
  navLinks.classList.add("active");
  overlay.classList.add("active");
});

menuClose.addEventListener("click", () => {
  navLinks.classList.remove("active");
  overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
  navLinks.classList.remove("active");
  overlay.classList.remove("active");
});
