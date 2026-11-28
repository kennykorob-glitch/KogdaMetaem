
const tabs = document.querySelectorAll("[data-tab]");
const sections = document.querySelectorAll(".page-section");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

function openSection(id) {
  const target = document.getElementById(id);
  if (!target || !target.classList.contains("page-section")) return;

  sections.forEach(section => {
    section.classList.toggle("hidden", section.id !== id);
  });

  tabs.forEach(tab => {
    const active = tab.dataset.tab === id;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

tabs.forEach(tab => {
  tab.setAttribute("role", "tab");
  tab.addEventListener("click", () => openSection(tab.dataset.tab));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => openSection(button.dataset.go));
});

document.querySelectorAll("[data-demo]").forEach(button => {
  button.addEventListener("click", () => showToast(button.dataset.demo));
});

document.querySelectorAll('a[href="#home"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    sections.forEach(section => section.classList.toggle("hidden", section.id !== "tournaments"));
    tabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.tab === "tournaments");
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

console.log("КогдаМетаем: демонстрационный интерфейс загружен.");
