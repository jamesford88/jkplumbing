// Settings: fill these in before going live (see README.md).
const CONFIG = {
  // Where enquiries are sent. Leave empty to open the visitor's email app instead.
  // Example with Formspree: "https://formspree.io/f/abcdwxyz"
  formEndpoint: "",
  // Used when formEndpoint is empty.
  email: "hello@example.com",
};

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("quote-form");
const status = form.querySelector(".form-status");

function setStatus(message, kind) {
  status.textContent = message;
  status.className = "form-status" + (kind ? " " + kind : "");
}

function validate() {
  let firstInvalid = null;
  for (const field of form.querySelectorAll("[required]")) {
    const ok = field.value.trim() !== "";
    field.setAttribute("aria-invalid", ok ? "false" : "true");
    if (!ok && !firstInvalid) firstInvalid = field;
  }
  return firstInvalid;
}

form.addEventListener("input", (event) => {
  if (event.target.getAttribute("aria-invalid") === "true" && event.target.value.trim()) {
    event.target.setAttribute("aria-invalid", "false");
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const invalid = validate();
  if (invalid) {
    setStatus("Please fill in your name, phone and a short description of the job.", "err");
    invalid.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  if (data.company) return; // spam trap filled in: silently ignore

  delete data.company;

  if (!CONFIG.formEndpoint) {
    const body = [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Suburb: ${data.suburb || "-"}`,
      `Job type: ${data.service}`,
      "",
      data.message,
    ].join("\n");
    const subject = `Quote request: ${data.service}`;
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with your enquiry ready to send.", "ok");
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  setStatus("Sending…");

  try {
    const response = await fetch(CONFIG.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    form.reset();
    setStatus("Thanks! We've got your enquiry and will be in touch soon.", "ok");
  } catch {
    setStatus("Sorry, that didn't send. Please call us instead.", "err");
  } finally {
    button.disabled = false;
  }
});

document.documentElement.classList.add("js");

// Phones: show the sticky call bar only once the hero buttons are off screen.
const callBar = document.querySelector(".mobile-call");
const heroActions = document.querySelector(".hero-actions");
if ("IntersectionObserver" in window && callBar && heroActions) {
  new IntersectionObserver(([entry]) => {
    callBar.classList.toggle("show", !entry.isIntersecting);
  }).observe(heroActions);
} else if (callBar) {
  callBar.classList.add("show");
}

// Gentle fade-in as sections scroll into view (larger screens only).
if ("IntersectionObserver" in window && window.matchMedia("(min-width: 641px)").matches) {
  const items = document.querySelectorAll(".service-list li, .steps li, .work-tile, .review-card, .area-card, .section-head, .services-head, .about-photo, .about-copy, .faq-head, .faq-list details");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => { el.classList.add("reveal"); observer.observe(el); });
}
