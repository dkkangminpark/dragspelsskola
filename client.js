function toggleHidden(selector) {
  document.querySelector(selector).classList.toggle("hidden");
}

function togglePresentation() {
  const button = document.querySelector("#presentation button");
  const next = button.nextElementSibling;

  if (window.event.target == button) {   
    next.classList.toggle("hidden");
  
  }
  else {
    next.classList.remove("hidden");
  }
  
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
