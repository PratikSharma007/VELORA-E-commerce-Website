const hamburger = document.querySelector("#hamburger");
const nav = document.querySelector("#navbar");
const closeButton = document.querySelector("#closeButton");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    nav.classList.add("active");
  });

  closeButton.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}
