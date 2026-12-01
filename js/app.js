
/* ========================================
   SERVICAMPO TANDIL
   Landing Page - JavaScript
======================================== */

"use strict";

console.log("JavaScript conectado correctamente");

/* ========================================
   MENÚ HAMBURGUESA
======================================== */

// Seleccionar elementos del DOM
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

// Estado inicial del menú
navMenu.classList.add("cerrado");

// Abrir y cerrar el menú
menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("cerrado");

    menuToggle.classList.toggle("activo");

    const menuAbierto = !navMenu.classList.contains("cerrado");

    menuToggle.setAttribute("aria-expanded", menuAbierto);

    menuToggle.setAttribute(
        "aria-label",
        menuAbierto ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );

});

// Seleccionar todos los enlaces del menú
const enlacesMenu = document.querySelectorAll("#nav-menu a");

// Cerrar el menú al seleccionar una sección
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


console.log(productos);
const catalogo = document.getElementById("catalogo");

console.log(catalogo);
// Función para mostrar los productos
function mostrarProductos(listaProductos) {

    catalogo.innerHTML = "";

    listaProductos.forEach(function (producto) {

        catalogo.innerHTML += `
            <article class="producto-card">

                ${producto.imagen ? `
                    <img
                        src="${producto.imagen}"
                        alt="${producto.marca} ${producto.nombre}"
                        loading="lazy"
                    >
                ` : ""}

                <div class="producto-info">

                    <span class="producto-marca">
                        ${producto.marca}
                    </span>

                    <h3>${producto.nombre}</h3>

                    <p>${producto.descripcion}</p>

                    <button class="btn btn-primary" type="button">
                        Ver detalles
                    </button>

                </div>

            </article>
        `;

    });

}
mostrarProductos(productos);
