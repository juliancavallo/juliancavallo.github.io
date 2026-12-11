/* Optional enhancements. All content, navigation, and downloads work without JS. */
const year = document.getElementById("year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const navigationLinks = [...document.querySelectorAll(".nav-links a")];
const navigationSections = navigationLinks
  .map((link) => document.querySelector(link.hash))
  .filter(Boolean);
const header = document.querySelector(".site-header");
let updateScheduled = false;

function updateCurrentSection() {
  const readingLine = (header?.offsetHeight ?? 0) + 80;
  let currentSection = null;

  for (const section of navigationSections) {
    if (section.getBoundingClientRect().top <= readingLine) {
      currentSection = section.id;
    }
  }

  // Contact can be shorter than the viewport; keep its navigation state accurate.
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
    currentSection = navigationSections.at(-1)?.id;
  }

  for (const link of navigationLinks) {
    if (link.hash === `#${currentSection}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  updateScheduled = false;
}

function scheduleNavigationUpdate() {
  if (!updateScheduled) {
    updateScheduled = true;
    window.requestAnimationFrame(updateCurrentSection);
  }
}

window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
window.addEventListener("resize", scheduleNavigationUpdate);
window.addEventListener("pageshow", scheduleNavigationUpdate);
document.fonts?.ready.then(scheduleNavigationUpdate);
updateCurrentSection();
