const toast = document.querySelector(".toast");
let toastTimer;

const screenSections = Array.from(document.querySelectorAll("[data-screen]"));
const screenNavItems = Array.from(document.querySelectorAll("[data-screen-target]"));

const messages = new Map([
  ["Directions", "Opening Apple Maps"],
  ["Open map", "Opening Apple Maps"],
  ["Instagram", "Opening Instagram"],
  ["+49 157 56428451", "Calling Cup&Cozy"],
]);

function showToast(message) {
  if (!toast || !message) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1400);
}

document.querySelectorAll(".interactive").forEach((element) => {
  element.addEventListener("click", (event) => {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;

    if (getComputedStyle(element).position === "static") {
      element.style.position = "relative";
    }
    element.style.overflow = "hidden";
    element.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());

    const label = element.textContent.trim().replace(/\s+/g, " ");
    showToast(messages.get(label));
  });
});

function showScreen(screenName, updateHash = true) {
  const knownScreen = screenSections.some((section) => section.dataset.screen === screenName);
  const nextScreen = knownScreen ? screenName : "home";

  screenSections.forEach((section) => {
    const active = section.dataset.screen === nextScreen;
    section.hidden = !active;
    section.classList.toggle("screen-active", active);

    if (active) {
      section.style.animation = "none";
      section.offsetHeight;
      section.style.animation = "";
    }
  });

  screenNavItems.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.screenTarget === nextScreen);
    item.setAttribute("aria-current", item.dataset.screenTarget === nextScreen ? "page" : "false");
  });

  if (updateHash) {
    const hash = nextScreen === "home" ? "#home" : `#${nextScreen}`;
    history.pushState({ screen: nextScreen }, "", hash);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

screenNavItems.forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    showScreen(item.dataset.screenTarget);
  });
});

window.addEventListener("popstate", () => {
  showScreen(window.location.hash.replace("#", "") || "home", false);
});

showScreen(window.location.hash.replace("#", "") || "home", false);

const tabs = Array.from(document.querySelectorAll(".tab"));
const panels = Array.from(document.querySelectorAll(".menu-panel"));

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.toggle("is-active", item === tab);
      item.setAttribute("aria-selected", item === tab ? "true" : "false");
    });

    panels.forEach((panel) => {
      const active = panel.id === tab.getAttribute("aria-controls");
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  });
});
