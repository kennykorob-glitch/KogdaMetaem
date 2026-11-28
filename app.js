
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


const modal = document.querySelector("#tournament-modal");
const closeModal = document.querySelector("#close-modal");
const applyButton = document.querySelector("#apply-button");

const tournamentDetails = {
  "Весенний рубеж": {
    date: "12 ДЕКАБРЯ 2026 · ДЕМО",
    location: "Москва · место проведения уточняется",
    description: "Демонстрационный турнир. Дата, площадка, регламент и условия участия требуют подтверждения организатором."
  },
  "Кубок точности": {
    date: "23 ЯНВАРЯ 2027 · ДЕМО",
    location: "Санкт-Петербург · место проведения уточняется",
    description: "Демонстрационный турнир. Формат соревнований, взнос и сроки регистрации пока не определены."
  }
};

function openTournament(title) {
  const details = tournamentDetails[title];

  if (!details) {
    showToast("Подробности этого турнира пока не добавлены.");
    return;
  }

  document.querySelector("#modal-title").textContent = title;
  document.querySelector("#modal-date").textContent = details.date;
  document.querySelector("#modal-location").textContent = details.location;
  document.querySelector("#modal-description").textContent = details.description;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  closeModal.focus();
}

function hideTournament() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

document.querySelectorAll(".tournament-card .text-button").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".tournament-card");
    const title = card.querySelector("h3").textContent.trim();
    openTournament(title);
  });
});

closeModal.addEventListener("click", hideTournament);

modal.addEventListener("click", event => {
  if (event.target === modal) hideTournament();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    hideTournament();
  }
});


const applicationForm = document.querySelector("#application-form");

applyButton.addEventListener("click", () => {
  applicationForm.reset();
  applicationForm.classList.remove("hidden");
  applicationForm.scrollIntoView({ behavior: "smooth", block: "start" });
  document.querySelector("#athlete-name").focus();
});

applicationForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!applicationForm.reportValidity()) return;

  const athleteName = document.querySelector("#athlete-name").value.trim();
  const athleteClub = document.querySelector("#athlete-club").value.trim();
  const discipline = document.querySelector("#athlete-discipline").value;

  if (!athleteName || !athleteClub || !discipline) {
    showToast("Заполни все поля формы.");
    return;
  }

  showToast("Демонстрационная проверка пройдена. Заявка НЕ отправлена и НЕ сохранена.");
  applicationForm.reset();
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
