function renderAdmin() {
  renderUsers();
  renderStoresAdmin();
}

function renderUsers() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const container = document.getElementById("adminUsers");
  container.innerHTML = "";

  users.forEach((u, index) => {
    const div = document.createElement("div");
    div.className = "admin-card";

    div.innerHTML = `
      <p><strong>${u.user}</strong></p>
      <p>Rol: ${u.role}</p>
      <p>Plan: ${u.plan}</p>
      <button onclick="deleteUser(${index})">Eliminar</button>
    `;

    container.appendChild(div);
  });
}

function deleteUser(index) {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
}

function renderStoresAdmin() {
  const container = document.getElementById("adminStores");
  container.innerHTML = "";

  stores.forEach(store => {
    const div = document.createElement("div");
    div.className = "admin-card";

    div.innerHTML = `
      <p><strong>${store.name}</strong></p>
      <p>${store.category} - ${store.comuna}</p>
      <p>${store.promoted ? "⭐ Promocionado" : "Normal"}</p>
      <button onclick="togglePromo(${store.id})">
        ${store.promoted ? "Quitar promo" : "Promocionar"}
      </button>
    `;

    container.appendChild(div);
  });
}

function togglePromo(id) {
  const store = stores.find(s => s.id === id);
  store.promoted = !store.promoted;
  renderStoresAdmin();
}
