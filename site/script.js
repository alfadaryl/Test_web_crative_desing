const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
function showSection(id) {
  views.forEach((view) => {
    const active = view.id === id;
    view.classList.toggle("active", active);
    view.setAttribute("aria-hidden", String(!active));
  });
  navItems.forEach((item) => {
    const active = item.dataset.target === id;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
}
navItems.forEach((item) => item.addEventListener("click", () => showSection(item.dataset.target)));
showSection("home");