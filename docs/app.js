const trustButtons = document.querySelectorAll("[data-trust-mode]");
const trustBadge = document.querySelector("[data-trust-badge]");
const staleWarning = document.querySelector("[data-stale-warning]");
const drawer = document.querySelector("[data-drawer]");
const reviewModal = document.querySelector("[data-review-modal]");

function setActiveButton(buttons, activeButton) {
  buttons.forEach((button) => {
    button.classList.toggle("is-active", button === activeButton);
  });
}

trustButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButton(trustButtons, button);
    const withSignal = button.dataset.trustMode === "with";
    trustBadge.hidden = !withSignal;
    staleWarning.hidden = withSignal;
    drawer.hidden = true;
  });
});

document.querySelectorAll("[data-open-drawer]").forEach((button) => {
  button.addEventListener("click", () => {
    drawer.hidden = false;
  });
});

document.querySelectorAll("[data-close-drawer]").forEach((button) => {
  button.addEventListener("click", () => {
    drawer.hidden = true;
  });
});

const promptButtons = document.querySelectorAll("[data-prompt-mode]");
const promptStates = document.querySelectorAll("[data-prompt-state]");

promptButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButton(promptButtons, button);
    promptStates.forEach((state) => {
      state.classList.toggle("is-active", state.dataset.promptState === button.dataset.promptMode);
    });
  });
});

document.querySelectorAll("[data-open-review]").forEach((button) => {
  button.addEventListener("click", () => {
    reviewModal.hidden = false;
    document.body.classList.add("modal-open");
  });
});

document.querySelectorAll("[data-close-review]").forEach((button) => {
  button.addEventListener("click", () => {
    reviewModal.hidden = true;
    document.body.classList.remove("modal-open");
  });
});

reviewModal?.addEventListener("click", (event) => {
  if (event.target === reviewModal) {
    reviewModal.hidden = true;
    document.body.classList.remove("modal-open");
  }
});

document.querySelectorAll(".prompt-close").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".review-prompt").style.display = "none";
  });
});

const coldButtons = document.querySelectorAll("[data-cold-mode]");
const coldStates = document.querySelectorAll("[data-cold-state]");

coldButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButton(coldButtons, button);
    coldStates.forEach((state) => {
      state.classList.toggle("is-active", state.dataset.coldState === button.dataset.coldMode);
    });
  });
});

document.querySelectorAll("[data-accept-offer]").forEach((button) => {
  button.addEventListener("click", () => {
    const accepted = document.querySelector("[data-accepted-state]");
    accepted.hidden = false;
    button.textContent = "Sample accepted";
    button.disabled = true;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (drawer) drawer.hidden = true;
  if (reviewModal) {
    reviewModal.hidden = true;
    document.body.classList.remove("modal-open");
  }
});
