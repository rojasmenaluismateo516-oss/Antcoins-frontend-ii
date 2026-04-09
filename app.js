let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

// LOGIN
function login() {
  const correo = document.getElementById("correo").value;

  localStorage.setItem("usuario", correo);

  document.getElementById("login").style.display = "none";
  document.getElementById("dashboard").style.display = "block";

  cargarUsuario();
}

// CARGAR USUARIO
function cargarUsuario() {
  const user = localStorage.getItem("usuario");
  if (user) {
    document.getElementById("nombreUsuario").textContent = user.split("@")[0];
  }
}

// AGREGAR GASTO
function agregarGasto() {
  const nombre = document.getElementById("nombre").value;
  const monto = parseInt(document.getElementById("monto").value);
  const categoria = document.getElementById("categoria").value;

  const gasto = { nombre, monto, categoria };

  gastos.push(gasto);
  localStorage.setItem("gastos", JSON.stringify(gastos));

  mostrarGastos();
}

// MOSTRAR GASTOS
function mostrarGastos() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  let total = 0;

  gastos.forEach(g => {
    const li = document.createElement("li");
    li.textContent = `${g.nombre} - $${g.monto} (${g.categoria})`;
    lista.appendChild(li);

    total += g.monto;
  });

  document.getElementById("totalGastos").textContent = "$" + total;
  document.getElementById("saldo").textContent = "$" + (1200000 - total);
  document.getElementById("saldoPrincipal").textContent = "$" + (1200000 - total);
}

// AUTO LOGIN SI YA EXISTE
if (localStorage.getItem("usuario")) {
  document.getElementById("login").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  cargarUsuario();
}

mostrarGastos();