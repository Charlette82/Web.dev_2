const button = document.getElementById("factBtn");
const fact = document.getElementById("fact");

if (button) {
  button.addEventListener("click", function() {
  fact.classList.toggle("hidden");
});
}