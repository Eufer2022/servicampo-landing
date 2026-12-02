
# Servicampo Tandil | Landing Page

## Descripción del proyecto

Landing page comercial desarrollada para Servicampo Tandil,
empresa dedicada a la comercialización de maquinaria agrícola,
vial e industrial, repuestos, filtros, lubricantes y servicios
de postventa.

El objetivo del proyecto es ofrecer una plataforma web que
permita conocer los productos y servicios de la empresa,
facilitando la comunicación directa con potenciales clientes.

## Contexto académico

Proyecto desarrollado para la materia Seminario de Programación.

Carrera: Tecnicatura Superior en Desarrollo, Análisis y
Programación de Aplicaciones Informáticas.

Año: 2026.

## Tecnologías utilizadas

- HTML5: estructura semántica y contenido.
- CSS3: diseño visual y adaptación a dispositivos móviles.
- JavaScript: funcionalidades e interacción con el usuario.
- Git: control de versiones.
- GitHub: alojamiento del repositorio.
- Inteligencia artificial: asistencia durante el desarrollo.
- Visual Studio Code: editor de código.

## Funcionalidades

- Menú de navegación adaptable.
- Diseño responsive.
- Catálogo dinámico de 154 productos.
- Buscador de maquinaria por modelo.
- Filtros por marca y categoría.
- Paginación de productos.
- Ventanas modales con características técnicas.
- Acceso a fichas técnicas disponibles en PDF.
- Botón flotante de WhatsApp.
- Consultas personalizadas por producto.
- Formulario de contacto con validación.
- Integración con Google Maps, correo electrónico e Instagram.

## Estructura del proyecto

```text
servicampo-landing/
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   └── productos.js
├── img/
│   └── maquinaria/
│       ├── michigan/
│       └── hanomag/
├── index.html
├── README.md
└── .gitignore
```

## Arquitectura

El proyecto utiliza una arquitectura frontend estática,
separando la estructura, la presentación, los datos
y el comportamiento de la aplicación.

Los productos se almacenan en un arreglo de objetos JavaScript.

El catálogo se genera dinámicamente mediante la manipulación
del DOM, sin necesidad de escribir individualmente cada
producto en HTML.

No requiere un servidor backend ni una base de datos.

## Ejecución local

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto.
3. Abrir el archivo index.html en un navegador web.

No requiere instalar dependencias adicionales.

## Integración con WhatsApp

Las consultas comerciales se generan dinámicamente mediante
JavaScript y se codifican utilizando encodeURIComponent().

El usuario confirma el envío del mensaje desde WhatsApp.

La aplicación no almacena los datos del formulario.

## Estado del proyecto

Primera versión funcional.

- 154 productos en el catálogo.
- 107 productos de la línea Michigan.
- 47 productos de la línea Hanomag.
- 130 productos con fotografías vinculadas.
- 55 productos con fichas técnicas vinculadas.

## Mejoras futuras

- Completar las fotografías faltantes.
- Incorporar las fichas técnicas restantes.
- Verificar y ampliar las especificaciones técnicas.
- Optimizar las imágenes para mejorar el rendimiento.
- Mejorar la accesibilidad y el posicionamiento SEO.

## Recursos gráficos

Las fotografías, marcas y fichas técnicas corresponden
a sus respectivos titulares.

Su utilización comercial y redistribución deberán contar
con las autorizaciones correspondientes.

## Autora

Eugenia.

Estudiante de Desarrollo, Análisis y Programación
de Aplicaciones Informáticas.

2026.
