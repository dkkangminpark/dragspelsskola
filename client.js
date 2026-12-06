function toggleHidden(selector) {
  document.querySelector(selector).classList.toggle("hidden");
}

function toggleSH(button) {
  const next = button.nextElementSibling;

  next.classList.toggle("hidden");

  if (next.classList.contains("hidden")) {
    button.textContent = "Visa";
  } else {
    button.textContent = "Dölj";
  }
}

function toggleNext(button) {
  const next = button.nextElementSibling;

  next.classList.toggle("hidden");
}