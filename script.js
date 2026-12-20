// Add approved voicebanks to this list when they are ready to be published.
const voicebanks = [];

const grid = document.querySelector("#voicebank-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#voice-search");
const count = document.querySelector("#library-count");

function renderVoicebanks(query = "") {
  const term = query.trim().toLowerCase();
  const matches = voicebanks.filter((voicebank) => {
    const searchable = `${voicebank.name} ${voicebank.description} ${voicebank.type}`.toLowerCase();
    return searchable.includes(term);
  });

  grid.replaceChildren();
  count.textContent = `${matches.length} ${matches.length === 1 ? "voicebank" : "voicebanks"}`;
  emptyState.hidden = matches.length > 0;

  if (term && matches.length === 0) {
    emptyState.querySelector("h3").textContent = "No matching voicebanks.";
    emptyState.querySelector("p").textContent = "Try another search, or check back as the library grows.";
  } else {
    emptyState.querySelector("h3").textContent = "The library is warming up.";
    emptyState.querySelector("p").textContent = "No voicebanks have been published yet. Check back soon, or be the first to share one.";
  }

  matches.forEach((voicebank) => {
    const card = document.createElement("article");
    card.className = "voice-card";

    const tag = document.createElement("span");
    tag.className = "voice-tag";
    tag.textContent = voicebank.type || "Voicebank";

    const heading = document.createElement("h3");
    heading.textContent = voicebank.name;

    const description = document.createElement("p");
    description.textContent = voicebank.description || "Community voicebank.";

    card.append(tag, heading, description);

    if (voicebank.downloadUrl) {
      const link = document.createElement("a");
      link.className = "button button-primary";
      link.href = voicebank.downloadUrl;
      link.textContent = "Download";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.append(link);
    }

    grid.append(card);
  });
}

searchInput.addEventListener("input", (event) => renderVoicebanks(event.target.value));

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderVoicebanks();