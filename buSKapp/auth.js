function register() {
  const user = regUser.value;
  const pass = regPass.value;
  const role = regRole.value;
  const plan = regPlan.value;

  if (!user || !pass) {
    alert("Completa todos los campos");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.user === user)) {
    alert("Usuario ya existe");
    return;
  }

  // 👑 DEFINIR ADMIN
  const finalRole = user === "admin" ? "admin" : role;

  users.push({ user, pass, role: finalRole, plan });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Cuenta creada");
  goTo("login");
}

function login() {
  const user = loginUser.value;
  const pass = loginPass.value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const found = users.find(u => u.user === user && u.pass === pass);

  if (!found) {
    alert("Datos incorrectos");
    return;
  }

  localStorage.setItem("session", JSON.stringify(found));
  goTo("home");
}

function logout() {
  localStorage.removeItem("session");
  goTo("home");
}

function openProfile() {
  const session = JSON.parse(localStorage.getItem("session"));

  if (!session) {
    goTo("login");
    return;
  }

  pUser.textContent = session.user;
  pRole.textContent = session.role;
  pPlan.textContent = session.plan;

  goTo("profile");
}
