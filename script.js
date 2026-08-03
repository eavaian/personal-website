document.getElementById("year").textContent = new Date().getFullYear();

const navToggle = document.getElementById("navToggle");
const nav = document.querySelector(".nav");

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Project filters (projects.html only)
const filterChipsContainer = document.getElementById("filterChips");
const projectItems = document.querySelectorAll(".project-item[data-tags]");
const filterReset = document.getElementById("filterReset");
const filterEmpty = document.getElementById("filterEmpty");

function normalizeTag(tag) {
  return tag.trim().toLowerCase().replace(/\s+/g, "-");
}

function getProjectTags(item) {
  return item.dataset.tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

const PINNED_TAGS = [
  "human-computer-interaction",
  "social-computing",
  "computational-social-science",
];

if (filterChipsContainer && projectItems.length) {
  const tagLabels = new Map();
  const tagCounts = new Map();

  projectItems.forEach((item) => {
    getProjectTags(item).forEach((tag) => {
      const key = normalizeTag(tag);
      if (!key) return;
      if (!tagLabels.has(key)) tagLabels.set(key, tag);
      tagCounts.set(key, (tagCounts.get(key) || 0) + 1);
    });
  });

  const sortedTags = [...tagLabels.entries()].sort((a, b) => {
    const pinnedDiff = PINNED_TAGS.indexOf(a[0]) === -1
      ? PINNED_TAGS.length
      : PINNED_TAGS.indexOf(a[0]);
    const pinnedDiffB = PINNED_TAGS.indexOf(b[0]) === -1
      ? PINNED_TAGS.length
      : PINNED_TAGS.indexOf(b[0]);
    if (pinnedDiff !== pinnedDiffB) return pinnedDiff - pinnedDiffB;

    const countDiff = tagCounts.get(b[0]) - tagCounts.get(a[0]);
    return countDiff !== 0 ? countDiff : a[1].localeCompare(b[1]);
  });

  sortedTags.forEach(([key, label]) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip";
    chip.dataset.tag = key;
    chip.textContent = label;
    filterChipsContainer.appendChild(chip);
  });

  const activeTags = new Set();

  function updateProjects() {
    let anyVisible = false;
    projectItems.forEach((item) => {
      const tags = getProjectTags(item).map(normalizeTag);
      const isMatch = activeTags.size === 0 || tags.some((tag) => activeTags.has(tag));
      item.classList.toggle("is-hidden", !isMatch);
      if (isMatch) anyVisible = true;
    });
    if (filterEmpty) filterEmpty.classList.toggle("is-visible", !anyVisible);
  }

  filterChipsContainer.addEventListener("click", (event) => {
    const chip = event.target.closest(".filter-chip");
    if (!chip) return;
    const tag = chip.dataset.tag;
    if (activeTags.has(tag)) {
      activeTags.delete(tag);
      chip.classList.remove("active");
    } else {
      activeTags.add(tag);
      chip.classList.add("active");
    }
    updateProjects();
  });

  if (filterReset) {
    filterReset.addEventListener("click", () => {
      activeTags.clear();
      filterChipsContainer.querySelectorAll(".filter-chip").forEach((chip) => {
        chip.classList.remove("active");
      });
      updateProjects();
    });
  }
}
