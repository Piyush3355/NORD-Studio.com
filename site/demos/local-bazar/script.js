const testimonials = [
  {
    quote:
      "I found a tiny bakery two blocks from my apartment that I'd walked past for years. Now Saturday coffee and a warm cardamom bun are our little neighborhood ritual.",
    name: "Jamie Morgan",
    role: "North Park neighbor",
    initials: "JM",
  },
  {
    quote:
      "We were visiting family in a new part of town and found a lovely little plant shop through Local Bazar. The owner gave us the best tips for our balcony garden.",
    name: "Priya Shah",
    role: "Weekend wanderer",
    initials: "PS",
  },
  {
    quote:
      "As a ceramic artist, it means a lot when someone finds my little studio and comes by in person. I've met so many kind neighbors who appreciate handmade things.",
    name: "Alex Rivera",
    role: "Local maker",
    initials: "AR",
  },
];

const testimonialList = document.querySelector("#testimonial-list");
const testimonialCounter = document.querySelector(".testimonial-controls span");
let testimonialIndex = 0;
let testimonialLayout = null;

function renderTestimonials(force = false) {
  const isMobile = window.matchMedia("(max-width: 700px)").matches;
  if (!force && testimonialLayout === isMobile) return;
  testimonialLayout = isMobile;
  const visibleCount = isMobile ? 1 : testimonials.length;
  const visibleTestimonials = Array.from({ length: visibleCount }, (_, index) =>
    testimonials[(testimonialIndex + index) % testimonials.length],
  );

  testimonialList.innerHTML = visibleTestimonials
    .map(
      (item) => `
        <article class="testimonial-card">
          <div class="stars-rating" aria-label="5 out of 5 stars">★★★★★</div>
          <p class="testimonial-quote">“${item.quote}”</p>
          <div class="testimonial-person">
            <span class="testimonial-avatar" aria-hidden="true">${item.initials}</span>
            <span><b>${item.name}</b><small>${item.role}</small></span>
          </div>
        </article>`,
    )
    .join("");

  testimonialCounter.innerHTML = `<b>${String(testimonialIndex + 1).padStart(2, "0")}</b> / 03`;
}

document.querySelector(".testimonial-prev").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + testimonials.length - 1) % testimonials.length;
  renderTestimonials(true);
});

document.querySelector(".testimonial-next").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonials(true);
});

window.matchMedia("(max-width: 700px)").addEventListener("change", () => renderTestimonials());
window.addEventListener("resize", () => renderTestimonials(), { passive: true });
renderTestimonials();

const featureContent = {
  follow: ["Browse neighborhood shops", "Find a new favorite around the corner", "Explore the independent places that make your neighborhood feel like yours."],
  reviews: ["Read neighbor recommendations", "Good advice from people close by", "See the places your neighbors love and find a little inspiration for your next outing."],
  calls: ["Find a shop nearby", "The good stuff is closer than you think", "Browse independent shops, cafés, and makers around your neighborhood."],
  calendar: ["Plan a local day out", "Make a lovely day of it", "Put your favorite coffee stop, market, and little shop together in one neighborhood wander."],
  inbox: ["Save your favorite spots", "Keep the good places close", "Save the shops and makers you'd love to visit again or share with a friend."],
  database: ["Meet the local makers", "Know the person behind the find", "Discover the stories, care, and craft behind your neighborhood's independent businesses."],
  websites: ["Explore independent stores", "Find something you won't see everywhere", "From thoughtful gifts to everyday essentials, discover shops with a local point of view."],
  forms: ["Find thoughtful gifts", "A little something with a story", "Browse local makers and independent shops when you're looking for a gift that feels personal."],
  campaigns: ["See what's on this week", "Your neighborhood has plans", "Find a weekend market, a pop-up, or something fun happening just around the corner."],
};

document.querySelectorAll(".feature-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".feature-tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    const [name, title, description] = featureContent[tab.dataset.feature];
    document.querySelector("#feature-name").textContent = name;
    document.querySelector("#preview-title").textContent = title;
    document.querySelector("#preview-description").textContent = description;
  });
});

document.querySelectorAll(".billing-button").forEach((button) => {
  button.addEventListener("click", () => {
    const yearly = button.dataset.billing === "yearly";
    document.querySelectorAll(".billing-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".price strong").forEach((price) => {
      price.textContent = `$${price.dataset[yearly ? "year" : "month"]}`;
    });
    document.querySelectorAll(".billing-note").forEach((note) => {
      note.textContent = yearly ? "Billed annually" : "Billed monthly";
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
  mainNav.classList.toggle("open", !expanded);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

const toast = document.querySelector(".toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(event.currentTarget).get("email");
  if (!email) return;
  showToast("Demo newsletter preview only. No email was sent.");
  event.currentTarget.reset();
});

document.querySelectorAll('a[href="#contact"]').forEach((link) => {
  if (link.closest(".newsletter-form")) return;
  if (link.getAttribute("href").startsWith("mailto:")) return;
  link.addEventListener("click", (event) => {
    if (link.textContent.toLowerCase().includes("business") || link.textContent.toLowerCase().includes("shop")) {
      event.preventDefault();
      showToast("Demo listing preview only. No account or listing was created.");
    }
  });
});

const revealSelector = [
  ".section-heading",
  ".leak-card",
  ".product-card",
  ".feature-tab",
  ".feature-preview",
  ".need-card",
  ".cost-total",
  ".tool-row",
  ".tool-total",
  ".quote-copy",
  ".quote-stat-card",
  ".step-card",
  ".ceo-image-wrap",
  ".ceo-copy",
  ".integration-orbit",
  ".resource-copy",
  ".ebook-wrap",
  ".price-card",
  ".testimonial-card",
  ".faq-list details",
  ".final-cta .section-inner > *",
];

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    )
  : null;

function observeRevealElements(elements = document.querySelectorAll(revealSelector.join(","))) {
  if (
    !revealObserver ||
    document.visibilityState === "hidden" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  document.documentElement.classList.add("has-scroll-reveal");
  elements.forEach((element, index) => {
    if (element.classList.contains("scroll-reveal")) return;
    element.classList.add("scroll-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 5) * 65}ms`);
    revealObserver.observe(element);
  });
}

observeRevealElements();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    observeRevealElements();
    return;
  }

  document.documentElement.classList.remove("has-scroll-reveal");
  document.querySelectorAll(".scroll-reveal").forEach((element) => {
    element.classList.remove("scroll-reveal", "is-visible");
    element.style.removeProperty("--reveal-delay");
  });
});
new MutationObserver(() => observeRevealElements(testimonialList.querySelectorAll(".testimonial-card"))).observe(
  testimonialList,
  { childList: true },
);

const scrollProgress = document.querySelector(".scroll-progress");

function updateScrollProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress, { passive: true });
updateScrollProgress();

const dashboardWrap = document.querySelector(".dashboard-wrap");
const dashboard = document.querySelector(".dashboard");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let dashboardFrame = 0;

function updateDashboardPose() {
  if (reducedMotion.matches || document.visibilityState === "hidden" || dashboardFrame) return;

  dashboardFrame = window.requestAnimationFrame(() => {
    const top = dashboardWrap.getBoundingClientRect().top;
    const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.86 - top) / (window.innerHeight * 0.65)));
    dashboard.style.setProperty("--dashboard-rise", `${(1 - progress) * 44}px`);
    dashboard.style.setProperty("--dashboard-tilt", `${10 - progress * 8}deg`);
    dashboard.style.setProperty("--dashboard-scale", `${0.96 + progress * 0.04}`);
    dashboardWrap.style.setProperty("--floating-left", `${18 - progress * 36}px`);
    dashboardWrap.style.setProperty("--floating-right", `${-12 + progress * 24}px`);
    dashboardFrame = 0;
  });
}

window.addEventListener("scroll", updateDashboardPose, { passive: true });
window.addEventListener("resize", updateDashboardPose, { passive: true });
reducedMotion.addEventListener("change", updateDashboardPose);
updateDashboardPose();

const dashboardPointer = window.matchMedia("(pointer: fine) and (min-width: 701px)");
const resetDashboardPointer = () => {
  dashboard.style.setProperty("--dashboard-pointer-x", "0deg");
  dashboard.style.setProperty("--dashboard-pointer-y", "0deg");
};
dashboardWrap.addEventListener("pointermove", (event) => {
  if (!dashboardPointer.matches || reducedMotion.matches) return;
  const rect = dashboardWrap.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  dashboard.style.setProperty("--dashboard-pointer-x", `${-y * 4}deg`);
  dashboard.style.setProperty("--dashboard-pointer-y", `${x * 7}deg`);
});
dashboardWrap.addEventListener("pointerleave", resetDashboardPointer);
reducedMotion.addEventListener("change", resetDashboardPointer);
dashboardPointer.addEventListener("change", resetDashboardPointer);

const tourScenes = [
  {
    title: "A neighborhood of little discoveries",
    headingLead: "Good things are",
    headingAccent: "closer than you think.",
    description: "Take a little look around. The next place you love could be just around the corner.",
  },
  {
    title: "Meet the people behind your finds",
    headingLead: "Little shops.",
    headingAccent: "Big heart.",
    description: "Say hello to the makers, shopkeepers, and neighbors who make your area feel like yours.",
  },
  {
    title: "Make your new favorite a ritual",
    headingLead: "Keep a little local",
    headingAccent: "in your everyday.",
    description: "Find a place to return to, bring a friend along, and make the neighborhood part of your story.",
  },
];
const tourDialog = document.querySelector(".tour-dialog");
const tourStage = document.querySelector(".tour-stage");
const tourPlayButton = document.querySelector(".play-button");
const tourToggleButton = document.querySelector(".tour-play-toggle");
let tourIndex = 0;
let tourTimer = 0;

function setTourScene(index) {
  tourIndex = (index + tourScenes.length) % tourScenes.length;
  const scene = tourScenes[tourIndex];
  tourStage.dataset.scene = String(tourIndex);
  document.querySelector("#tour-scene-title").textContent = scene.title;
  document.querySelector("#tour-title").innerHTML = `${scene.headingLead} <span>${scene.headingAccent}</span>`;
  document.querySelector("#tour-description").textContent = scene.description;
  document.querySelector(".tour-step-number").textContent = String(tourIndex + 1).padStart(2, "0");
  document.querySelectorAll(".tour-step").forEach((button, buttonIndex) => {
    const active = buttonIndex === tourIndex;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function stopTour() {
  window.clearInterval(tourTimer);
  tourTimer = 0;
  tourStage.dataset.playing = "false";
  tourToggleButton.innerHTML = '<span aria-hidden="true">▶</span> Play the tour';
  tourToggleButton.setAttribute("aria-pressed", "false");
}

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches && tourDialog.open) stopTour();
});

function startTour() {
  window.clearInterval(tourTimer);
  tourStage.dataset.playing = "true";
  tourToggleButton.innerHTML = '<span aria-hidden="true">Ⅱ</span> Pause the tour';
  tourToggleButton.setAttribute("aria-pressed", "true");
  tourTimer = window.setInterval(() => setTourScene(tourIndex + 1), 5200);
}

tourPlayButton.addEventListener("click", () => {
  tourDialog.showModal();
  setTourScene(0);
  if (reducedMotion.matches) stopTour();
  else startTour();
});

document.querySelector(".tour-close").addEventListener("click", () => tourDialog.close());
tourDialog.addEventListener("close", stopTour);
tourDialog.addEventListener("click", (event) => {
  const bounds = tourDialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  ) {
    tourDialog.close();
  }
});
tourToggleButton.addEventListener("click", () => {
  if (tourTimer) stopTour();
  else startTour();
});
document.querySelectorAll(".tour-step").forEach((button) => {
  button.addEventListener("click", () => setTourScene(Number(button.dataset.tourStep)));
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    renderTestimonials();
    updateDashboardPose();
    return;
  }
  if (tourTimer) stopTour();
  if (!dashboardFrame) return;
  window.cancelAnimationFrame(dashboardFrame);
  dashboardFrame = 0;
});

document.addEventListener("pointermove", (event) => {
  if (!window.matchMedia("(pointer: fine)").matches || !(event.target instanceof Element)) return;
  const card = event.target.closest(".leak-card,.product-card,.step-card,.price-card,.testimonial-card");
  if (!card) return;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
  card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
});
