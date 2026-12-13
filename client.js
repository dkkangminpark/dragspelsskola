const routeContent = {
  "/material": "/comp/material.html",
  "/material/": "/comp/material.html",
  "/faq": "/comp/faq.html",
  "/faq/": "/comp/faq.html",
  "/forfattaren": "/comp/author.html",
  "/forfattaren/": "/comp/author.html",
};

document.addEventListener("htmx:configRequest", (event) => {
  const element = event.detail.elt;

  if (!element.hasAttribute("data-route-content")) {
    return;
  }

  const contentUrl = routeContent[window.location.pathname];
  if (contentUrl) {
    event.detail.path = contentUrl;
  }
});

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
