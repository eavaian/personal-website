document.getElementById("year").textContent = new Date().getFullYear();

const menu = document.getElementById("site-nav");
const toggle = document.getElementById("navToggle");
toggle.hidden = false;

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", (event) => {
  if (!menu.contains(event.target) && event.target !== toggle) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

const filters = document.querySelector(".filters");
if (filters) {
  const buttons = filters.querySelectorAll("[data-filter]");
  const projects = document.querySelectorAll("[data-topics]");
  const status = document.getElementById("result-count");

  function filterProjects(topic) {
    let count = 0;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === topic));
    }
    for (const project of projects) {
      project.hidden = topic !== "all" && !project.dataset.topics.split(" ").includes(topic);
      if (!project.hidden) count++;
    }
    status.textContent = count === 1 ? "1 project" : count + " projects";
  }

  for (const button of buttons) {
    button.addEventListener("click", () => filterProjects(button.dataset.filter));
  }
  // An incoming publication link should reveal its project even after filtering.
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches("[data-topics][hidden]")) {
      filterProjects("all");
      target.scrollIntoView();
    }
  });
  filters.hidden = false;
}
