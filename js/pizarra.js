// pizarra.js
// Para actualizar la pizarra solo editás esta lista.
// Cada línea es un elemento: posición y tamaño en % de la imagen.
//   nombre   -> título que se ve al pasar el cursor y en el panel de zoom
//   info     -> (opcional) descripción que aparece en el panel al hacer zoom
//   link     -> (opcional) si lo tiene, el panel muestra un botón "Ver más" hacia esa página
//   circular -> (opcional) true para que el hover sea un círculo
// Las líneas se pueden generar con editor-pizarra.html

const HOTSPOTS = [
  { nombre: "Edward Elric", info: "Dibujo de Ed hecho por Thais. con fibron rojo.", top: 12.8, left: 12.2, width: 14, height: 25.7 },
  { nombre: "Psyco Casco", info: "Bolu Dibujo de Mob hecho por mi.", top: 24.4, left: 35.9, width: 5.3, height: 17.1 },
  { nombre: "Chinches", info: "Solo son chinches que no use todavia.", top: 43.6, left: 53.1, width: 10.7, height: 11.2 },
  { nombre: "Horarios de Estudio", info: "Horarios de estudio que apenas segui, deberia hacerme unos nuevos ya que di Base de Datos bien.", top: 16.8, left: 68.7, width: 23.4, height: 8.6 },
  { nombre: "Ilustracion de un Barrio", info: "Una ilustracion de un barrio que no conozco ni se si existe, pero me gusta mucho, antes lo tenia en un cuadro.", top: 47.4, left: 7.3, width: 31.7, height: 31.2 },
];

function crearPizarra(contenedor, lista) {
  const img = contenedor.querySelector(".pizarra-img");
  if (!img) return;

  const zoom = document.createElement("div");
  zoom.className = "pizarra-zoom";
  contenedor.insertBefore(zoom, img);
  zoom.appendChild(img);

  const panel = document.createElement("div");
  panel.className = "pizarra-panel";
  panel.setAttribute("aria-live", "polite");
  panel.hidden = true;

  const titulo = document.createElement("h3");
  const texto = document.createElement("p");
  const acciones = document.createElement("div");
  acciones.className = "pizarra-acciones";

  const enlace = document.createElement("a");
  enlace.className = "pizarra-enlace";
  enlace.textContent = "Ver más";

  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.className = "pizarra-cerrar";
  cerrar.textContent = "Cerrar";

  acciones.append(enlace, cerrar);
  panel.append(titulo, texto, acciones);
  contenedor.appendChild(panel);

  let activo = null;

  function acercar(h) {
    const W = contenedor.clientWidth;
    const H = contenedor.clientHeight;

    // El elemento ocupa como máximo ~55% del ancho o alto visible
    const escala = Math.min(3.5, Math.max(1.5, Math.min(55 / h.width, 55 / h.height)));

    const cx = ((h.left + h.width / 2) / 100) * W;
    const cy = ((h.top + h.height / 2) / 100) * H;

    // Centra el elemento (un poco más arriba para dejar lugar al panel)
    let tx = W / 2 - cx * escala;
    let ty = H * 0.4 - cy * escala;

    // Evita mostrar espacio vacío fuera de la foto
    tx = Math.min(0, Math.max(W - W * escala, tx));
    ty = Math.min(0, Math.max(H - H * escala, ty));

    contenedor.style.setProperty("--escala", escala);
    zoom.style.transform = "translate(" + tx + "px, " + ty + "px) scale(" + escala + ")";
    contenedor.classList.add("zoomed");

    titulo.textContent = h.nombre;
    texto.textContent = h.info || "";
    texto.hidden = !h.info;
    if (h.link) {
      enlace.href = h.link;
      enlace.hidden = false;
    } else {
      enlace.removeAttribute("href");
      enlace.hidden = true;
    }
    panel.hidden = false;
    activo = h;
  }

  function alejar() {
    zoom.style.transform = "";
    contenedor.classList.remove("zoomed");
    panel.hidden = true;
    activo = null;
  }

  lista.forEach((h) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "hotspot" + (h.circular ? " hotspot-circular" : "");
    boton.style.top = h.top + "%";
    boton.style.left = h.left + "%";
    boton.style.width = h.width + "%";
    boton.style.height = h.height + "%";
    boton.setAttribute("aria-label", h.nombre);

    boton.addEventListener("click", () => {
      if (activo === h) alejar();
      else acercar(h);
    });

    const tooltip = document.createElement("span");
    tooltip.className = "tooltip";
    tooltip.textContent = h.nombre;
    boton.appendChild(tooltip);

    zoom.appendChild(boton);
  });

  cerrar.addEventListener("click", alejar);
  zoom.addEventListener("click", (e) => {
    if (e.target === img) alejar();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") alejar();
  });
  window.addEventListener("resize", alejar);
}

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.querySelector(".pizarra-contenedor");
  if (contenedor) crearPizarra(contenedor, HOTSPOTS);
});