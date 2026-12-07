
let plant = [];
let edit_id = 0;
let plant_edit;

const carts = document.getElementById("carts");
const total_affiche = document.getElementById("total_affiche");

const dialog = document.getElementById("addPlantDialog");
const addPlantDialog = document.getElementById("addPlantDialog");
const openDialogBtn = document.getElementById("openDialogBtn");
const openDialogBtnMain = document.getElementById("openDialogBtnMain");
const floatingAddPlantBtn = document.getElementById("floatingAddPlantBtn");
const addPlantForm = document.getElementById("dialog_form");

// nav link
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("#dashboard, #carts, #weather");

// dialog input
const dialog_name = document.getElementById("dialog_name");
const dialog_categorie = document.getElementById("dialog_categorie");
const dialog_exposition = document.getElementById("dialog_exposition");
const dialog_quantite = document.getElementById("dialog_quantite");
const dialog_prix = document.getElementById("dialog_prix");
const dialog_image = document.getElementById("dialog_image");
// errer
const error_nom = document.getElementById("error_nom");
const error_categorie = document.getElementById("error_categorie");
const error_exposition = document.getElementById("error_exposition");
const error_quantite = document.getElementById("error_quantite");
const error_prix = document.getElementById("error_prix");
const error_URL = document.getElementById("error_URL");

// kpis
const References = document.getElementById("References");
const Quantite_totale = document.getElementById("Quantite_totale");
const Valeur_du_stock = document.getElementById("Valeur_du_stock");
const Stock_critique = document.getElementById("Stock_critique");

// dialog submit button
const submitbtn = document.getElementById("submitbtn");

// meteo
const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("weatherCity");
const weatherButton = document.getElementById("weatherButton");
const statusMessage = document.getElementById("weatherStatus");
// output meteo
const temperature = document.getElementById("temperature");
const rain = document.getElementById("rain");
const wind = document.getElementById("wind");
const adviceCity = document.getElementById("adviceCity");
const advice = document.getElementById("advice");
const cityList = document.getElementById("city-options");

// Rechercher filtrer trier
const Recharge = document.getElementById("Recharge");
const Categorie = document.getElementById("Categorie");
const trier = document.getElementById("trier");
const reset = document.getElementById("resetFilters");

// message
const resultat = document.getElementById("resultat");
const plante = document.getElementById("plante");
const Chargement = document.getElementById("Chargement");


// fetch and load plants data
async function fetchPlants() {
  try {
    Chargement.hidden = false;
    const response = await fetch("script/plants.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const plants = data.plants;

    console.log("Plants data loaded successfully:", plants);

    Chargement.hidden = true;
    return plants;
  } catch (error) {
    console.error("Could not fetch plants:", error);
  }
}
// display plants
function displayPlants(plantsArray) {
  if (!carts) return;
  carts.textContent = "";

  if (plantsArray.length == 0) {
    total_affiche.textContent = "0 plante affichée";
    plante.hidden = false;

    return;
  } else plante.hidden = true;
  total_affiche.textContent = plantsArray.length + " plantes affichées";

  plantsArray.forEach((plant) => {
    // Article (Main Card) - Created fresh inside the loop for each plant
    const article = document.createElement("article");
    const imgContainer = document.createElement("div");
    const img = document.createElement("img");
    const infoDiv = document.createElement("div");
    const headerDiv = document.createElement("div");
    const nameH2 = document.createElement("h2");
    const categorySpan = document.createElement("span");
    const hr1 = document.createElement("hr");
    const detailsGrid = document.createElement("div");
    const exposureDiv = document.createElement("div");
    const expTitle = document.createElement("p");
    const expContent = document.createElement("div");
    const sunIcon = document.createElement("i");
    const expText = document.createElement("span");
    const stockDiv = document.createElement("div");
    const stockTitle = document.createElement("p");
    const stockValue = document.createElement("p");
    const hr2 = document.createElement("hr");
    const footerDiv = document.createElement("div");
    const priceContainer = document.createElement("div");
    const priceP = document.createElement("p");
    const unitP = document.createElement("p");
    const actionsDiv = document.createElement("div");
    const editBtn = document.createElement("button");
    const editIcon = document.createElement("i");
    const deleteBtn = document.createElement("button");
    const trashIcon = document.createElement("i");

    article.className = `group w-full z-0 max-w-sm overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 ${plant.quantity < 5 ? "hover:border-red-400" : "hover:border-emerald-400"} hover:border-emerald-400 hover:shadow-xl`;

    // Image
    imgContainer.className = "overflow-hidden";

    img.src = plant.image;
    img.alt = `${plant.name} en pot`;
    img.className = "h-48 w-full object-cover";

    imgContainer.appendChild(img);
    article.appendChild(imgContainer);

    // Information Section
    infoDiv.className = "p-4";

    // Name, Scientific Name, Category
    headerDiv.className = "flex items-start justify-between gap-3";

    nameH2.className = "font-semibold text-stone-900";
    nameH2.textContent = plant.name;

    categorySpan.className =
      "rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800";
    categorySpan.textContent = plant.category;

    headerDiv.append(nameH2, categorySpan);
    infoDiv.appendChild(headerDiv);

    //  Separator
    hr1.className = "my-4 border-stone-100";
    infoDiv.appendChild(hr1);

    // Exposure and Stock
    detailsGrid.className = "grid grid-cols-2 gap-4";

    // Exposure
    expTitle.className =
      "text-[10px] font-medium uppercase tracking-wide text-stone-400";
    expTitle.textContent = "Exposition";
    expContent.className =
      "mt-1 flex items-center gap-2 text-sm text-stone-700";
    sunIcon.setAttribute("data-lucide", "sun");
    sunIcon.className = "h-4 w-4 text-emerald-800";
    expText.textContent = plant.exposition;
    expContent.append(sunIcon, expText);
    exposureDiv.append(expTitle, expContent);

    // Stock
    stockTitle.className =
      "text-[10px] font-medium uppercase tracking-wide text-stone-400";
    stockTitle.textContent = "En stock";
    stockValue.className = `mt-1 text-sm font-medium ${plant.quantity < 5 ? "text-red-600 bg-red-200 px-2 py-1 w-fit rounded-xl " : "text-stone-700"}`;
    stockValue.textContent = `${plant.quantity} unités`;
    stockDiv.append(stockTitle, stockValue);

    detailsGrid.append(exposureDiv, stockDiv);
    infoDiv.appendChild(detailsGrid);

    // Separator
    hr2.className = "my-4 border-stone-100";
    infoDiv.appendChild(hr2);

    // Price and Buttons
    footerDiv.className = "flex items-center justify-between gap-3";

    priceP.className = "font-semibold text-stone-900";
    priceP.textContent = `${plant.price} DH`;
    unitP.className = "text-xs text-stone-400";
    unitP.textContent = "/ unité";
    priceContainer.append(priceP, unitP);

    actionsDiv.className = "flex items-center gap-2";

    // Modifier Button
    editBtn.type = "button";
    editBtn.setAttribute("aria-label", `Modifier ${plant.name}`);
    editBtn.className =
      "flex items-center gap-1.5 cursor-pointer rounded-lg px-2 py-2 text-xs font-medium text-emerald-800 transition-colors hover:bg-emerald-50";
    editIcon.setAttribute("data-lucide", "pencil");
    editIcon.className = "h-4 w-4";
    editBtn.append(editIcon, document.createTextNode("Modifier"));
    editBtn.addEventListener("click", (e) => {
      e.preventDefault();
      edit_plant(plant.id);
    });

    // Supprimer Button
    deleteBtn.type = "button";
    deleteBtn.setAttribute("aria-label", `Supprimer ${plant.name}`);
    deleteBtn.className =
      "flex items-center gap-1.5 cursor-pointer rounded-lg px-2 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-50";
    trashIcon.setAttribute("data-lucide", "trash-2");
    trashIcon.className = "h-4 w-4";
    deleteBtn.append(trashIcon, document.createTextNode("Supprimer"));
    deleteBtn.addEventListener("click", (e) => {
      e.preventDefault();
      delete_plant(plant.id);
    });

    actionsDiv.append(editBtn, deleteBtn);
    footerDiv.append(priceContainer, actionsDiv);
    infoDiv.appendChild(footerDiv);

    // attachment
    article.appendChild(infoDiv);
    carts.appendChild(article);
  });
  lucide.createIcons();
}
// edit plants
function edit_plant(id) {
  edit_id = id;
  plant_edit = plant.find((plant) => plant.id == id);

  dialog_name.value = plant_edit.name;
  dialog_categorie.value = plant_edit.category;
  dialog_exposition.value = plant_edit.exposition;
  dialog_quantite.value = plant_edit.quantity;
  dialog_prix.value = plant_edit.price;
  dialog_image.value = plant_edit.image;
  submitbtn.textContent = "Modifier";
  addPlantDialog.showModal();
}
// delet plants
function delete_plant(id) {
  if (!confirm("Êtes-vous sûr ?")) return;
  plant = plant.filter((plant) => plant.id !== id);
    localStorage.setItem("plants",JSON.stringify(plant))
  displayPlants(plant);
  kpis();
}
// regex
function regex() {
  let valid = true;
  error_nom.hidden = true;
  error_categorie.hidden = true;
  error_exposition.hidden = true;
  error_quantite.hidden = true;
  error_prix.hidden = true;
  error_URL.hidden = true;

  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
  const numberRegex = /^\d+$/;
  const priceRegex = /^\d+(\.\d{1,2})?/;
  // const urlRegex = /^(https?:\/\/.*\.(?:png|jpg|jpeg|webp|svg))$/i;
  const urlRegex =
    /^https?:\/\/(?:[\w-]+\.)+[\w-]{2,}(?::\d{1,5})?(?:[/?#][^\s]*)?$/i;

  if (!nameRegex.test(dialog_name.value.trim())) {
    error_nom.hidden = false;
    valid = false;
  }

  if (!dialog_categorie.value) {
    error_categorie.hidden = false;
    valid = false;
  }
  if (!dialog_exposition.value) {
    error_exposition.hidden = false;
    valid = false;
  }

  if (!numberRegex.test(dialog_quantite.value)) {
    error_quantite.hidden = false;
    valid = false;
  }

  if (!priceRegex.test(dialog_prix.value)) {
    error_prix.hidden = false;
    valid = false;
  }

  if (
    dialog_image.value.trim() !== "" &&
    !urlRegex.test(dialog_image.value.trim())
  ) {
    error_URL.hidden = false;
    valid = false;
  }
  return valid;
}
// kpis
function kpis() {
  References.textContent = plant.filter((plant) => plant.quantity > 0).length;
  Quantite_totale.textContent = plant.reduce((total, plant) => {
    return total + Number(plant.quantity);
  }, 0).toLocaleString("fr-FR");
  Valeur_du_stock.textContent =
    plant.reduce((total, plant) => {
      return total + Number(plant.quantity) * Number(plant.price);
    }, 0).toLocaleString("fr-FR") + " DH";
  Stock_critique.textContent = plant.filter(
    (plant) => plant.quantity <= 5,
  ).length;
}
// weater
async function getweater(city) {
  city = city.trim();

  if (!city) {
    statusMessage.textContent = "Saisissez le nom d’une ville.";
    return;
  }
  statusMessage.textContent = "Chargement de la météo…";
  try {
    const geocodingResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json&countryCode=MA`,
    );
    const geocodingData = await geocodingResponse.json();
    const place = geocodingData.results?.[0];
    if (!place)
    {
      statusMessage.textContent = "ville introuvable"
      return
    }

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`,
    );
    const weatherData = await weatherResponse.json();
    const current = weatherData.current;

    adviceCity.textContent = place.name;
    temperature.textContent = Math.round(current.temperature_2m);
    wind.textContent = current.wind_speed_10m + " km/h";
    rain.textContent = `${current.precipitation} mm`;

    if (current.precipitation > 0) {
      advice.textContent = "Risque de pluie : réduisez l’arrosage extérieur.";
    } else if (current.temperature_2m >= 30) {
      advice.textContent =
        "Forte chaleur : surveillez l’hydratation des plantes.";
    } else {
      advice.textContent =
        "Conditions douces : maintenez un arrosage régulier.";
    }
    statusMessage.textContent = "Météo actualisée.";
  } catch (error) {
    statusMessage.textContent = error.message;
    console.error("Erreur réseau :", error);
  }
}
// cities
async function cities(city) {
  let search = city.trim();
  cityList.textContent = "";
  console.log(search);
  if (search.length == 0)
    statusMessage.textContent = "Saisissez le nom d’une ville.";

  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(search)}&count=10&language=fr&format=json&countryCode=MA`,
    );
    if (!response.ok) {
      throw new Error("La recherche des villes a échoué.");
    }
    const data = await response.json();

    const results = data.results;

    console.log("Résultats :", results);

    results.forEach((place) => {
      const option = document.createElement("option");
      option.value = place.name;
      cityList.appendChild(option);
    });

    console.log("test", data);
  } catch {}
}
// open_dialog
function open_dialog() {
    error_nom.hidden = true;
    error_categorie.hidden = true;
    error_exposition.hidden = true;
    error_quantite.hidden = true;
    error_prix.hidden = true;
    error_URL.hidden = true;
    addPlantDialog.showModal();
    document.body.classList.add("overflow-hidden");
}
// Rechercher filtrer trier
function Rechercher_filtrer_trier() {
  // Recharge
  const search = Recharge.value.toLowerCase().trim();
  let filter_resulte = plant.filter((plant) => {
    return (
      plant.name.toLowerCase().includes(search) ||
      plant.scientificName.toLowerCase().includes(search)
    );
  });

  // filter
  filter_resulte = filter_resulte.filter((plant) =>
    plant.category.includes(Categorie.value),
  );

  // trier
  filter_resulte.sort((a, b) => {
    switch (trier.value) {
      case "price-desc":
        return a.price - b.price;
      case "price-asc":
        return b.price - a.price;
      case "quantity-desc":
        return a.quantity - b.quantity;
      case "quantity-asc":
        return b.quantity - a.quantity;
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      default:
        break;
    }
  });

  displayPlants(filter_resulte);
  if (filter_resulte.length == 0) {
    resultat.hidden = false;
    plante.hidden = true;
  } else resultat.hidden = true;
}

async function init() {
// localStorage
  if (!localStorage.getItem("plants")){
    plant = await fetchPlants();
    localStorage.setItem("plants",JSON.stringify(plant))
  }else{
    plant = JSON.parse(localStorage.getItem("plants"))
  }
  console.log("plant" ,plant);
  
  getweater(cityInput.value);

  cityInput.addEventListener("input", () => {
    cities(cityInput.value);
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    getweater(cityInput.value);
  });

  function setActive(id) {
    navLinks.forEach((link) => {
      link.classList.remove("bg-white/20");

      if (link.getAttribute("href") === `#${id}`) {
        link.classList.add("bg-white/20");
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      setActive(id);
    });
  });

  window.addEventListener("scroll", () => {
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 200) {
        setActive(section.id);
      }
    });
  });

  

  // Open the dialog
  floatingAddPlantBtn.addEventListener("click", () => {
    open_dialog();
  });
  openDialogBtn.addEventListener("click", () => {
    open_dialog();
  });
  openDialogBtnMain.addEventListener("click", () => {
    open_dialog();
  });

  addPlantDialog.addEventListener("close", () => {
    document.body.classList.remove("overflow-hidden");
    addPlantForm.reset();
    submitbtn.textContent = "Ajouter";
    edit_id = 0;
  });
  // form submission
  addPlantForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!regex()) {
      return;
    }
    if (edit_id != 0) {
      plant_edit.name = dialog_name.value;
      plant_edit.category = dialog_categorie.value;
      plant_edit.exposition = dialog_exposition.value;
      plant_edit.quantity = Number(dialog_quantite.value);
      plant_edit.price = Number(dialog_prix.value);
      plant_edit.image =
        dialog_image.value ||
        "assets/image/no-image-silhouette-icon-vector.webp";
      edit_id = 0;
    } else {
      const newPlant = {
        id: "plt-" + Date.now(),
        name: dialog_name.value,
        scientificName: "N/A",
        category: dialog_categorie.value,
        exposition: dialog_exposition.value,
        watering: "Modéré",
        quantity: Number(dialog_quantite.value),
        price: Number(dialog_prix.value),
        image:
          dialog_image.value ||
          "assets/image/no-image-silhouette-icon-vector.webp",
      };
      plant.unshift(newPlant);
    }
    localStorage.setItem("plants",JSON.stringify(plant))
    submitbtn.textContent = "Ajouter";
    addPlantForm.reset();
    addPlantDialog.close();
    displayPlants(plant);
    kpis();
  });

  // Rechercher filtrer trier reset
  Recharge.addEventListener("input", Rechercher_filtrer_trier);
  Categorie.addEventListener("change", Rechercher_filtrer_trier);
  trier.addEventListener("input", Rechercher_filtrer_trier);
  reset.addEventListener("click",(e)=>{
    e.preventDefault()
    Recharge.textContent = ""
    Categorie.selectedIndex = 0 
    trier.selectedIndex = 0
    displayPlants(plant)
  })

  displayPlants(plant);
  kpis();
}
init();
