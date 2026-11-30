const destinations = [
  { name: "Zion Canyon", region: "South", difficulty: "Moderate", location: "Springdale", description: "Canyon walls, river paths, and famous scenic overlooks.", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=78" },
  { name: "Arches", region: "South", difficulty: "Easy", location: "Moab", description: "Short walks among stone arches and balanced rock formations.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=78" },
  { name: "Snow Canyon", region: "South", difficulty: "Easy", location: "St. George", description: "Red dunes, lava rocks, and easy desert trails.", image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=78" },
  { name: "Timpanogos", region: "Central", difficulty: "Challenging", location: "Alpine", description: "A high alpine climb with waterfalls and mountain views.", image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=78" },
  { name: "Silver Lake", region: "North", difficulty: "Easy", location: "Big Cottonwood Canyon", description: "A gentle lakeside walk in a cool mountain setting.", image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=78" },
  { name: "Mount Olympus", region: "North", difficulty: "Challenging", location: "Salt Lake Valley", description: "A steep summit route for experienced hikers.", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=78" }
];

function setCurrentYear() {
  const yearElement = document.querySelector("#current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

function setupMenu() {
  const menuButton = document.querySelector(".menu-button");
  const navigation = document.querySelector("#main-nav");
  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", `${isOpen}`);
  });
}

function getSavedPlaces() {
  try {
    return JSON.parse(localStorage.getItem("savedUtahPlaces")) || [];
  } catch (error) {
    return [];
  }
}

function savePlace(placeName) {
  const savedPlaces = getSavedPlaces();
  const alreadySaved = savedPlaces.includes(placeName);
  const updatedPlaces = alreadySaved
    ? savedPlaces.filter((place) => place !== placeName)
    : [...savedPlaces, placeName];

  localStorage.setItem("savedUtahPlaces", JSON.stringify(updatedPlaces));
  return { updatedPlaces, alreadySaved };
}

function setupSaveButtons() {
  const savedPlaces = getSavedPlaces();
  const saveButtons = document.querySelectorAll(".save-button");
  const status = document.querySelector("#save-status");

  saveButtons.forEach((button) => {
    const placeName = button.dataset.place;
    if (savedPlaces.includes(placeName)) {
      button.textContent = "Saved";
      button.classList.add("saved");
    }

    button.addEventListener("click", () => {
      const result = savePlace(placeName);
      const isSaved = !result.alreadySaved;
      button.textContent = isSaved ? "Saved" : "Save destination";
      button.classList.toggle("saved", isSaved);
      if (status) {
        status.textContent = isSaved
          ? `${placeName} was added to your saved places.`
          : `${placeName} was removed from your saved places.`;
      }
    });
  });
}

function renderDestinations(region = "all", difficulty = "all") {
  const container = document.querySelector("#destination-results");
  if (!container) return;

  const filteredDestinations = destinations.filter((destination) => {
    const regionMatches = region === "all" || destination.region === region;
    const difficultyMatches = difficulty === "all" || destination.difficulty === difficulty;
    return regionMatches && difficultyMatches;
  });

  container.innerHTML = filteredDestinations.map((destination) => `
    <article class="destination-card">
      <img src="${destination.image}" alt="${destination.name} hiking destination" loading="lazy" width="900" height="600">
      <div class="card-content">
        <p class="card-meta">${destination.location} · ${destination.difficulty}</p>
        <h3>${destination.name}</h3>
        <p>${destination.description}</p>
        <button class="save-button" type="button" data-place="${destination.name}">Save destination</button>
      </div>
    </article>
  `).join("");

  const resultCount = document.querySelector("#result-count");
  if (resultCount) {
    resultCount.textContent = `${filteredDestinations.length} destination${filteredDestinations.length === 1 ? "" : "s"} found`;
  }
  setupSaveButtons();
}

function setupDestinationFilters() {
  const regionFilter = document.querySelector("#region-filter");
  const difficultyFilter = document.querySelector("#difficulty-filter");
  if (!regionFilter || !difficultyFilter) return;

  const updateResults = () => renderDestinations(regionFilter.value, difficultyFilter.value);
  regionFilter.addEventListener("change", updateResults);
  difficultyFilter.addEventListener("change", updateResults);
  renderDestinations();
}

function createChecklist(difficulty, season) {
  const essentials = ["Water for the full outing", "Trail map or downloaded route", "Sun protection", "First-aid supplies", "Whistle and emergency layer"];
  if (difficulty === "Moderate" || difficulty === "Challenging") {
    essentials.push("Extra food and electrolyte drink");
  }
  if (difficulty === "Challenging") {
    essentials.push("Trekking poles and headlamp");
  }
  if (season === "Summer") {
    essentials.push("Extra water and a wide-brim hat");
  } else if (season === "Winter") {
    essentials.push("Warm gloves, insulated layer, and traction", "Check snow and avalanche conditions");
  } else {
    essentials.push("Light rain shell and extra socks");
  }
  return essentials;
}

function setupTripForm() {
  const form = document.querySelector("#trip-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const trip = {
      destination: formData.get("destination").trim(),
      date: formData.get("trip-date"),
      difficulty: formData.get("difficulty"),
      season: formData.get("season"),
      people: formData.get("people")
    };

    const checklist = createChecklist(trip.difficulty, trip.season);
    localStorage.setItem("utahOutdoorTrip", JSON.stringify(trip));

    const heading = document.querySelector("#checklist-heading");
    const summary = document.querySelector("#checklist-summary");
    const list = document.querySelector("#checklist");
    const dateLabel = new Date(`${trip.date}T12:00:00`).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    if (heading) heading.textContent = trip.destination;
    if (summary) {
      summary.textContent = `${trip.people} ${trip.people === "1" ? "person" : "people"} · ${trip.difficulty} · ${trip.season} · ${dateLabel}`;
    }
    if (list) {
      list.innerHTML = checklist.map((item) => `<li>${item}</li>`).join("");
    }
  });

  const savedTrip = localStorage.getItem("utahOutdoorTrip");
  if (!savedTrip) return;

  try {
    const trip = JSON.parse(savedTrip);
    form.elements.destination.value = trip.destination || "";
    form.elements["trip-date"].value = trip.date || "";
    form.elements.people.value = trip.people || "1";
    if (trip.difficulty) form.elements.difficulty.value = trip.difficulty;
    if (trip.season) form.elements.season.value = trip.season;
  } catch (error) {
    localStorage.removeItem("utahOutdoorTrip");
  }
}

setCurrentYear();
setupMenu();
setupSaveButtons();
setupDestinationFilters();
setupTripForm();
