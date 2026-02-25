const progress = document.getElementById("progress");
const nav = document.getElementById("nav");

const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

function updateProgress() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = percent + "%";

  if (scrollTop > 10) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");
}

window.addEventListener("scroll", updateProgress);
window.addEventListener("resize", updateProgress);
updateProgress();

hamburger.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("open")) {
      menu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
});

document.addEventListener("click", (e) => {
  const clickedInside = menu.contains(e.target) || hamburger.contains(e.target);
  if (!clickedInside && menu.classList.contains("open")) {
    menu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }
});