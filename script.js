const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const privacyOpen = document.getElementById("privacyOpen");
const privacyClose = document.getElementById("privacyClose");
const privacyModal = document.getElementById("privacyModal");
const revealItems = document.querySelectorAll(".reveal");
let lastScroll = window.scrollY;

const setMenu = (open) => {
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileMenu.classList.toggle("hidden", !open);
};

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  setMenu(open);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  const shouldHide = currentScroll > lastScroll && currentScroll > 90;
  header.classList.toggle("header-hidden", shouldHide);
  lastScroll = Math.max(currentScroll, 0);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => observer.observe(item));

const openPrivacy = () => {
  privacyModal.classList.remove("hidden");
  privacyModal.classList.add("flex");
  document.body.style.overflow = "hidden";
  privacyClose.focus();
};

const closePrivacy = () => {
  privacyModal.classList.add("hidden");
  privacyModal.classList.remove("flex");
  document.body.style.overflow = "";
  privacyOpen.focus();
};

privacyOpen.addEventListener("click", openPrivacy);
privacyClose.addEventListener("click", closePrivacy);

privacyModal.addEventListener("click", (event) => {
  if (event.target === privacyModal) {
    closePrivacy();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !privacyModal.classList.contains("hidden")) {
    closePrivacy();
  }
});
