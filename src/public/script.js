document.getElementById("animalForm").addEventListener("submit", async function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const especie = document.getElementById("especie").value;
  const edad = document.getElementById("edad").value;
  const propietario = document.getElementById("propietario").value;
  const telefono = document.getElementById("telefono").value;

  const response = await fetch("/api/datos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, especie, edad, propietario, telefono })
  });

  if (response.ok) {
    alert("🐾 Animal agregado correctamente");
    cargarAnimales();
    document.getElementById("animalForm").reset();
  } else {
    alert("⚠️ Error al agregar el animal");
  }
});

// 🔹 Función para cargar los animales al iniciar la página
async function cargarAnimales() {
  const response = await fetch("/api/datos");
  const animales = await response.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  if (animales.length === 0) {
    lista.innerHTML = "<p>No hay animales registrados.</p>";
    return;
  }

  animales.forEach(animal => {
    const item = document.createElement("div");
    item.classList.add("animal-item");
    item.innerHTML = `
      <p><strong>Nombre:</strong> ${animal.nombre}</p>
      <p><strong>Especie:</strong> ${animal.especie}</p>
      <p><strong>Edad:</strong> ${animal.edad}</p>
      <p><strong>Propietario:</strong> ${animal.propietario}</p>
      <p><strong>Teléfono:</strong> ${animal.telefono}</p>
      <hr>
    `;
    lista.appendChild(item);
  });
}

// 🔹 Ejecutar cuando se cargue la página
cargarAnimales();
