const card = document.getElementById("character-card");
const nameEl = document.getElementById("character-name");
const statsTab = document.getElementById("stats-tab");
const inventoryTab = document.getElementById("inventory-tab");
const statsPanel = document.getElementById("stats-panel");
const inventoryPanel = document.getElementById("inventory-panel");
const xpCount = document.getElementById("xp-count");
const modal = document.getElementById("quest-modal");
const questText = document.getElementById("quest-text");

let xp = 0;
const characters = {
  warrior: { name: "Громила", stats: [15, 8, 3], items: ["Меч", "Щит", "Зелье"], quest: "🔔 Новый квест: Победи дракона!" },
  mage: { name: "Магистр", stats: [5, 9, 18], items: ["Посох", "Книга заклинаний", "Зелье маны"], quest: "🔔 Новый квест: Найди древний артефакт!" },
  rogue: { name: "Тень", stats: [8, 18, 10], items: ["Кинжал", "Плащ", "Отмычка"], quest: "🔔 Новый квест: Найди сокровище!" }
};

function showTab(showStats) {
  statsPanel.classList.toggle("hidden", !showStats);
  inventoryPanel.classList.toggle("hidden", showStats);
  statsTab.classList.toggle("active", showStats);
  inventoryTab.classList.toggle("active", !showStats);
}

statsTab.addEventListener("click", () => showTab(true));
inventoryTab.addEventListener("click", () => showTab(false));

document.getElementById("theme-select").addEventListener("change", (event) => {
  const character = characters[event.target.value];
  card.classList.remove("warrior", "mage", "rogue");
  card.classList.add(event.target.value);
  nameEl.textContent = character.name;

  document.getElementById("strength-value").textContent = character.stats[0];
  document.getElementById("agility-value").textContent = character.stats[1];
  document.getElementById("intelligence-value").textContent = character.stats[2];

  const list = document.getElementById("inventory-list");
  list.innerHTML = "";
  character.items.forEach((itemName) => {
    const item = document.createElement("li");
    item.textContent = itemName;
    list.appendChild(item);
  });
  questText.textContent = character.quest;
  showTab(true);
});

document.getElementById("complete-quest").addEventListener("click", () => {
  xp += 10;
  xpCount.textContent = xp;
});

document.getElementById("show-quest").addEventListener("click", () => {
  modal.classList.remove("hidden");
});

document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.classList.add("hidden");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") modal.classList.add("hidden");
});
