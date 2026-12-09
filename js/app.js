
/* ========================================
   SERVICAMPO TANDIL
   Landing Page - JavaScript
======================================== */

"use strict";

// Configuracion de WhatsApp

const WHATSAPP_NUMERO = "5492494000212";

function generarEnlaceWhatsApp(mensaje) {
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}
console.log("JavaScript conectado correctamente");

/* ========================================
   MENÚ HAMBURGUESA
======================================== */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

navMenu.classList.add("cerrado");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("cerrado");

    menuToggle.classList.toggle("activo");

    const menuAbierto = !navMenu.classList.contains("cerrado");

    menuToggle.setAttribute("aria-expanded", menuAbierto);

    menuToggle.setAttribute(
        "aria-label",
        menuAbierto
            ? "Cerrar menú de navegación"
            : "Abrir menú de navegación"
    );

});

const enlacesMenu = document.querySelectorAll("#nav-menu a");

enlacesMenu.forEach(function (enlace) {

    enlace.addEventListener("click", function () {

        navMenu.classList.add("cerrado");

        menuToggle.classList.remove("activo");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Abrir menú de navegación"
        );

    });

});

/* ========================================
   ELEMENTOS DEL CATÁLOGO
======================================== */

const catalogo = document.getElementById("catalogo");

const contadorResultados = document.getElementById(
    "contador-resultados"
);

const buscador = document.getElementById("buscador");

const filtroMarca = document.getElementById("filtro-marca");

const filtroCategoria = document.getElementById(
    "filtro-categoria"
);

const botonLimpiar = document.getElementById(
    "limpiar-filtros"
);

/* ========================================
   VARIABLES DE PAGINACIÓN
======================================== */

const productosPorPagina = 12;

let paginaActual = 1;

const productosPublicados = productos.filter(p => p.imagen);

let productosVisibles = productosPublicados;

const paginacion = document.getElementById("paginacion");

const paginaAnterior = document.getElementById(
    "pagina-anterior"
);

const paginaSiguiente = document.getElementById(
    "pagina-siguiente"
);

const infoPagina = document.getElementById("info-pagina");

/* ========================================
   MOSTRAR PRODUCTOS
======================================== */

function mostrarProductos(listaProductos) {

    catalogo.innerHTML = "";

    if (listaProductos.length === 0) {

        catalogo.innerHTML = `
            <p class="sin-resultados">
                No se encontraron productos que coincidan
                con tu búsqueda.
            </p>
        `;

        return;
    }

    listaProductos.forEach(function (producto) {

        catalogo.innerHTML += `
            <article class="producto-card">

                ${producto.imagen
                ? `<img src="${producto.imagen}"
                alt="${producto.marca} ${producto.nombre}"
                 loading="lazy">`
                :`<div class="imagen-no-disponible">
                 <span>Fotografía próximamente disponible</span>
            </div>`
}

                <div class="producto-info">

                    <span class="producto-marca">
                        ${producto.marca}
                    </span>

                    <h3>${producto.nombre}</h3>

                    <p>${producto.descripcion}</p>

                    <button
                        class="btn btn-primary btn-detalles"
                        type="button"
                         data-id="${producto.id}">
                         Ver detalles
                    </button>

                </div>

            </article>
        `;

    });

}

/* ========================================
   PAGINACIÓN DEL CATÁLOGO
======================================== */

function mostrarPagina() {

    const totalProductos = productosVisibles.length;

    const totalPaginas = Math.ceil(
        totalProductos / productosPorPagina
    );

    const inicio = (paginaActual - 1) * productosPorPagina;

    const fin = inicio + productosPorPagina;

    const productosPagina = productosVisibles.slice(
        inicio,
        fin
    );

    mostrarProductos(productosPagina);

    contadorResultados.textContent =
        `${totalProductos} productos encontrados`;

    infoPagina.textContent =
        totalPaginas === 0
            ? "Sin resultados"
            : `Página ${paginaActual} de ${totalPaginas}`;

    paginaAnterior.disabled = paginaActual <= 1;

    paginaSiguiente.disabled = paginaActual >= totalPaginas;

    paginacion.style.display =
        totalPaginas <= 1 ? "none" : "flex";

}

/* ========================================
   BUSCADOR Y FILTROS DEL CATÁLOGO
======================================== */

function filtrarProductos() {

    const textoBusqueda = buscador.value
        .toLowerCase()
        .trim();

    const marcaSeleccionada = filtroMarca.value;

    const categoriaSeleccionada = filtroCategoria.value;

    
    const productosFiltrados = productosPublicados.filter
        (function(producto) {

            const coincideBusqueda = producto.modelo
                .toLowerCase()
                .includes(textoBusqueda);

            const coincideMarca =
                marcaSeleccionada === "todos" ||
                producto.marca === marcaSeleccionada;

            const coincideCategoria =
                categoriaSeleccionada === "todos" ||
                producto.categoria === categoriaSeleccionada;

            return coincideBusqueda &&
                   coincideMarca &&
                   coincideCategoria;

        }
    );

    productosVisibles = productosFiltrados;

    paginaActual = 1;

    mostrarPagina();

}

/* ========================================
   EVENTOS DEL BUSCADOR Y LOS FILTROS
======================================== */

buscador.addEventListener("input", filtrarProductos);

filtroMarca.addEventListener("change", filtrarProductos);

filtroCategoria.addEventListener("change", filtrarProductos);

/* ========================================
   LIMPIAR FILTROS
======================================== */

botonLimpiar.addEventListener("click", function () {

    buscador.value = "";

    filtroMarca.value = "todos";

    filtroCategoria.value = "todos";

    filtrarProductos();

});

/* ========================================
   EVENTOS DE PAGINACIÓN
======================================== */

paginaAnterior.addEventListener("click", function () {

    if (paginaActual > 1) {

        paginaActual--;

        mostrarPagina();

    }

});

paginaSiguiente.addEventListener("click", function () {

    const totalPaginas = Math.ceil(
        productosVisibles.length / productosPorPagina
    );

    if (paginaActual < totalPaginas) {

        paginaActual++;

        mostrarPagina();

    }

});

/* ========================================
   INICIALIZACIÓN DEL CATÁLOGO
======================================== */

filtrarProductos();

console.log("Total de productos:", productos.length);

/* ========================================
   MODAL DE DETALLES DEL PRODUCTO
======================================== */

const modalProducto = document.getElementById(
    "modal-producto"
);

const modalContenido = document.getElementById(
    "modal-contenido"
);

const cerrarModal = document.getElementById(
    "cerrar-modal"
);

const nombresCaracteristicas = {

    potencia: "Potencia",
    motor: "Motor",
    capacidadCarga: "Capacidad de carga",
    capacidadBalde: "Capacidad de balde",
    alturaElevacion: "Altura de elevación",
    aireAcondicionado: "Aire acondicionado",
    cabina: "Cabina",
    traccion: "Tracción",
    turbo: "Turbo",
    peso: "Peso operativo",
    torre: "Torre",
    desplazador: "Desplazador",
    motorizacion: "Motorización",
    bateria: "Batería",
    configuracion: "Configuración",
    rodado: "Rodado",
    tipo: "Tipo",
    compatibilidad: "Compatibilidad",
    articulado: "Articulado",
    todoTerreno: "Todo terreno",
    anchoTrabajo: "Ancho de trabajo",
    cantidadRuedas: "Cantidad de ruedas",
    enganche: "Enganche",
    emisiones: "Emisiones",
    ripper: "Ripper",
    cantidadRipper: "Cantidad de ripper",
    pataDeCabra: "Pata de cabra",
    bombaHidraulica: "Bomba hidráulica",
    circuitoHidraulico: "Circuito hidráulico",
    ultraLenta: "Marcha ultralenta",
    longitudUnas: "Longitud de uñas",
    cantidadPuas: "Cantidad de púas",
    proteccion: "Protección"

};

function mostrarDetalles(id) {

    const producto = productos.find(function (producto) {

        return producto.id === id;

    });

    if (!producto) {
           return;

    }

        const mensajeWhatsApp = [
    "Hola, me comunico desde la página web de Servicampo Tandil.",
    "",
    "Estoy interesado en la siguiente maquinaria:",
    `Marca: ${producto.marca}`,
    `Modelo: ${producto.modelo}`,
    "",
    "Quisiera recibir más información. Muchas gracias."
].join("\n");

const enlaceWhatsApp = generarEnlaceWhatsApp(mensajeWhatsApp);


    let filasCaracteristicas = "";

    Object.entries(producto.caracteristicas).forEach(
        function ([clave, valor]) {

            const nombre =
                nombresCaracteristicas[clave] || clave;

            const valorMostrar =
                typeof valor === "boolean"
                    ? (valor ? "Sí" : "No")
                    : valor;

            filasCaracteristicas += `
                <tr>
                    <th scope="row">${nombre}</th>
                    <td>${valorMostrar}</td>
                </tr>
            `;

        }
    );

    modalContenido.innerHTML = `

        <span class="modal-marca">
            ${producto.marca}
        </span>

        <h2 class="modal-titulo" id="modal-titulo">
            ${producto.nombre}
        </h2>

        ${producto.imagen ? `
            <img
                class="modal-imagen"
                src="${producto.imagen}"
                alt="${producto.nombre}"
            >
        ` : ""}

        <p class="modal-descripcion">
            ${producto.descripcion}
        </p>

        <h3>Características técnicas</h3>

        <table class="modal-caracteristicas">
            <tbody>
                ${filasCaracteristicas}
            </tbody>
        </table>

        <div class="modal-acciones">
            <a href="${enlaceWhatsApp}"
        class="btn btn-whatsapp"
        target="_blank"
        rel="noopener noreferrer">
        Consultar por WhatsApp
        </a>

            ${producto.fichaTecnica ? `

                <a
                    href="${producto.fichaTecnica}"
                    class="btn btn-ficha"
                    target="_blank"
                    rel="noopener noreferrer">

                    Ver ficha técnica PDF

                </a>

            ` : `

                <p class="ficha-no-disponible">
                    Ficha técnica próximamente disponible.
                </p>

            `}

        </div>

    `;

    modalProducto.setAttribute(
        "aria-labelledby",
        "modal-titulo"
    );

    modalProducto.showModal();

}
/* ========================================
   EVENTOS DEL MODAL
======================================== */

catalogo.addEventListener("click", function (evento) {

    const boton = evento.target.closest(".btn-detalles");

    if (!boton) {

        return;

    }

    const id = Number(boton.dataset.id);

    mostrarDetalles(id);

});

cerrarModal.addEventListener("click", function () {

    modalProducto.close();

});

// Activar boton flotante de WhatsApp

const whatsappFlotante = document.getElementById("whatsapp-flotante");

whatsappFlotante.href = generarEnlaceWhatsApp(
    "Hola, me comunico desde la página web de Servicampo Tandil. Quisiera realizar una consulta."
);
// Formulario de contacto

const formContacto = document.getElementById("form-contacto");

const botonEnviar = formContacto.querySelector(
    'button[type="submit"]'
);

botonEnviar.disabled = false;

formContacto.addEventListener("submit", function(evento) {

    evento.preventDefault();

    if (!formContacto.reportValidity()) {
        return;
    }

    const datos = new FormData(formContacto);

    let mensaje = "Hola, me comunico desde la página web de Servicampo Tandil.\n\n";

    for (const [campo, valor] of datos.entries()) {

        if (String(valor).trim() !== "") {
            const etiqueta = campo.charAt(0).toUpperCase()
                + campo.slice(1);

            mensaje += `${etiqueta}: ${valor}\n`;
        }
    }

    const enlace = generarEnlaceWhatsApp(mensaje);

    window.open(enlace, "_blank", "noopener,noreferrer");

});
