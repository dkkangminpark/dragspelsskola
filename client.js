const routeContent = {
  "/material": "/comp/material.html",
  "/material/": "/comp/material.html",
  "/faq": "/comp/faq.html",
  "/faq/": "/comp/faq.html",
  "/forfattaren": "/comp/author.html",
  "/forfattaren/": "/comp/author.html",
};

document.addEventListener("htmx:configRequest", (event) => { /* CHECK IF HTMX IS SENDING A REQUEST */
  const element = event.detail.elt; /* FINDS THE ELEMENT THAT TRIGGERED THE HTMX REQUEST */

  if (!element.hasAttribute("data-route-content")) { /* DOES THIS HTML ELEMENT HAVE THE ATTRIBUTE "DATA-ROUTE-CONTENT" */
    return; /* STOPS THE CODE */
  }

  const contentUrl = routeContent[window.location.pathname]; /* FIND OUT WHICH PAGE WE'RE VISITING ->  "window.location.pathname" TELLS JS WHAT URL YOU'RE CURENTLY VISITING*/
  if (contentUrl) {
    /* IF JS FOUND A MATCHING FILE, IT TELLS HTMX */
    event.detail.path = contentUrl; /* Instead of requesting the original URL, REQUEST THIS FILE INSTEAD! */
  }
});

function toggleHidden(selector) {
  document.querySelector(selector).classList.toggle("hidden");
}

// Toggles the presentation visibility
function togglePresentation() {
  const button = document.querySelector("#presentation button");
  const next = button.nextElementSibling;

  next.classList.toggle("hidden");
  button.textContent = next.classList.contains("hidden") /* IF */ ? "Visa" /* TRUE */ : "Dölj" /* FALSE */;
}

// Always shows the presentation and scrolls to the selected section
function showPresentation(targetId) {
  const button = document.querySelector("#presentation button");
  const next = button.nextElementSibling;
  const target = document.querySelector(targetId);

  next.classList.remove("hidden");
  button.textContent = "Dölj";

  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - 30,
    behavior: "smooth",
  });
  // window.scrollTo() = Tells the browser to scroll to a specific position on the page.
  // top: = Specifies the vertical scroll position in pixels.
  // target.getBoundingClientRect() = Gets the position and size of the target element relative to the visible browser window.
  // .top = Gets the distance in pixels between the top of the browser's visible window and the top of the target element.
  // window.scrollY = Gets how many pixels the user has already scrolled down the page.
  // - 30 = Subtracts 30 pixels so the target appears 30 pixels below the top of the screen.
  // behavior: "smooth" = Makes the scrolling smooth instead of jumping instantly.
}

function toggleNext(button) {
  const next = button.nextElementSibling;

  next.classList.toggle("hidden");
}
