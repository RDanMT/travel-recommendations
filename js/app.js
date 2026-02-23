// app.js
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");

// Datos simulados (podrían venir de una API)
const destinos = [
    { nombre: "París", descripcion: "La ciudad del amor y la cultura." },
    { nombre: "Tokio", descripcion: "Tecnología y tradición en armonía." },
    { nombre: "Cancún", descripcion: "Playas paradisíacas y vida nocturna." }
];

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.toLowerCase();
    results.innerHTML = "";

    const filtrados = destinos.filter(d => d.nombre.toLowerCase().includes(query));

    if (filtrados.length > 0) {
        filtrados.forEach(d => {
            const card = document.createElement("div");
            card.innerHTML = `<h3>${d.nombre}</h3><p>${d.descripcion}</p>`;
            results.appendChild(card);
        });
    } else {
        results.innerHTML = "<p>No se encontraron resultados.</p>";
    }
});

clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    results.innerHTML = "";
});