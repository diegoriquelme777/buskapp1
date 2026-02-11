let selectedCategory = "";
let selectedComuna = "";
let selectedRadius = 0;

function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');
}

function selectCategory(category) {
  selectedCategory = category;
  selectedComuna = document.getElementById("comuna").value;
  selectedRadius = parseFloat(document.getElementById("radius").value);

  filterStores();
  goTo('results');
}

function filterStores() {
  const filtered = stores.filter(store => {
    return (
      store.category === selectedCategory &&
      (!selectedComuna || store.comuna === selectedComuna) &&
      (!selectedRadius || store.distance <= selectedRadius)
    );
  });

  renderStores(filtered);
}

function renderStores(list) {
  const container = document.getElementById("resultsList");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No se encontraron locales.</p>";
    return;
  }

  // Promocionados primero
  list.sort((a, b) => b.promoted - a.promoted);

  list.forEach(store => {
    const card = document.createElement("div");
    card.className = `store-card ${store.promoted ? "promoted" : ""}`;

    card.innerHTML = `
      <h4>${store.name} ${store.promoted ? "⭐" : ""}</h4>
      <p>📍 ${store.distance} km • ${store.open ? "Abierto" : "Cerrado"}</p>
    `;

    container.appendChild(card);
  });
}
