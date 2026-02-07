const mods = [
  { name: "Falling Minerals and Trees", creator: "user_gvwzigxvqsokjh6k", type: "Mod" },
  { name: "Common Sense", creator: "JF Addons", type: "Mod" },
  { name: "Copper Recipes", creator: "JF Addons", type: "Mod" },
  { name: "Multiplayer Waypoint System", creator: "Unknown", type: "Mod" },
  { name: "Task System", creator: "Unknown", type: "Mod" },
  { name: "Common Horses", creator: "JF Addons", type: "Mod" },
  { name: "Gorlock The Destroyer", creator: "Hachiki", type: "Mod" },
  { name: "Gravestone & Death Coordinates", creator: "Euforia", type: "Mod" },
  { name: "Real TpCard", creator: "Papa_Alsa", type: "Mod" },
  { name: "Luck Ranks", creator: "tyym0n", type: "Mod" },
  { name: "AFK Status", creator: "NasaRemix", type: "Mod" },
  { name: "Bosses+ 1.4", creator: "@shapescapes", type: "Mod" },
  { name: "Dungeon & Bosses", creator: "@ninjablock", type: "Mod" },
  { name: "Better Structures", creator: "@bloclab-studios", type: "Mod" },
  { name: "Colossal Bosses", creator: "@pixell-studio", type: "Mod" },
  { name: "Mine Buddy", creator: "@blockception", type: "Mod" },
  { name: "100+ Structures 2.0", creator: "@the-craft-stars", type: "Mod" },
  { name: "Parkour++", creator: "@bloclab-studios", type: "Mod" },
  { name: "Crops & Farms", creator: "@some game studios", type: "Mod" },
  { name: "Eternal End", creator: "@panascais", type: "Mod" },
  { name: "Carry More", creator: "@cubical", type: "Mod" },
  { name: "Monsters", creator: "@levelatics", type: "Mod" },
  { name: "Difficulty Brutal Add-On 1.1", creator: "@octovon", type: "Mod" },
  { name: "Creaking Weapons", creator: "@plank", type: "Mod" },
];

const packs = [
  { name: "Deesse UI Pack", creator: "ItzRiyo157", type: "UI Pack" },
  { name: "Actions & Stuff 1.9", creator: "@oreville studios", type: "Texture Pack" },
];

const moodLabels = {
  1: "Chill & Cozy",
  2: "Bright & Breezy",
  3: "Adventure Ready",
  4: "Epic & Cozy",
  5: "Legendary Party",
};

const grid = document.getElementById("modGrid");
const searchInput = document.getElementById("search");
const moodInput = document.getElementById("mood");
const moodLabel = document.getElementById("moodLabel");
const modsCount = document.getElementById("modsCount");
const uiCount = document.getElementById("uiCount");
const favoritesList = document.querySelector("#favorites ul");
const favoritesTitle = document.querySelector("#favorites h3");

let currentFilter = "all";
const favorites = new Set();

const allItems = [
  ...mods.map((item) => ({ ...item, category: "mods" })),
  ...packs.map((item) => ({ ...item, category: "ui" })),
];

const updateStats = () => {
  modsCount.textContent = mods.length.toString();
  uiCount.textContent = packs.length.toString();
};

const updateFavorites = () => {
  favoritesList.innerHTML = "";
  favoritesTitle.textContent = `Favorites (${favorites.size})`;
  if (favorites.size === 0) {
    const li = document.createElement("li");
    li.textContent = "Tap cards to pin your favorites!";
    favoritesList.appendChild(li);
    return;
  }

  favorites.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    favoritesList.appendChild(li);
  });
};

const render = () => {
  const searchTerm = searchInput.value.toLowerCase().trim();
  grid.innerHTML = "";

  const filtered = allItems.filter((item) => {
    const matchesFilter = currentFilter === "all" || item.category === currentFilter;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.creator.toLowerCase().includes(searchTerm) ||
      item.type.toLowerCase().includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    if (favorites.has(item.name)) {
      card.classList.add("is-favorite");
    }
    card.innerHTML = `
      <div class="card__header">
        <span class="card__type">${item.type}</span>
        <span class="card__creator">by ${item.creator}</span>
      </div>
      <h3 class="card__name">${item.name}</h3>
      <p>${item.category === "mods" ? "Adventure Mod" : "Realm Pack"}</p>
      <span class="card__pill">Click to ${favorites.has(item.name) ? "unpin" : "favorite"}</span>
    `;
    card.addEventListener("click", () => {
      if (favorites.has(item.name)) {
        favorites.delete(item.name);
      } else {
        favorites.add(item.name);
      }
      render();
      updateFavorites();
    });
    grid.appendChild(card);
  });
};

document.querySelectorAll(".pixel-button").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

searchInput.addEventListener("input", render);

moodInput.addEventListener("input", (event) => {
  const value = event.target.value;
  moodLabel.textContent = moodLabels[value];
});

updateStats();
updateFavorites();
render();
