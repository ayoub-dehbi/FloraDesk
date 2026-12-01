
let plant = []
// fetch and load plants data

async function fetchPlants() {
    try {
        const response = await fetch('script/plants.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const plants = data.plants;

        // console.log("Plants data loaded successfully:", plants);
        return plants

    } catch (error) {
        console.error("Could not fetch plants:", error);
    }
}


const carts = document.getElementById("carts")


function displayPlants(plantsArray) {
    if (!carts) return;
    carts.textContent = "";

    plantsArray.forEach(plant => {
        // 1. Article (Main Card) - Created fresh inside the loop for each plant
        const article = document.createElement('article');
        const imgContainer = document.createElement('div');
        const img = document.createElement('img');
        const infoDiv = document.createElement('div');
        const headerDiv = document.createElement('div');
        const nameGroup = document.createElement('div');
        const nameH2 = document.createElement('h2');
        const sciNameP = document.createElement('p');
        const categorySpan = document.createElement('span');
        const hr1 = document.createElement('hr');
        const detailsGrid = document.createElement('div');
        const exposureDiv = document.createElement('div');
        const expTitle = document.createElement('p');
        const expContent = document.createElement('div');
        const sunIcon = document.createElement('i');
        const expText = document.createElement('span');
        const stockDiv = document.createElement('div');
        const stockTitle = document.createElement('p');
        const stockValue = document.createElement('p');
        const hr2 = document.createElement('hr');
        const footerDiv = document.createElement('div');
        const priceContainer = document.createElement('div');
        const priceP = document.createElement('p');
        const unitP = document.createElement('p');
        const actionsDiv = document.createElement('div');
        const editBtn = document.createElement('button');
        const editIcon = document.createElement('i');
        const deleteBtn = document.createElement('button');
        const trashIcon = document.createElement('i');
        



        article.className = 'group w-full max-w-sm overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl';

        // 2. Image Section
        imgContainer.className = 'overflow-hidden';

        img.src = plant.image;
        img.alt = `${plant.name} en pot`;
        img.className = 'h-48 w-full object-cover';

        imgContainer.appendChild(img);
        article.appendChild(imgContainer);

        // 3. Information Section (p-4)
        infoDiv.className = 'p-4';

        // 3.1 Header (Name, Scientific Name, Category)
        headerDiv.className = 'flex items-start justify-between gap-3';

        nameH2.className = 'font-semibold text-stone-900';
        nameH2.textContent = plant.name;
        sciNameP.className = 'mt-1 text-sm italic text-stone-500';
        sciNameP.textContent = plant.scientificName;
        nameGroup.append(nameH2, sciNameP);

        categorySpan.className = 'rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800';
        categorySpan.textContent = plant.category;

        headerDiv.append(nameGroup, categorySpan);
        infoDiv.appendChild(headerDiv);

        // 3.2 First Separator
        hr1.className = 'my-4 border-stone-100';
        infoDiv.appendChild(hr1);

        // 3.3 Details Grid (Exposure and Stock)
        detailsGrid.className = 'grid grid-cols-2 gap-4';

        // Exposure
        expTitle.className = 'text-[10px] font-medium uppercase tracking-wide text-stone-400';
        expTitle.textContent = 'Exposition';
        expContent.className = 'mt-1 flex items-center gap-2 text-sm text-stone-700';
        sunIcon.setAttribute('data-lucide', 'sun');
        sunIcon.className = 'h-4 w-4 text-emerald-800';
        expText.textContent = plant.exposition;
        expContent.append(sunIcon, expText);
        exposureDiv.append(expTitle, expContent);

        // Stock
        stockTitle.className = 'text-[10px] font-medium uppercase tracking-wide text-stone-400';
        stockTitle.textContent = 'En stock';
        stockValue.className = `mt-1 text-sm font-medium ${plant.quantity < 5 ? 'text-red-600' : 'text-stone-700'}`;
        stockValue.textContent = `${plant.quantity} unités`;
        stockDiv.append(stockTitle, stockValue);

        detailsGrid.append(exposureDiv, stockDiv);
        infoDiv.appendChild(detailsGrid);

        // 3.4 Second Separator
        hr2.className = 'my-4 border-stone-100';
        infoDiv.appendChild(hr2);

        // 3.5 Footer (Price and Buttons)
        footerDiv.className = 'flex items-center justify-between gap-3';

        priceP.className = 'font-semibold text-stone-900';
        priceP.textContent = `${plant.price} DH`;
        unitP.className = 'text-xs text-stone-400';
        unitP.textContent = '/ unité';
        priceContainer.append(priceP, unitP);

        actionsDiv.className = 'flex items-center gap-2';

        // Modifier Button
        editBtn.type = 'button';
        editBtn.setAttribute('aria-label', `Modifier ${plant.name}`);
        editBtn.className = 'flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium text-emerald-800 transition-colors hover:bg-emerald-50';
        editIcon.setAttribute('data-lucide', 'pencil');
        editIcon.className = 'h-4 w-4';
        editBtn.append(editIcon, document.createTextNode('Modifier'));

        // Supprimer Button
        deleteBtn.type = 'button';
        deleteBtn.setAttribute('aria-label', `Supprimer ${plant.name}`);
        deleteBtn.className = 'flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-50';
        trashIcon.setAttribute('data-lucide', 'trash-2');
        trashIcon.className = 'h-4 w-4';
        deleteBtn.append(trashIcon, document.createTextNode('Supprimer'));

        actionsDiv.append(editBtn, deleteBtn);
        footerDiv.append(priceContainer, actionsDiv);
        infoDiv.appendChild(footerDiv);

        // Final attachment
        article.appendChild(infoDiv);
        carts.appendChild(article);
    });

    // Refresh Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
}



async function init() {
    plant = await fetchPlants();
    console.log("Plant variable updated:", plant);
    displayPlants(plant)
}
init()