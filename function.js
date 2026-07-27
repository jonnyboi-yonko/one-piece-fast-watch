// ========== FULL ONE PIECE DATA STRUCTURE WITH ENHANCEMENTS ==========
const data = {
  "East Blue Saga": {
    color: "#FF6B6B",
    devilFruits: ["Gum-Gum Fruit"],
    bounties: [{ character: "Luffy", amount: "30,000,000" }],
    arcs: [
      {
        name: "Romance Dawn Arc",
        episodes: [1, 2, 3],
        summary: "Introduces Luffy, Shanks, Devil Fruits, and the core themes.",
        details: "The beginning of Luffy’s journey, his childhood ties with Shanks, and his first major act of inspiring Coby to seek freedom.",
        episodesInfo: {
          1: {
            title: "I’m Luffy! The Man Who Will Become Pirate King!",
            full: true,
            core: true,
            turbo: true,
            summary: "Luffy awakens in a barrel, defeats Alvida, and recalls Shanks’ sacrifice.",
            scenes: ["Luffy emerges from the barrel", "Shanks saves Luffy", "Coby’s resolve"],
            importance: "Establishes Luffy's dream and personality."
          },
          2: {
            title: "The Great Swordsman Appears! Pirate Hunter Roronoa Zoro",
            full: true,
            core: true,
            turbo: false,
            summary: "Luffy reaches Shells Town and meets the imprisoned Zoro.",
            scenes: ["Helmeppo threatens Zoro", "Luffy decides to recruit him"],
            importance: "First appearance of Zoro."
          },
          3: {
            title: "Morgan vs. Luffy! Who’s the Mysterious Beautiful Young Girl?",
            full: true,
            core: true,
            turbo: true,
            summary: "Zoro joins Luffy and they escape Marine Captain Morgan.",
            scenes: ["Zoro is freed", "Morgan defeated"],
            importance: "Zoro becomes the first crew member."
          }
        }
      },
      {
        name: "Orange Town Arc",
        episodes: [4, 5],
        summary: "Luffy and Zoro recruit Nami in Orange Town.",
        details: "The crew faces their first real challenge against Buggy the Clown.",
        arcOrder: 2,
        episodesInfo: {
          4: {
            title: "Nami's Village and Unfinished Business",
            full: true,
            core: true,
            turbo: true,
            summary: "Luffy and Zoro encounter Nami for the first time.",
            scenes: ["Nami steals treasure", "Buggy's introduction"],
            importance: "Nami becomes the navigator."
          },
          5: {
            title: "Honored Swordsman and Nami's Resolve",
            full: true,
            core: true,
            turbo: false,
            summary: "Zoro defeats Buggy's crew while Nami deals with her past.",
            scenes: ["Zoro vs Buggy's crew", "Nami freed from Arlong's control"],
            importance: "Establishes crew dynamics."
          }
        }
      }
    ]
  },

  "Alabasta Saga": {
    color: "#4ECDC4",
    devilFruits: ["Flower-Flower Fruit", "Bomb-Bomb Fruit"],
    bounties: [{ character: "Luffy", amount: "100,000,000" }],
    arcs: [
      {
        name: "Alabasta Arc",
        episodes: [131, 143],
        summary: "The crew protects Princess Vivi and defeats Crocodile.",
        details: "A major arc where the crew fights to save a kingdom from civil war orchestrated by Crocodile.",
        arcOrder: 8,
        episodesInfo: {
          131: {
            title: "Arriving at the Desert Kingdom",
            full: true,
            core: true,
            turbo: true,
            summary: "The crew arrives in Alabasta and meets Vivi.",
            scenes: ["Desert exploration", "Vivi's plea for help"],
            importance: "Introduction to Alabasta arc."
          }
        }
      }
    ]
  },

  "Sky Island Saga": {
    color: "#A8E6CF",
    devilFruits: ["Rumble-Rumble Fruit"],
    bounties: [],
    arcs: []
  },

  "Water 7 Saga": {
    color: "#FFD3B6",
    devilFruits: ["Door-Door Fruit"],
    bounties: [],
    arcs: []
  },

  "Thriller Bark Saga": {
    color: "#9E7DBE",
    devilFruits: ["Shadow-Shadow Fruit"],
    bounties: [],
    arcs: []
  },

  "Summit War Saga": {
    color: "#FF8B94",
    devilFruits: ["Quake-Quake Fruit"],
    bounties: [],
    arcs: []
  },

  "Fish-Man Island Saga": {
    color: "#78C4D4",
    devilFruits: [],
    bounties: [],
    arcs: []
  },

  "Dressrosa Saga": {
    color: "#F4978E",
    devilFruits: ["String-String Fruit"],
    bounties: [],
    arcs: []
  },

  "Whole Cake Island Saga": {
    color: "#FDD5B1",
    devilFruits: ["Soul-Soul Fruit"],
    bounties: [],
    arcs: []
  },

  "Wano Country Saga": {
    color: "#D4A5A5",
    devilFruits: ["Fish-Fish Fruit", "Toasted-Toasted Fruit"],
    bounties: [],
    arcs: []
  },

  "Final Saga": {
    color: "#FFAAA5",
    devilFruits: [],
    bounties: [],
    arcs: []
  }
};

// ========== DOM REFERENCES & STATE ==========
const content = document.getElementById("contentArea");
const paginationContainer = document.getElementById("paginationContainer");
let currentView = "sagas";
let currentSaga = null;
let currentPage = 1;
const ITEMS_PER_PAGE = 6;
let filteredData = JSON.parse(JSON.stringify(data));
let searchQuery = "";

// ========== SEARCH & FILTER FUNCTIONALITY ==========
const searchInput = document.getElementById("searchInput");
const filterBtn = document.getElementById("filterBtn");
const filterPanel = document.getElementById("filterPanel");
const applyFiltersBtn = document.getElementById("applyFiltersBtn");

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.toLowerCase();
  currentPage = 1;
  applySearchAndFilters();
  loadSagas();
});

filterBtn.addEventListener("click", () => {
  filterPanel.style.display = filterPanel.style.display === "none" ? "block" : "none";
});

applyFiltersBtn.addEventListener("click", applySearchAndFilters);

function applySearchAndFilters() {
  const activeFilters = Array.from(document.querySelectorAll(".filter-check:checked")).map(c => c.value);
  
  filteredData = JSON.parse(JSON.stringify(data));
  
  Object.keys(filteredData).forEach((saga) => {
    if (searchQuery) {
      const sagaMatches = saga.toLowerCase().includes(searchQuery);
      filteredData[saga].arcs = filteredData[saga].arcs.filter(arc => 
        sagaMatches || arc.name.toLowerCase().includes(searchQuery) || 
        arc.summary.toLowerCase().includes(searchQuery)
      );
      if (!sagaMatches && filteredData[saga].arcs.length === 0) {
        delete filteredData[saga];
      }
    }
    
    if (activeFilters.includes("devil-fruit") && filteredData[saga].devilFruits.length === 0) {
      delete filteredData[saga];
    }
    if (activeFilters.includes("bounty") && filteredData[saga].bounties.length === 0) {
      delete filteredData[saga];
    }
  });
}

// ========== PAGINATION FUNCTIONS ==========
function displayPagination(totalPages) {
  paginationContainer.innerHTML = "";
  
  if (totalPages <= 1) return;
  
  if (currentPage > 1) {
    const prevBtn = document.createElement("button");
    prevBtn.className = "pagination-btn prev-btn";
    prevBtn.textContent = "← Previous";
    prevBtn.onclick = () => { currentPage--; loadSagas(); };
    paginationContainer.appendChild(prevBtn);
  }
  
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.className = `pagination-btn ${i === currentPage ? "active" : ""}`;
    btn.textContent = i;
    btn.onclick = () => { currentPage = i; loadSagas(); };
    paginationContainer.appendChild(btn);
  }
  
  if (currentPage < totalPages) {
    const nextBtn = document.createElement("button");
    nextBtn.className = "pagination-btn next-btn";
    nextBtn.textContent = "Next →";
    nextBtn.onclick = () => { currentPage++; loadSagas(); };
    paginationContainer.appendChild(nextBtn);
  }
}

// ========== PAGE FUNCTIONS ==========
function loadSagas() {
  content.innerHTML = "";
  
  const sagas = Object.keys(filteredData);
  const totalPages = Math.ceil(sagas.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const pageSagas = sagas.slice(startIdx, endIdx);
  
  const grid = document.createElement("div");
  grid.className = "sagas-grid";
  
  pageSagas.forEach((saga) => {
    const sagaCard = document.createElement("div");
    sagaCard.className = "saga-card";
    sagaCard.style.borderColor = filteredData[saga].color;
    sagaCard.innerHTML = `
      <div class="saga-header" style="background: ${filteredData[saga].color}20;">
        <h3>${saga}</h3>
      </div>
      <div class="saga-body">
        <p><strong>Arcs:</strong> ${filteredData[saga].arcs.length}</p>
        <p><strong>Devil Fruits:</strong> ${filteredData[saga].devilFruits.length}</p>
        <p><strong>Bounties:</strong> ${filteredData[saga].bounties.length}</p>
        <button class="view-btn">View Details</button>
      </div>
    `;
    
    sagaCard.onclick = () => loadArcs(saga);
    grid.appendChild(sagaCard);
  });
  
  content.appendChild(grid);
  displayPagination(totalPages);
}

function loadArcs(saga) {
  currentSaga = saga;
  content.innerHTML = "";
  
  const backBtn = document.createElement("button");
  backBtn.className = "back-btn";
  backBtn.textContent = "← Back to Sagas";
  backBtn.onclick = () => { currentPage = 1; loadSagas(); };
  content.appendChild(backBtn);
  
  const sagaTitle = document.createElement("h2");
  sagaTitle.textContent = saga;
  sagaTitle.style.color = filteredData[saga].color;
  sagaTitle.className = "saga-title";
  content.appendChild(sagaTitle);
  
  const infoBar = document.createElement("div");
  infoBar.className = "saga-info-bar";
  infoBar.innerHTML = `
    <div class="info-item">
      <span class="info-label">Devil Fruits:</span>
      <button class="info-btn" onclick="showDevilFruits('${saga}')">📜 ${filteredData[saga].devilFruits.length}</button>
    </div>
    <div class="info-item">
      <span class="info-label">Bounties:</span>
      <button class="info-btn" onclick="showBounties('${saga}')">💰 ${filteredData[saga].bounties.length}</button>
    </div>
    <div class="info-item">
      <span class="info-label">Timeline:</span>
      <button class="info-btn" onclick="showTimeline('${saga}')">⏰ View</button>
    </div>
  `;
  content.appendChild(infoBar);
  
  const arcsGrid = document.createElement("div");
  arcsGrid.className = "arcs-grid";
  
  filteredData[saga].arcs.forEach((arc) => {
    const arcCard = document.createElement("div");
    arcCard.className = "arc-card";
    arcCard.style.borderLeftColor = filteredData[saga].color;
    arcCard.innerHTML = `
      <h3>${arc.name}</h3>
      <p class="arc-summary">${arc.summary}</p>
      <div class="arc-meta">
        <span class="ep-count">📺 ${arc.episodes.length} episodes</span>
      </div>
      <button class="arc-btn">View Episodes</button>
    `;
    
    arcCard.onclick = () => loadArcDetails(saga, arc);
    arcsGrid.appendChild(arcCard);
  });
  
  content.appendChild(arcsGrid);
  paginationContainer.innerHTML = "";
}

function loadArcDetails(saga, arc) {
  content.innerHTML = "";
  
  const backBtn = document.createElement("button");
  backBtn.className = "back-btn";
  backBtn.textContent = "← Back to Arcs";
  backBtn.onclick = () => loadArcs(saga);
  content.appendChild(backBtn);
  
  const arcTitle = document.createElement("h2");
  arcTitle.textContent = arc.name;
  arcTitle.className = "arc-title";
  content.appendChild(arcTitle);
  
  const details = document.createElement("p");
  details.className = "arc-details";
  details.textContent = arc.details;
  content.appendChild(details);
  
  const epTitle = document.createElement("h3");
  epTitle.textContent = "Episodes";
  epTitle.className = "episodes-header";
  content.appendChild(epTitle);
  
  const episodesContainer = document.createElement("div");
  episodesContainer.className = "episodes-container";
  
  arc.episodes.forEach((ep, idx) => {
    const epData = arc.episodesInfo[ep];
    const mode = document.getElementById("watchMode").value;
    
    if (!epData[mode]) return;
    
    const card = document.createElement("div");
    card.className = "episode-card";
    card.style.animationDelay = `${idx * 0.1}s`;
    card.innerHTML = `
      <div class="episode-header">
        <h4>Episode ${ep}</h4>
        <span class="episode-badge">${mode.toUpperCase()}</span>
      </div>
      <h5>${epData.title}</h5>
      <p class="ep-summary">${epData.summary}</p>
      <div class="scenes-section">
        <strong>Key Scenes:</strong>
        <ul>${epData.scenes.map((s) => `<li>${s}</li>`).join("")}</ul>
      </div>
      <div class="importance">⭐ ${epData.importance}</div>
    `;
    
    episodesContainer.appendChild(card);
  });
  
  content.appendChild(episodesContainer);
  paginationContainer.innerHTML = "";
}

// ========== MODAL FUNCTIONS ==========
function showDevilFruits(saga) {
  const modal = document.getElementById("devilFruitModal");
  const container = document.getElementById("devilFruitCards");
  container.innerHTML = "";
  
  filteredData[saga].devilFruits.forEach((fruit) => {
    const card = document.createElement("div");
    card.className = "fruit-card";
    card.innerHTML = `
      <div class="fruit-icon">🌺</div>
      <h4>${fruit}</h4>
      <p>Rare and powerful ability</p>
    `;
    container.appendChild(card);
  });
  
  modal.style.display = "block";
}

function showBounties(saga) {
  const modal = document.getElementById("bountyModal");
  const container = document.getElementById("bountyCards");
  container.innerHTML = "";
  
  filteredData[saga].bounties.forEach((bounty) => {
    const card = document.createElement("div");
    card.className = "bounty-card";
    card.innerHTML = `
      <div class="bounty-header">
        <h4>${bounty.character}</h4>
        <div class="bounty-seal">WANTED</div>
      </div>
      <div class="bounty-amount">💰 ${bounty.amount} Berries</div>
    `;
    container.appendChild(card);
  });
  
  modal.style.display = "block";
}

function showTimeline(saga) {
  const modal = document.getElementById("timelineModal");
  const container = document.getElementById("timelineCards");
  container.innerHTML = "";
  
  filteredData[saga].arcs.forEach((arc, idx) => {
    const card = document.createElement("div");
    card.className = "timeline-card";
    card.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <h4>${arc.name}</h4>
        <p>${arc.summary}</p>
        <small>Episodes: ${arc.episodes.join(", ")}</small>
      </div>
    `;
    container.appendChild(card);
  });
  
  modal.style.display = "block";
}

// ========== MODAL CLOSE HANDLERS ==========
document.querySelectorAll(".close-btn").forEach((btn) => {
  btn.onclick = function() {
    this.closest(".modal").style.display = "none";
  };
});

window.onclick = function(event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
};

// ========== WATCH MODE CHANGE ==========
document.getElementById("watchMode").addEventListener("change", () => {
  if (currentSaga) {
    const arc = filteredData[currentSaga].arcs[0];
    if (arc) loadArcDetails(currentSaga, arc);
  } else {
    loadSagas();
  }
});

// ========== INITIAL LOAD ==========
loadSagas();
