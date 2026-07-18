/* ════════════════════════════════════════════════════════
   ⚙️  DATOS DEL NEGOCIO — EDITA AQUÍ
   Todo lo que hay que rellenar está en este bloque y en MENU.
   ════════════════════════════════════════════════════════ */
const CONFIG = {
  telefono: "+34 614 02 25 52",
  direccion: "C. San Antonio, 54 · 38001 Santa Cruz de Tenerife",
  instagram: "https://www.instagram.com/mediterraneo.santacruz/",
  // Enlace directo a la ficha del local en Google Maps:
  maps: "https://www.google.com/maps/search/?api=1&query=28.4738083%2C-16.2524994&query_place_id=ChIJ1ZkMCNLNQQwRVyqnlOsA_hs"
};

/* ════════════════════════════════════════════════════════
   🍦  LA CARTA — EDITA AQUÍ
   - Cada categoría es una pestaña (puedes añadir o borrar).
   - Cada producto: { nombre, desc (opcional), precio }.
   - Los productos de abajo son EJEMPLOS para que se vea el
     formato: sustitúyelos por la carta real.
   ════════════════════════════════════════════════════════ */
const MENU = {
  "Cafés": [
    { nombre: "Café solo / cortado", precio: "1,40 €" },
    { nombre: "Cortado leche y leche", precio: "1,60 €" },
    { nombre: "Barraquito", desc: "Leche condensada, licor, canela y limón", precio: "2,80 €" },
    { nombre: "Café con leche", precio: "1,70 €" },
    { nombre: "Capuchino", desc: "Con cacao espolvoreado", precio: "2,50 €" },
    { nombre: "Café con hielo", precio: "1,60 €" }
  ],
  "Desayunos": [
    { nombre: "Tostada con tomate y aceite", precio: "2,20 €" },
    { nombre: "Croissant a la plancha", desc: "Con mantequilla y mermelada", precio: "2,50 €" },
    { nombre: "Sándwich mixto", precio: "3,20 €" },
    { nombre: "Zumo de naranja natural", precio: "2,80 €" }
  ],
  "Helados": [
    { nombre: "Tarrina o cucurucho · 1 bola", precio: "2,50 €" },
    { nombre: "2 bolas", precio: "3,80 €" },
    { nombre: "3 bolas", precio: "4,80 €" },
    { nombre: "Copa Mediterraneo", desc: "Tres bolas, nata, barquillo y topping a elegir", precio: "6,50 €" },
    { nombre: "Tarrina para llevar · 500 ml", precio: "9,00 €" }
  ],
  "Dolci": [
    { nombre: "Tiramisú casero", precio: "4,50 €" },
    { nombre: "Cannolo siciliano", precio: "3,00 €" },
    { nombre: "Croissant relleno de pistacho", precio: "3,20 €" },
    { nombre: "Tarta del día", desc: "Pregunta en el mostrador", precio: "4,00 €" }
  ],
  "Batidos": [
    { nombre: "Batido de helado", desc: "Con el sabor que elijas", precio: "4,50 €" },
    { nombre: "Granizado de limón", precio: "3,00 €" },
    { nombre: "Smoothie de frutas", precio: "4,80 €" }
  ],
  "Para comer": [
    { nombre: "Plato del día", desc: "Pregunta por la sugerencia de hoy", precio: "9,50 €" },
    { nombre: "Paella", desc: "Por encargo", precio: "12,00 €" },
    { nombre: "Ensalada mediterránea", precio: "8,00 €" },
    { nombre: "Focaccia rellena", precio: "6,50 €" }
  ]
};

/* ════════════════════════════════════════════════════════
   🎨  SABORES DE GELATO — EDITA AQUÍ
   Cada sabor: [nombre, color del puntito]
   ════════════════════════════════════════════════════════ */
const SABORES = [
  ["Vainilla", "#F3E5AB"],
  ["Chocolate", "#6B4226"],
  ["Fresa", "#F48FB1"],
  ["Pistacho", "#93C572"],
  ["Limón", "#F7E36D"],
  ["Mango", "#FFB347"],
  ["Stracciatella", "#EFEAE0"],
  ["Café", "#8C6248"],
  ["Turrón", "#E8D3A2"],
  ["Dulce de leche", "#C68B59"],
  ["Coco", "#F5F2EA"],
  ["Gofio canario", "#B89B6E"]
];

/* ════════════════════════════════════════════════════════
   A partir de aquí no hace falta tocar nada 👇
   ════════════════════════════════════════════════════════ */

// Pestañas y productos de la carta
const pestanas = document.getElementById("pestanas");
const lista = document.getElementById("lista-carta");
const categorias = Object.keys(MENU);

function pintarCarta(cat) {
  lista.classList.remove("aparece");
  void lista.offsetWidth; // reinicia la animación
  lista.innerHTML = MENU[cat].map(p => `
    <div class="item">
      <div>
        <span class="item-nombre">${p.nombre}</span>
        ${p.desc ? `<span class="item-desc">${p.desc}</span>` : ""}
      </div>
      <span class="puntos"></span>
      <span class="precio">${p.precio}</span>
    </div>`).join("");
  lista.classList.add("aparece");

  document.querySelectorAll(".pestana").forEach(b => {
    b.setAttribute("aria-selected", b.dataset.cat === cat ? "true" : "false");
  });
}

categorias.forEach((cat, i) => {
  const b = document.createElement("button");
  b.className = "pestana";
  b.textContent = cat;
  b.dataset.cat = cat;
  b.setAttribute("role", "tab");
  b.setAttribute("aria-selected", i === 0 ? "true" : "false");
  b.addEventListener("click", () => pintarCarta(cat));
  pestanas.appendChild(b);
});
pintarCarta(categorias[0]);

// Chips de sabores
document.getElementById("chips-sabores").innerHTML = SABORES.map(
  ([nombre, color]) => `<span class="chip"><i style="background:${color}"></i>${nombre}</span>`
).join("");

// Rellena teléfono, mapa e Instagram en todos los enlaces
const telLimpio = "tel:" + CONFIG.telefono.replace(/[^+\d]/g, "");
document.querySelectorAll('[data-href="tel"]').forEach(a => a.href = telLimpio);
document.querySelectorAll('[data-href="maps"]').forEach(a => a.href = CONFIG.maps);
document.querySelectorAll('[data-href="ig"]').forEach(a => a.href = CONFIG.instagram);
document.querySelectorAll('[data-texto="tel"]').forEach(e => e.textContent = CONFIG.telefono);
document.querySelectorAll('[data-texto="dir"]').forEach(e => e.textContent = CONFIG.direccion);

// Marca el día de hoy en el horario
const hoy = new Date().getDay();
const filaHoy = document.querySelector(`.tabla-horario tr[data-dia="${hoy}"]`);
if (filaHoy) {
  filaHoy.classList.add("hoy");
  filaHoy.querySelector("td").insertAdjacentHTML("beforeend", '<span class="etiqueta-hoy">Hoy</span>');
}

// Año del pie
document.getElementById("anio").textContent = new Date().getFullYear();
