
/* ========================================
   SERVICAMPO TANDIL
   Catálogo de maquinaria
======================================== */

"use strict";

const productos = [

    /* ========================================
       MICHIGAN - PALAS CARGADORAS
    ======================================== */

    {
        id: 1,
        marca: "Michigan",
        modelo: "R40 CII",
        categoria: "palas",
        nombre: "Pala cargadora R40 CII",
        descripcion: "Pala forrajera de 56 HP, motor Xinchai y cabina sin aire acondicionado.",
        caracteristicas: {
            potencia: "56 HP",
            motor: "Xinchai",
            capacidadCarga: "1000 kg",
            aireAcondicionado: false
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 2,
        marca: "Michigan",
        modelo: "R45 IV",
        categoria: "palas",
        nombre: "Pala cargadora R45 IV",
        descripcion: "Pala forrajera de 60 HP, motor Xinchai y transmisión de 8 marchas.",
        caracteristicas: {
            potencia: "60 HP",
            motor: "Xinchai",
            capacidadCarga: "1600 kg",
            marchas: 8,
            aireAcondicionado: false
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 3,
        marca: "Michigan",
        modelo: "R45 IV PLUS",
        categoria: "palas",
        nombre: "Pala cargadora R45 IV PLUS",
        descripcion: "Pala forrajera de 60 HP con acople rápido y tercera vía hidráulica.",
        caracteristicas: {
            potencia: "60 HP",
            motor: "Xinchai",
            capacidadCarga: "1600 kg",
            aireAcondicionado: false,
            acopleRapido: true,
            terceraVia: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 4,
        marca: "Michigan",
        modelo: "R45 II PLUS",
        categoria: "palas",
        nombre: "Pala cargadora R45 II PLUS",
        descripcion: "Pala forrajera de 60 HP con motor Xinchai, acople rápido y tercera vía.",
        caracteristicas: {
            potencia: "60 HP",
            motor: "Xinchai",
            capacidadCarga: "1600 kg",
            aireAcondicionado: false,
            acopleRapido: true,
            terceraVia: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 5,
        marca: "Michigan",
        modelo: "FP55 IV",
        categoria: "palas",
        nombre: "Pala cargadora FP55 IV",
        descripcion: "Pala cargadora de 100 HP, motor Yunnei, joystick y aire acondicionado.",
        caracteristicas: {
            potencia: "100 HP",
            motor: "Yunnei",
            joystick: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 6,
        marca: "Michigan",
        modelo: "FP75 IV",
        categoria: "palas",
        nombre: "Pala cargadora FP75 IV",
        descripcion: "Pala cargadora de 125 HP, motor Weichai, joystick y aire acondicionado.",
        caracteristicas: {
            potencia: "125 HP",
            motor: "Weichai",
            joystick: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 7,
        marca: "Michigan",
        modelo: "M47HD",
        categoria: "palas",
        nombre: "Pala cargadora M47HD",
        descripcion: "Pala forrajera de 50 HP con capacidad de carga de 1600 kg.",
        caracteristicas: {
            potencia: "50 HP",
            capacidadCarga: "1600 kg",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 8,
        marca: "Michigan",
        modelo: "M50HD",
        categoria: "palas",
        nombre: "Pala cargadora M50HD",
        descripcion: "Pala forrajera de 85 HP con motor turbo y cabina climatizada.",
        caracteristicas: {
            potencia: "85 HP",
            capacidadCarga: "1700 kg",
            turbo: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 9,
        marca: "Michigan",
        modelo: "M50HD+",
        categoria: "palas",
        nombre: "Pala cargadora M50HD+",
        descripcion: "Pala forrajera de 85 HP con turbo, acople rápido y tercera vía.",
        caracteristicas: {
            potencia: "85 HP",
            capacidadCarga: "1700 kg",
            turbo: true,
            aireAcondicionado: true,
            acopleRapido: true,
            terceraVia: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 10,
        marca: "Michigan",
        modelo: "M55HD",
        categoria: "palas",
        nombre: "Pala cargadora M55HD",
        descripcion: "Pala forrajera de 100 HP con motor turbo y capacidad de carga de 2000 kg.",
        caracteristicas: {
            potencia: "100 HP",
            capacidadCarga: "2000 kg",
            turbo: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 11,
        marca: "Michigan",
        modelo: "M55HD+",
        categoria: "palas",
        nombre: "Pala cargadora M55HD+",
        descripcion: "Pala forrajera de 100 HP con turbo, acople rápido y tercera vía.",
        caracteristicas: {
            potencia: "100 HP",
            capacidadCarga: "2000 kg",
            turbo: true,
            aireAcondicionado: true,
            acopleRapido: true,
            terceraVia: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 12,
        marca: "Michigan",
        modelo: "M75HDII+",
        categoria: "palas",
        nombre: "Pala cargadora M75HDII+",
        descripcion: "Pala cargadora de 125 HP, motor Weichai, doble filtro y doble radiador.",
        caracteristicas: {
            potencia: "125 HP",
            motor: "Weichai",
            capacidadCarga: "3000 kg",
            dobleFiltro: true,
            dobleRadiador: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 13,
        marca: "Michigan",
        modelo: "M75HDII F",
        categoria: "palas",
        nombre: "Pala cargadora M75HDII F",
        descripcion: "Pala cargadora de 125 HP con motor Weichai, acople rápido y tercera vía.",
        caracteristicas: {
            potencia: "125 HP",
            motor: "Weichai",
            capacidadCarga: "3000 kg",
            aireAcondicionado: true,
            acopleRapido: true,
            terceraVia: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 14,
        marca: "Michigan",
        modelo: "M80HDII",
        categoria: "palas",
        nombre: "Pala cargadora M80HDII",
        descripcion: "Pala cargadora de 125 HP con motor Cummins y capacidad de carga de 3000 kg.",
        caracteristicas: {
            potencia: "125 HP",
            motor: "Cummins",
            capacidadCarga: "3000 kg",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 15,
        marca: "Michigan",
        modelo: "M95HDII",
        categoria: "palas",
        nombre: "Pala cargadora M95HDII",
        descripcion: "Pala cargadora de 220 HP con motor Weichai y capacidad de carga de 5000 kg.",
        caracteristicas: {
            potencia: "220 HP",
            motor: "Weichai",
            capacidadCarga: "5000 kg",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 16,
        marca: "Michigan",
        modelo: "M95HDII+",
        categoria: "palas",
        nombre: "Pala cargadora M95HDII+",
        descripcion: "Pala cargadora de 220 HP con motor Weichai, acople rápido y tercera vía.",
        caracteristicas: {
            potencia: "220 HP",
            motor: "Weichai",
            capacidadCarga: "5000 kg",
            aireAcondicionado: true,
            acopleRapido: true,
            terceraVia: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 17,
        marca: "Michigan",
        modelo: "M100HDII",
        categoria: "palas",
        nombre: "Pala cargadora M100HDII",
        descripcion: "Pala cargadora de 220 HP con motor Cummins y capacidad de carga de 5000 kg.",
        caracteristicas: {
            potencia: "220 HP",
            motor: "Cummins",
            capacidadCarga: "5000 kg",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 18,
        marca: "Michigan",
        modelo: "M130HD",
        categoria: "palas",
        nombre: "Pala cargadora M130HD",
        descripcion: "Pala cargadora de 238 HP con motor Weichai y capacidad de carga de 6500 kg.",
        caracteristicas: {
            potencia: "238 HP",
            motor: "Weichai",
            capacidadCarga: "6500 kg",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 19,
        marca: "Michigan",
        modelo: "M160HD",
        categoria: "palas",
        nombre: "Pala cargadora M160HD",
        descripcion: "Pala cargadora de 265 HP con motor Weichai y capacidad de carga de 7000 kg.",
        caracteristicas: {
            potencia: "265 HP",
            motor: "Weichai",
            capacidadCarga: "7000 kg",
            aireAcondicionado: true
        },
         imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - PALAS ELÉCTRICAS
    ======================================== */

    {
        id: 20,
        marca: "Michigan",
        modelo: "E55HD",
        categoria: "electricos",
        nombre: "Pala eléctrica E55HD",
        descripcion: "Pala eléctrica forrajera de 53,6 HP con capacidad de carga de 2000 kg.",
        caracteristicas: {
            potencia: "53,6 HP",
            capacidadCarga: "2000 kg",
            aireAcondicionado: true,
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 21,
        marca: "Michigan",
        modelo: "E75HD",
        categoria: "electricos",
        nombre: "Pala eléctrica E75HD",
        descripcion: "Pala eléctrica de 93,8 HP con capacidad de carga de 3000 kg.",
        caracteristicas: {
            potencia: "93,8 HP",
            capacidadCarga: "3000 kg",
            aireAcondicionado: true,
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 22,
        marca: "Michigan",
        modelo: "E100HD",
        categoria: "electricos",
        nombre: "Pala eléctrica E100HD",
        descripcion: "Pala eléctrica de 134 HP con capacidad de carga de 5000 kg.",
        caracteristicas: {
            potencia: "134 HP",
            capacidadCarga: "5000 kg",
            aireAcondicionado: true,
            motorizacion: "Eléctrica"
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - AUTOELEVADORES
    ======================================== */

    {
        id: 23,
        marca: "Michigan",
        modelo: "ME20-45TII",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME20-45TII",
        descripcion: "Autoelevador de 2000 kg con torre triple y desplazador lateral.",
        caracteristicas: {
            capacidadCarga: "2000 kg",
            alturaElevacion: "4,5 m",
            torre: "Triple",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 24,
        marca: "Michigan",
        modelo: "ME25-30TII",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME25-30TII",
        descripcion: "Autoelevador de 2500 kg con elevación de 3 metros.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "3 m",
            torre: "Triple",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 25,
        marca: "Michigan",
        modelo: "ME25-45TII",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME25-45TII",
        descripcion: "Autoelevador de 2500 kg con torre triple de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "4,5 m",
            torre: "Triple",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 26,
        marca: "Michigan",
        modelo: "ME25-45TII D",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME25-45TII DUAL",
        descripcion: "Autoelevador DUAL de 2500 kg con torre triple y desplazador.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "4,5 m",
            torre: "Triple",
            desplazador: true,
            motorizacion: "Dual"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 27,
        marca: "Michigan",
        modelo: "ME25-60TII",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME25-60TII",
        descripcion: "Autoelevador de 2500 kg con torre triple de 6 metros.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "6 m",
            torre: "Triple",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 28,
        marca: "Michigan",
        modelo: "ME25-60TII D",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME25-60TII DUAL",
        descripcion: "Autoelevador DUAL de 2500 kg con elevación de 6 metros.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "6 m",
            torre: "Triple",
            desplazador: true,
            motorizacion: "Dual"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 29,
        marca: "Michigan",
        modelo: "ME30-45T",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME30-45T",
        descripcion: "Autoelevador de 3000 kg con torre triple de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "3000 kg",
            alturaElevacion: "4,5 m",
            torre: "Triple",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 30,
        marca: "Michigan",
        modelo: "ME30-45T D",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME30-45T DUAL",
        descripcion: "Autoelevador DUAL de 3000 kg con torre triple y desplazador.",
        caracteristicas: {
            capacidadCarga: "3000 kg",
            alturaElevacion: "4,5 m",
            torre: "Triple",
            desplazador: true,
            motorizacion: "Dual"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 31,
        marca: "Michigan",
        modelo: "ME30-60TII",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME30-60TII",
        descripcion: "Autoelevador de 3000 kg con torre triple de 6 metros.",
        caracteristicas: {
            capacidadCarga: "3000 kg",
            alturaElevacion: "6 m",
            torre: "Triple",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 32,
        marca: "Michigan",
        modelo: "ME30-60TII D",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME30-60TII DUAL",
        descripcion: "Autoelevador DUAL de 3000 kg con elevación de 6 metros.",
        caracteristicas: {
            capacidadCarga: "3000 kg",
            alturaElevacion: "6 m",
            torre: "Triple",
            desplazador: true,
            motorizacion: "Dual"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 33,
        marca: "Michigan",
        modelo: "ME3,8-45T",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME3,8-45T",
        descripcion: "Autoelevador de 3800 kg con torre triple y desplazador.",
        caracteristicas: {
            capacidadCarga: "3800 kg",
            alturaElevacion: "4,5 m",
            torre: "Triple",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 34,
        marca: "Michigan",
        modelo: "ME3,8-45T D",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME3,8-45T DUAL",
        descripcion: "Autoelevador DUAL de 3800 kg con torre triple de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "3800 kg",
            alturaElevacion: "4,5 m",
            torre: "Triple",
            desplazador: true,
            motorizacion: "Dual"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 35,
        marca: "Michigan",
        modelo: "ME70-30D",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME70-30D",
        descripcion: "Autoelevador de 7000 kg con elevación de 3 metros y desplazador.",
        caracteristicas: {
            capacidadCarga: "7000 kg",
            alturaElevacion: "3 m",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 36,
        marca: "Michigan",
        modelo: "ME70-45",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME70-45",
        descripcion: "Autoelevador de 7000 kg con elevación de 4,5 metros y desplazador.",
        caracteristicas: {
            capacidadCarga: "7000 kg",
            alturaElevacion: "4,5 m",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 37,
        marca: "Michigan",
        modelo: "ME100-30D",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME100-30D",
        descripcion: "Autoelevador de 10000 kg con elevación de 3 metros.",
        caracteristicas: {
            capacidadCarga: "10000 kg",
            alturaElevacion: "3 m",
            desplazador: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 38,
        marca: "Michigan",
        modelo: "ME160-30D",
        categoria: "autoelevadores",
        nombre: "Autoelevador ME160-30D",
        descripcion: "Autoelevador de 16000 kg con uñas de 2,4 metros y desplazador individual y paralelo.",
        caracteristicas: {
            capacidadCarga: "16000 kg",
            longitudUnas: "2,4 m",
            desplazador: "Individual y paralelo"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 39,
        marca: "Michigan",
        modelo: "ME35-45-2WD",
        categoria: "autoelevadores",
        nombre: "Autoelevador todo terreno ME35-45-2WD",
        descripcion: "Autoelevador todo terreno de 3500 kg con tracción 2WD.",
        caracteristicas: {
            capacidadCarga: "3500 kg",
            alturaElevacion: "4,5 m",
            traccion: "2WD",
            todoTerreno: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 40,
        marca: "Michigan",
        modelo: "ME35-45-4WD",
        categoria: "autoelevadores",
        nombre: "Autoelevador todo terreno ME35-45-4WD",
        descripcion: "Autoelevador todo terreno de 3500 kg con tracción 4WD.",
        caracteristicas: {
            capacidadCarga: "3500 kg",
            alturaElevacion: "4,5 m",
            traccion: "4WD",
            todoTerreno: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 41,
        marca: "Michigan",
        modelo: "T25-40",
        categoria: "autoelevadores",
        nombre: "Autoelevador todo terreno T25-40",
        descripcion: "Autoelevador articulado 4x4 de 2500 kg con estructura de protección ROP.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "4 m",
            traccion: "4x4",
            articulado: true,
            todoTerreno: true,
            proteccion: "ROP"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 42,
        marca: "Michigan",
        modelo: "T25-40C",
        categoria: "autoelevadores",
        nombre: "Autoelevador todo terreno T25-40C",
        descripcion: "Autoelevador articulado 4x4 de 2500 kg equipado con cabina.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "4 m",
            traccion: "4x4",
            articulado: true,
            todoTerreno: true,
            cabina: true
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - AUTOELEVADORES ELÉCTRICOS
    ======================================== */

    {
        id: 43,
        marca: "Michigan",
        modelo: "E15-30",
        categoria: "electricos",
        nombre: "Autoelevador eléctrico E15-30",
        descripcion: "Autoelevador eléctrico triciclo de 1500 kg con elevación de 3 metros.",
        caracteristicas: {
            capacidadCarga: "1500 kg",
            alturaElevacion: "3 m",
            bateria: "Ácido",
            configuracion: "Triciclo",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 44,
        marca: "Michigan",
        modelo: "E15-45",
        categoria: "electricos",
        nombre: "Autoelevador eléctrico E15-45",
        descripcion: "Autoelevador eléctrico triciclo de 1500 kg con elevación de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "1500 kg",
            alturaElevacion: "4,5 m",
            bateria: "Ácido",
            configuracion: "Triciclo",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 45,
        marca: "Michigan",
        modelo: "E18-45",
        categoria: "electricos",
        nombre: "Autoelevador eléctrico E18-45",
        descripcion: "Autoelevador eléctrico de 1800 kg con batería de ácido y elevación de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "1800 kg",
            alturaElevacion: "4,5 m",
            bateria: "Ácido",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 46,
        marca: "Michigan",
        modelo: "E25-45",
        categoria: "electricos",
        nombre: "Autoelevador eléctrico E25-45",
        descripcion: "Autoelevador eléctrico de 2500 kg con batería de litio y elevación de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "4,5 m",
            bateria: "Litio",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 47,
        marca: "Michigan",
        modelo: "E25-60",
        categoria: "electricos",
        nombre: "Autoelevador eléctrico E25-60",
        descripcion: "Autoelevador eléctrico de 2500 kg con batería de litio y elevación de 6 metros.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "6 m",
            bateria: "Litio",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 48,
        marca: "Michigan",
        modelo: "E30-45",
        categoria: "electricos",
        nombre: "Autoelevador eléctrico E30-45",
        descripcion: "Autoelevador eléctrico de 3000 kg con batería de litio y elevación de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "3000 kg",
            alturaElevacion: "4,5 m",
            bateria: "Litio",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 49,
        marca: "Michigan",
        modelo: "E30-60",
        categoria: "electricos",
        nombre: "Autoelevador eléctrico E30-60",
        descripcion: "Autoelevador eléctrico de 3000 kg con batería de litio y elevación de 6 metros.",
        caracteristicas: {
            capacidadCarga: "3000 kg",
            alturaElevacion: "6 m",
            bateria: "Litio",
            motorizacion: "Eléctrica"
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - RETROEXCAVADORAS
    ======================================== */

    {
        id: 50,
        marca: "Michigan",
        modelo: "101/25",
        categoria: "retroexcavadoras",
        nombre: "Retroexcavadora 101/25",
        descripcion: "Retroexcavadora de 96 HP con tracción 4WD y cabina climatizada.",
        caracteristicas: {
            potencia: "96 HP",
            motor: "Kirloska",
            traccion: "4WD",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 51,
        marca: "Michigan",
        modelo: "101/25II",
        categoria: "retroexcavadoras",
        nombre: "Retroexcavadora 101/25II",
        descripcion: "Retroexcavadora de 100 HP con motor Perkins, tracción 4WD y cabina climatizada.",
        caracteristicas: {
            potencia: "100 HP",
            motor: "Perkins",
            traccion: "4WD",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 52,
        marca: "Michigan",
        modelo: "100/LK",
        categoria: "retroexcavadoras",
        nombre: "Retroexcavadora 100/LK",
        descripcion: "Retroexcavadora de 100 HP con motor Weichai y tracción 4WD.",
        caracteristicas: {
            potencia: "100 HP",
            motor: "Weichai",
            traccion: "4WD",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 53,
        marca: "Michigan",
        modelo: "102/30HC",
        categoria: "retroexcavadoras",
        nombre: "Retroexcavadora 102/30HC",
        descripcion: "Retroexcavadora de 100 HP con motor Weichai y cabina climatizada.",
        caracteristicas: {
            potencia: "100 HP",
            motor: "Weichai",
            traccion: "4WD",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - MINICARGADORAS
    ======================================== */

    {
        id: 54,
        marca: "Michigan",
        modelo: "MP45III",
        categoria: "minicargadoras",
        nombre: "Minicargadora MP45III",
        descripcion: "Minicargadora de 50 HP con motor Xinchai y cabina sin aire acondicionado.",
        caracteristicas: {
            potencia: "50 HP",
            motor: "Xinchai",
            aireAcondicionado: false
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 55,
        marca: "Michigan",
        modelo: "MP36",
        categoria: "minicargadoras",
        nombre: "Minicargadora MP36",
        descripcion: "Minicargadora de 50 HP con motor Xinchai, joystick y cabina climatizada.",
        caracteristicas: {
            potencia: "50 HP",
            motor: "Xinchai",
            joystick: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 56,
        marca: "Michigan",
        modelo: "MP42",
        categoria: "minicargadoras",
        nombre: "Minicargadora MP42",
        descripcion: "Minicargadora de 60 HP con motor Kubota, joystick y aire acondicionado.",
        caracteristicas: {
            potencia: "60 HP",
            motor: "Kubota",
            joystick: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 57,
        marca: "Michigan",
        modelo: "MP55",
        categoria: "minicargadoras",
        nombre: "Minicargadora MP55",
        descripcion: "Minicargadora de 75 HP con motor Xinchai, joystick y aire acondicionado.",
        caracteristicas: {
            potencia: "75 HP",
            motor: "Xinchai",
            joystick: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 58,
        marca: "Michigan",
        modelo: "MP63",
        categoria: "minicargadoras",
        nombre: "Minicargadora MP63",
        descripcion: "Minicargadora de 85 HP con motor Kubota, joystick y cabina climatizada.",
        caracteristicas: {
            potencia: "85 HP",
            motor: "Kubota",
            joystick: true,
            aireAcondicionado: true
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - EXCAVADORAS
    ======================================== */

    {
        id: 59,
        marca: "Michigan",
        modelo: "ME40",
        categoria: "excavadoras",
        nombre: "Excavadora ME40",
        descripcion: "Excavadora de 3,8 toneladas con motor Kubota de 25 HP y orugas de caucho.",
        caracteristicas: {
            potencia: "25 HP",
            motor: "Kubota",
            peso: "3800 kg",
            rodado: "Orugas de caucho"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 60,
        marca: "Michigan",
        modelo: "ME60",
        categoria: "excavadoras",
        nombre: "Excavadora ME60",
        descripcion: "Excavadora sobre orugas de 6 toneladas con motor Weichai de 50 HP.",
        caracteristicas: {
            potencia: "50 HP",
            motor: "Weichai",
            peso: "6000 kg",
            rodado: "Orugas"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 61,
        marca: "Michigan",
        modelo: "ME80",
        categoria: "excavadoras",
        nombre: "Excavadora ME80",
        descripcion: "Excavadora sobre orugas de 7,5 toneladas con motor Weichai de 60 HP.",
        caracteristicas: {
            potencia: "60 HP",
            motor: "Weichai",
            peso: "7500 kg",
            rodado: "Orugas"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 62,
        marca: "Michigan",
        modelo: "ME150",
        categoria: "excavadoras",
        nombre: "Excavadora ME150",
        descripcion: "Excavadora sobre orugas de 13,5 toneladas con motor Cummins de 100 HP.",
        caracteristicas: {
            potencia: "100 HP",
            motor: "Cummins",
            peso: "13500 kg",
            rodado: "Orugas"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 63,
        marca: "Michigan",
        modelo: "ME220W",
        categoria: "excavadoras",
        nombre: "Excavadora ME220W",
        descripcion: "Excavadora sobre orugas de 21 toneladas con motor Weichai de 150 HP.",
        caracteristicas: {
            potencia: "150 HP",
            motor: "Weichai",
            peso: "21000 kg",
            rodado: "Orugas"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 64,
        marca: "Michigan",
        modelo: "ME220.1",
        categoria: "excavadoras",
        nombre: "Excavadora ME220.1",
        descripcion: "Excavadora sobre orugas de 22 toneladas con motor Cummins de 150 HP.",
        caracteristicas: {
            potencia: "150 HP",
            motor: "Cummins",
            peso: "22000 kg",
            rodado: "Orugas"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 65,
        marca: "Michigan",
        modelo: "ME350",
        categoria: "excavadoras",
        nombre: "Excavadora ME350",
        descripcion: "Excavadora sobre orugas de 33 toneladas con motor Isuzu Tier III de 284 HP.",
        caracteristicas: {
            potencia: "284 HP",
            motor: "Isuzu",
            peso: "33000 kg",
            rodado: "Orugas",
            emisiones: "Tier III"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 66,
        marca: "Michigan",
        modelo: "MEN7",
        categoria: "excavadoras",
        nombre: "Excavadora MEN7",
        descripcion: "Excavadora sobre neumáticos de 7 toneladas con tracción 4x4 y motor Xinchai.",
        caracteristicas: {
            potencia: "67 HP",
            motor: "Xinchai",
            peso: "7000 kg",
            rodado: "Neumáticos",
            traccion: "4x4"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 67,
        marca: "Michigan",
        modelo: "MEN10",
        categoria: "excavadoras",
        nombre: "Excavadora MEN10",
        descripcion: "Excavadora sobre neumáticos de 10 toneladas con tracción 4x4 y motor Yuchai.",
        caracteristicas: {
            potencia: "100 HP",
            motor: "Yuchai",
            peso: "10000 kg",
            rodado: "Neumáticos",
            traccion: "4x4"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - MOTONIVELADORAS
    ======================================== */

    {
        id: 68,
        marca: "Michigan",
        modelo: "HD170M",
        categoria: "motoniveladoras",
        nombre: "Motoniveladora HD170M",
        descripcion: "Motoniveladora de 15 toneladas con motor Cummins de 170 HP, ripper y cabina climatizada.",
        caracteristicas: {
            potencia: "170 HP",
            motor: "Cummins",
            peso: "15000 kg",
            ripper: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 69,
        marca: "Michigan",
        modelo: "HD180M",
        categoria: "motoniveladoras",
        nombre: "Motoniveladora HD180M",
        descripcion: "Motoniveladora de 15 toneladas con motor Cummins de 180 HP, ripper y cabina climatizada.",
        caracteristicas: {
            potencia: "180 HP",
            motor: "Cummins",
            peso: "15000 kg",
            ripper: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 70,
        marca: "Michigan",
        modelo: "HD220M",
        categoria: "motoniveladoras",
        nombre: "Motoniveladora HD220M",
        descripcion: "Motoniveladora de 18 toneladas con motor Cummins de 220 HP, ripper y cabina climatizada.",
        caracteristicas: {
            potencia: "220 HP",
            motor: "Cummins",
            peso: "18000 kg",
            ripper: true,
            aireAcondicionado: true
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - COMPACTADORES
    ======================================== */

    {
        id: 71,
        marca: "Michigan",
        modelo: "MEC12",
        categoria: "compactadores",
        nombre: "Compactador MEC12",
        descripcion: "Compactador mecánico de 12 toneladas con pata de cabra y motor Yuchai de 115 HP.",
        caracteristicas: {
            potencia: "115 HP",
            motor: "Yuchai",
            peso: "12000 kg",
            tipo: "Mecánico",
            pataDeCabra: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 72,
        marca: "Michigan",
        modelo: "HID12",
        categoria: "compactadores",
        nombre: "Compactador HID12",
        descripcion: "Compactador hidráulico de 12 toneladas con pata de cabra, doble tracción y motor Cummins.",
        caracteristicas: {
            potencia: "150 HP",
            motor: "Cummins",
            peso: "12000 kg",
            tipo: "Hidráulico",
            traccion: "Doble",
            pataDeCabra: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 73,
        marca: "Michigan",
        modelo: "MEC14",
        categoria: "compactadores",
        nombre: "Compactador MEC14",
        descripcion: "Compactador mecánico de 14 toneladas con pata de cabra y motor Weichai de 130 HP.",
        caracteristicas: {
            potencia: "130 HP",
            motor: "Weichai",
            peso: "14000 kg",
            tipo: "Mecánico",
            pataDeCabra: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - TOPADORAS
    ======================================== */

    {
        id: 74,
        marca: "Michigan",
        modelo: "MD18",
        categoria: "topadoras",
        nombre: "Topadora MD18",
        descripcion: "Topadora sobre orugas de 18 toneladas con motor Weichai de 170 HP y tres ripper.",
        caracteristicas: {
            potencia: "170 HP",
            motor: "Weichai",
            peso: "18000 kg",
            rodado: "Orugas",
            cantidadRipper: 3
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 75,
        marca: "Michigan",
        modelo: "MD23",
        categoria: "topadoras",
        nombre: "Topadora MD23",
        descripcion: "Topadora sobre orugas de 23 toneladas con motor Weichai de 240 HP y un ripper.",
        caracteristicas: {
            potencia: "240 HP",
            motor: "Weichai",
            peso: "23000 kg",
            rodado: "Orugas",
            cantidadRipper: 1
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - MANIPULADORES TELESCÓPICOS
    ======================================== */

    {
        id: 76,
        marca: "Michigan",
        modelo: "TH3-7",
        categoria: "manipuladores",
        nombre: "Manipulador telescópico TH3-7",
        descripcion: "Manipulador telescópico con capacidad de carga de 3000 kg y alcance de elevación de 7 metros.",
        caracteristicas: {
            potencia: "95 HP (motor Yuchai)",
            motor: "Yuchai o Weichai",
            capacidadCarga: "3000 kg",
            alturaElevacion: "7 m"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - VOLQUETES
    ======================================== */

    {
        id: 77,
        marca: "Michigan",
        modelo: "D15GM",
        categoria: "volquetes",
        nombre: "Volquete giratorio D15GM",
        descripcion: "Volquete giratorio de 40 HP para trabajos de movimiento de materiales.",
        caracteristicas: {
            potencia: "40 HP",
            tipo: "Giratorio"
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - LÍNEA FORESTAL
    ======================================== */

    {
        id: 78,
        marca: "Michigan",
        modelo: "PR45",
        categoria: "forestal",
        nombre: "Portarrollos PR45",
        descripcion: "Portarrollos de 60 HP con capacidad de carga de 1500 kg, equipado con balde y pinza.",
        caracteristicas: {
            potencia: "60 HP",
            capacidadCarga: "1500 kg",
            accesorios: "Balde y pinza"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 79,
        marca: "Michigan",
        modelo: "PT50",
        categoria: "forestal",
        nombre: "Portatroncos PT50",
        descripcion: "Portatroncos 3 en 1 de 80 HP, equipado con pinza, balde, uñas y cabina climatizada.",
        caracteristicas: {
            potencia: "80 HP",
            capacidadCarga: "1500 kg aprox.",
            accesorios: "Pinza, balde y uñas",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 80,
        marca: "Michigan",
        modelo: "PT55",
        categoria: "forestal",
        nombre: "Portatroncos PT55",
        descripcion: "Portatroncos 3 en 1 de 100 HP con capacidad de carga aproximada de 2000 kg.",
        caracteristicas: {
            potencia: "100 HP",
            capacidadCarga: "2000 kg aprox.",
            accesorios: "Pinza, balde y uñas",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 81,
        marca: "Michigan",
        modelo: "PT75",
        categoria: "forestal",
        nombre: "Portatroncos PT75",
        descripcion: "Portatroncos 3 en 1 de 125 HP con capacidad de carga aproximada de 3000 kg.",
        caracteristicas: {
            potencia: "125 HP",
            capacidadCarga: "3000 kg aprox.",
            accesorios: "Pinza, balde y uñas",
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 82,
        marca: "Michigan",
        modelo: "PT95",
        categoria: "forestal",
        nombre: "Portatroncos PT95",
        descripcion: "Portatroncos 3 en 1 de 220 HP con capacidad de carga aproximada de 5000 kg y cabina climatizada.",
        caracteristicas: {
            potencia: "220 HP",
            capacidadCarga: "5000 kg aprox.",
            accesorios: "Pinza, balde y uñas",
            aireAcondicionado: true
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - APILADORES
    ======================================== */

    {
        id: 83,
        marca: "Michigan",
        modelo: "15-30",
        categoria: "apiladores",
        nombre: "Apilador eléctrico 15-30",
        descripcion: "Apilador eléctrico caminante de 1500 kg con elevación de 3 metros.",
        caracteristicas: {
            capacidadCarga: "1500 kg",
            alturaElevacion: "3 m",
            bateria: "Ácido",
            tipo: "Caminante",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 84,
        marca: "Michigan",
        modelo: "15-45",
        categoria: "apiladores",
        nombre: "Apilador eléctrico 15-45",
        descripcion: "Apilador eléctrico caminante de 1500 kg con elevación de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "1500 kg",
            alturaElevacion: "4,5 m",
            bateria: "Ácido",
            tipo: "Caminante",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 85,
        marca: "Michigan",
        modelo: "20-45",
        categoria: "apiladores",
        nombre: "Apilador eléctrico caminante 20-45",
        descripcion: "Apilador eléctrico caminante de 2000 kg con elevación de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "2000 kg",
            alturaElevacion: "4,5 m",
            bateria: "Ácido",
            tipo: "Caminante",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 86,
        marca: "Michigan",
        modelo: "20-45",
        categoria: "apiladores",
        nombre: "Apilador eléctrico 20-45 con plataforma",
        descripcion: "Apilador eléctrico de 2000 kg con plataforma para el operador y elevación de 4,5 metros.",
        caracteristicas: {
            capacidadCarga: "2000 kg",
            alturaElevacion: "4,5 m",
            bateria: "Ácido",
            tipo: "Montado con plataforma",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - TRANSPALETAS
    ======================================== */

    {
        id: 87,
        marca: "Michigan",
        modelo: "E15-200",
        categoria: "transpaletas",
        nombre: "Transpaleta eléctrica E15-200",
        descripcion: "Transpaleta eléctrica caminante de 1500 kg con batería de litio.",
        caracteristicas: {
            capacidadCarga: "1500 kg",
            alturaElevacion: "200 mm",
            bateria: "Litio",
            tipo: "Caminante",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 88,
        marca: "Michigan",
        modelo: "E20-200",
        categoria: "transpaletas",
        nombre: "Transpaleta eléctrica E20-200",
        descripcion: "Transpaleta eléctrica caminante de 2000 kg con batería de litio.",
        caracteristicas: {
            capacidadCarga: "2000 kg",
            alturaElevacion: "200 mm",
            bateria: "Litio",
            tipo: "Caminante",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 89,
        marca: "Michigan",
        modelo: "M20-200",
        categoria: "transpaletas",
        nombre: "Transpaleta manual M20-200",
        descripcion: "Transpaleta manual con capacidad de carga de 2000 kg.",
        caracteristicas: {
            capacidadCarga: "2000 kg",
            alturaElevacion: "200 mm",
            tipo: "Manual"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 90,
        marca: "Michigan",
        modelo: "M25-200",
        categoria: "transpaletas",
        nombre: "Transpaleta manual M25-200",
        descripcion: "Transpaleta manual con capacidad de carga de 2500 kg.",
        caracteristicas: {
            capacidadCarga: "2500 kg",
            alturaElevacion: "200 mm",
            tipo: "Manual"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - MESAS ELEVADORAS
    ======================================== */

    {
        id: 91,
        marca: "Michigan",
        modelo: "MS750",
        categoria: "mesas-elevadoras",
        nombre: "Mesa elevadora manual MS750",
        descripcion: "Mesa elevadora manual de 750 kg con elevación de 1 metro.",
        caracteristicas: {
            capacidadCarga: "750 kg",
            alturaElevacion: "1 m",
            tipo: "Manual"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - PLATAFORMAS DE ELEVACIÓN
    ======================================== */

    {
        id: 92,
        marca: "Michigan",
        modelo: "EET8",
        categoria: "plataformas",
        nombre: "Plataforma eléctrica de tijera EET8",
        descripcion: "Plataforma elevadora eléctrica de tijera de 8 metros con batería de ácido.",
        caracteristicas: {
            alturaElevacion: "8 m",
            bateria: "Ácido",
            tipo: "Tijera",
            motorizacion: "Eléctrica"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 93,
        marca: "Michigan",
        modelo: "EET14",
        categoria: "plataformas",
        nombre: "Plataforma eléctrica de tijera EET14",
        descripcion: "Plataforma elevadora eléctrica de tijera de 14 metros con batería de ácido.",
        caracteristicas: {
            alturaElevacion: "14 m",
            bateria: "Ácido",
            tipo: "Tijera",
            motorizacion: "Eléctrica"
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       MICHIGAN - ACCESORIOS
    ======================================== */

    {
        id: 94,
        marca: "Michigan",
        modelo: "P. TRONCO IV",
        categoria: "accesorios",
        nombre: "Portatroncos R45 IV Plus",
        descripcion: "Accesorio portatroncos para pala cargadora Michigan R45 IV Plus.",
        caracteristicas: {
            tipo: "Portatroncos",
            compatibilidad: "R45 IV Plus"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 95,
        marca: "Michigan",
        modelo: "PINCHE IV",
        categoria: "accesorios",
        nombre: "Pinche portarrollos R45 IV Plus",
        descripcion: "Pinche de tres púas para el manejo de rollos.",
        caracteristicas: {
            tipo: "Portarrollos",
            cantidadPuas: 3,
            compatibilidad: "R45 IV Plus"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 96,
        marca: "Michigan",
        modelo: "P. PALET IV",
        categoria: "accesorios",
        nombre: "Portapalets R45 IV Plus",
        descripcion: "Accesorio para la elevación y movimiento de palets.",
        caracteristicas: {
            tipo: "Portapalets",
            compatibilidad: "R45 IV Plus"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 97,
        marca: "Michigan",
        modelo: "P. P. FARDO II",
        categoria: "accesorios",
        nombre: "Pinza portafardos R45 II",
        descripcion: "Pinza portafardos fija con brazo lateral.",
        caracteristicas: {
            tipo: "Portafardos",
            configuracion: "Brazo lateral fijo",
            compatibilidad: "R45 II"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 98,
        marca: "Michigan",
        modelo: "PINCHE II",
        categoria: "accesorios",
        nombre: "Pinche portarrollos R45 II Plus",
        descripcion: "Pinche de tres púas para el manejo de rollos.",
        caracteristicas: {
            tipo: "Portarrollos",
            cantidadPuas: 3,
            compatibilidad: "R45 II Plus"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 99,
        marca: "Michigan",
        modelo: "P. PALET II",
        categoria: "accesorios",
        nombre: "Portapalets R45 II Plus",
        descripcion: "Accesorio para la elevación y movimiento de palets.",
        caracteristicas: {
            tipo: "Portapalets",
            compatibilidad: "R45 II Plus"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 100,
        marca: "Michigan",
        modelo: "P. TRONCO 50",
        categoria: "accesorios",
        nombre: "Portatroncos M50HD+",
        descripcion: "Accesorio portatroncos para pala cargadora Michigan M50HD+.",
        caracteristicas: {
            tipo: "Portatroncos",
            compatibilidad: "M50HD+"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 101,
        marca: "Michigan",
        modelo: "P. PALET 50",
        categoria: "accesorios",
        nombre: "Portapalets M50HD+",
        descripcion: "Accesorio portapalets para pala cargadora Michigan M50HD+.",
        caracteristicas: {
            tipo: "Portapalets",
            compatibilidad: "M50HD+"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 102,
        marca: "Michigan",
        modelo: "P. TRONCO 55",
        categoria: "accesorios",
        nombre: "Portatroncos M55HD+",
        descripcion: "Accesorio portatroncos para pala cargadora Michigan M55HD+.",
        caracteristicas: {
            tipo: "Portatroncos",
            compatibilidad: "M55HD+"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 103,
        marca: "Michigan",
        modelo: "P. PALET 55",
        categoria: "accesorios",
        nombre: "Portapalets M55HD+",
        descripcion: "Accesorio portapalets para pala cargadora Michigan M55HD+.",
        caracteristicas: {
            tipo: "Portapalets",
            compatibilidad: "M55HD+"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 104,
        marca: "Michigan",
        modelo: "P. TRONCO 75",
        categoria: "accesorios",
        nombre: "Portatroncos M75HDII F",
        descripcion: "Accesorio portatroncos para pala cargadora Michigan M75HDII F.",
        caracteristicas: {
            tipo: "Portatroncos",
            compatibilidad: "M75HDII F"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 105,
        marca: "Michigan",
        modelo: "P. PALET 75",
        categoria: "accesorios",
        nombre: "Portapalets M75HDII F",
        descripcion: "Accesorio portapalets para pala cargadora Michigan M75HDII F.",
        caracteristicas: {
            tipo: "Portapalets",
            compatibilidad: "M75HDII F"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 106,
        marca: "Michigan",
        modelo: "P. TRONCO 95",
        categoria: "accesorios",
        nombre: "Portatroncos M95HDII+",
        descripcion: "Accesorio portatroncos para pala cargadora Michigan M95HDII+.",
        caracteristicas: {
            tipo: "Portatroncos",
            compatibilidad: "M95HDII+"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 107,
        marca: "Michigan",
        modelo: "P. PALET 95",
        categoria: "accesorios",
        nombre: "Portapalets M95HDII",
        descripcion: "Accesorio portapalets para pala cargadora Michigan M95HDII.",
        caracteristicas: {
            tipo: "Portapalets",
            compatibilidad: "M95HDII"
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - TRACTORES LÍNEA KA
    ======================================== */

    {
        id: 108,
        marca: "Hanomag",
        modelo: "KA 254",
        categoria: "tractores",
        nombre: "Tractor KA 254",
        descripcion: "Tractor agrícola de 25 HP con doble tracción.",
        caracteristicas: {
            potencia: "25 HP",
            traccion: "4WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 109,
        marca: "Hanomag",
        modelo: "KA 304",
        categoria: "tractores",
        nombre: "Tractor KA 304",
        descripcion: "Tractor agrícola de 30 HP con doble tracción.",
        caracteristicas: {
            potencia: "30 HP",
            traccion: "4WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 110,
        marca: "Hanomag",
        modelo: "KA 504",
        categoria: "tractores",
        nombre: "Tractor KA 504",
        descripcion: "Tractor agrícola de 50 HP con doble tracción.",
        caracteristicas: {
            potencia: "50 HP",
            traccion: "4WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - TRACTORES LÍNEA STARK
    ======================================== */

    {
        id: 111,
        marca: "Hanomag",
        modelo: "STARK PARK2",
        categoria: "tractores",
        nombre: "Tractor STARK PARK2",
        descripcion: "Tractor parquero de 25 HP con tracción simple, orientado al mantenimiento de espacios verdes.",
        caracteristicas: {
            potencia: "25 HP",
            traccion: "2WD",
            tipo: "Parquero"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 112,
        marca: "Hanomag",
        modelo: "STARK AGR2",
        categoria: "tractores",
        nombre: "Tractor STARK AGR2",
        descripcion: "Tractor agrícola de 25 HP con tracción simple.",
        caracteristicas: {
            potencia: "25 HP",
            traccion: "2WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 113,
        marca: "Hanomag",
        modelo: "STARK AGR4",
        categoria: "tractores",
        nombre: "Tractor STARK AGR4",
        descripcion: "Tractor agrícola de 25 HP con doble tracción.",
        caracteristicas: {
            potencia: "25 HP",
            traccion: "4WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 114,
        marca: "Hanomag",
        modelo: "STARK 300A",
        categoria: "tractores",
        nombre: "Tractor STARK 300A",
        descripcion: "Tractor agrícola de 25 HP con tracción simple.",
        caracteristicas: {
            potencia: "25 HP",
            traccion: "2WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 115,
        marca: "Hanomag",
        modelo: "STARK 300P",
        categoria: "tractores",
        nombre: "Tractor STARK 300P",
        descripcion: "Tractor parquero de 25 HP con tracción simple.",
        caracteristicas: {
            potencia: "25 HP",
            traccion: "2WD",
            tipo: "Parquero"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 116,
        marca: "Hanomag",
        modelo: "STARK 304A",
        categoria: "tractores",
        nombre: "Tractor STARK 304A",
        descripcion: "Tractor agrícola de 25 HP con doble tracción.",
        caracteristicas: {
            potencia: "25 HP",
            traccion: "4WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 117,
        marca: "Hanomag",
        modelo: "STARK 304CA",
        categoria: "tractores",
        nombre: "Tractor STARK 304CA",
        descripcion: "Tractor agrícola de 25 HP con doble tracción y cabina sin aire acondicionado.",
        caracteristicas: {
            potencia: "25 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            cabina: true,
            aireAcondicionado: false
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - TRACTORES STARK 50 A 100 HP
    ======================================== */

    {
        id: 118,
        marca: "Hanomag",
        modelo: "STARK 500/2A",
        categoria: "tractores",
        nombre: "Tractor STARK 500/2A",
        descripcion: "Tractor agrícola de 50 HP con tracción simple.",
        caracteristicas: {
            potencia: "50 HP",
            traccion: "2WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 119,
        marca: "Hanomag",
        modelo: "STARK 500/2CA",
        categoria: "tractores",
        nombre: "Tractor STARK 500/2CA",
        descripcion: "Tractor agrícola de 50 HP con tracción simple y cabina climatizada.",
        caracteristicas: {
            potencia: "50 HP",
            traccion: "2WD",
            tipo: "Agrícola",
            cabina: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 120,
        marca: "Hanomag",
        modelo: "STARK 500/2P",
        categoria: "tractores",
        nombre: "Tractor STARK 500/2P",
        descripcion: "Tractor parquero de 50 HP con tracción simple.",
        caracteristicas: {
            potencia: "50 HP",
            traccion: "2WD",
            tipo: "Parquero"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 121,
        marca: "Hanomag",
        modelo: "STARK FR500/4",
        categoria: "tractores",
        nombre: "Tractor STARK FR500/4",
        descripcion: "Tractor frutero de 50 HP con doble tracción y estructura de protección ROPS.",
        caracteristicas: {
            potencia: "50 HP",
            traccion: "4WD",
            tipo: "Frutero",
            proteccion: "ROPS"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 122,
        marca: "Hanomag",
        modelo: "STARK 500/4A",
        categoria: "tractores",
        nombre: "Tractor STARK 500/4A",
        descripcion: "Tractor agrícola de 50 HP con doble tracción y estructura de protección ROPS.",
        caracteristicas: {
            potencia: "50 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            proteccion: "ROPS"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 123,
        marca: "Hanomag",
        modelo: "STARK 500/4CA",
        categoria: "tractores",
        nombre: "Tractor STARK 500/4CA",
        descripcion: "Tractor agrícola de 50 HP con doble tracción y cabina con aire acondicionado.",
        caracteristicas: {
            potencia: "50 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            cabina: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 124,
        marca: "Hanomag",
        modelo: "STARK 800/4A",
        categoria: "tractores",
        nombre: "Tractor STARK 800/4A",
        descripcion: "Tractor agrícola de 80 HP con doble tracción y estructura de protección ROPS.",
        caracteristicas: {
            potencia: "80 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            proteccion: "ROPS"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 125,
        marca: "Hanomag",
        modelo: "STARK 800/4CA",
        categoria: "tractores",
        nombre: "Tractor STARK 800/4CA",
        descripcion: "Tractor agrícola de 80 HP con doble tracción y cabina climatizada.",
        caracteristicas: {
            potencia: "80 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            cabina: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 126,
        marca: "Hanomag",
        modelo: "STARK 1000/4CA",
        categoria: "tractores",
        nombre: "Tractor STARK 1000/4CA",
        descripcion: "Tractor de 100 HP con doble tracción y cabina con aire acondicionado.",
        caracteristicas: {
            potencia: "100 HP",
            traccion: "4WD",
            cabina: true,
            aireAcondicionado: true
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - TRACTORES DE ALTA POTENCIA
    ======================================== */

    {
        id: 127,
        marca: "Hanomag",
        modelo: "STARK 1400/4CA",
        categoria: "tractores",
        nombre: "Tractor STARK 1400/4CA",
        descripcion: "Tractor de 140 HP con doble tracción y cabina climatizada.",
        caracteristicas: {
            potencia: "140 HP",
            traccion: "4WD",
            cabina: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 128,
        marca: "Hanomag",
        modelo: "STARK 1800/4CA",
        categoria: "tractores",
        nombre: "Tractor STARK 1800/4CA",
        descripcion: "Tractor de 180 HP con doble tracción y cabina.",
        caracteristicas: {
            potencia: "180 HP",
            traccion: "4WD",
            cabina: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 129,
        marca: "Hanomag",
        modelo: "STARK 2600/4CA",
        categoria: "tractores",
        nombre: "Tractor STARK 2600/4CA",
        descripcion: "Tractor de 260 HP con doble tracción, cabina y sistema hidráulico de circuito cerrado.",
        caracteristicas: {
            potencia: "260 HP",
            traccion: "4WD",
            cabina: true,
            bombaHidraulica: "Dual de pistones",
            circuitoHidraulico: "Cerrado"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - TRACTORES ESPECIALES
    ======================================== */

    {
        id: 130,
        marca: "Hanomag",
        modelo: "STARK HZ754",
        categoria: "tractores",
        nombre: "Tractor articulado STARK HZ754",
        descripcion: "Tractor articulado isodiamétrico de 70 HP con doble tracción.",
        caracteristicas: {
            potencia: "70 HP",
            traccion: "4WD",
            articulado: true,
            rodado: "Isodiamétrico"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 131,
        marca: "Hanomag",
        modelo: "FR65",
        categoria: "tractores",
        nombre: "Tractor frutero FR65",
        descripcion: "Tractor agrícola frutero de 60 HP con doble tracción y marcha ultralenta.",
        caracteristicas: {
            potencia: "60 HP",
            traccion: "4WD",
            tipo: "Frutero",
            ultraLenta: true
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - TRACTORES LÍNEA TF Y TR
    ======================================== */

    {
        id: 132,
        marca: "Hanomag",
        modelo: "TF704",
        categoria: "tractores",
        nombre: "Tractor frutero TF704",
        descripcion: "Tractor frutero especial de 70 HP con doble tracción y marcha ultralenta.",
        caracteristicas: {
            potencia: "70 HP",
            traccion: "4WD",
            tipo: "Frutero",
            ultraLenta: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 133,
        marca: "Hanomag",
        modelo: "TR45",
        categoria: "tractores",
        nombre: "Tractor TR45",
        descripcion: "Tractor agrícola de 40 HP con doble tracción.",
        caracteristicas: {
            potencia: "40 HP",
            traccion: "4WD",
            tipo: "Agrícola"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 134,
        marca: "Hanomag",
        modelo: "TR80",
        categoria: "tractores",
        nombre: "Tractor TR80",
        descripcion: "Tractor agrícola de 80 HP con tracción simple y estructura de protección ROPS.",
        caracteristicas: {
            potencia: "80 HP",
            traccion: "2WD",
            tipo: "Agrícola",
            proteccion: "ROPS"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 135,
        marca: "Hanomag",
        modelo: "TR85",
        categoria: "tractores",
        nombre: "Tractor TR85",
        descripcion: "Tractor agrícola de 80 HP con doble tracción y estructura de protección ROPS.",
        caracteristicas: {
            potencia: "80 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            proteccion: "ROPS"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 136,
        marca: "Hanomag",
        modelo: "TR115",
        categoria: "tractores",
        nombre: "Tractor TR115",
        descripcion: "Tractor agrícola de 100 HP con doble tracción y estructura de protección ROPS.",
        caracteristicas: {
            potencia: "100 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            proteccion: "ROPS"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 137,
        marca: "Hanomag",
        modelo: "TR115CA",
        categoria: "tractores",
        nombre: "Tractor TR115CA",
        descripcion: "Tractor agrícola de 100 HP con doble tracción y cabina climatizada.",
        caracteristicas: {
            potencia: "100 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            cabina: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 138,
        marca: "Hanomag",
        modelo: "TR145CA",
        categoria: "tractores",
        nombre: "Tractor TR145CA",
        descripcion: "Tractor agrícola de 130 HP con doble tracción y cabina con aire acondicionado.",
        caracteristicas: {
            potencia: "130 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            cabina: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 139,
        marca: "Hanomag",
        modelo: "TR145CA D",
        categoria: "tractores",
        nombre: "Tractor TR145CA Dual",
        descripcion: "Tractor agrícola de 130 HP con doble tracción, configuración Dual y cabina climatizada.",
        caracteristicas: {
            potencia: "130 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            configuracion: "Dual",
            cabina: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 140,
        marca: "Hanomag",
        modelo: "TR175CA",
        categoria: "tractores",
        nombre: "Tractor TR175CA",
        descripcion: "Tractor agrícola de 160 HP con doble tracción y cabina climatizada.",
        caracteristicas: {
            potencia: "160 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            cabina: true,
            aireAcondicionado: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 141,
        marca: "Hanomag",
        modelo: "TR195CA",
        categoria: "tractores",
        nombre: "Tractor TR195CA Dual",
        descripcion: "Tractor agrícola de 180 HP con doble tracción, configuración Dual y cabina climatizada.",
        caracteristicas: {
            potencia: "180 HP",
            traccion: "4WD",
            tipo: "Agrícola",
            configuracion: "Dual",
            cabina: true,
            aireAcondicionado: true
        },

        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - IMPLEMENTOS AGRÍCOLAS
    ======================================== */

    {
        id: 142,
        marca: "Hanomag",
        modelo: "DESM 1,5",
        categoria: "implementos",
        nombre: "Cespera DESM 1,5",
        descripcion: "Cespera de 1,5 metros con cuatro ruedas y enganche de tres puntos.",
        caracteristicas: {
            anchoTrabajo: "1,5 m",
            cantidadRuedas: 4,
            enganche: "Tres puntos"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 143,
        marca: "Hanomag",
        modelo: "DESM 1,5I",
        categoria: "implementos",
        nombre: "Cespera invertida DESM 1,5I",
        descripcion: "Cespera invertida de 1,5 metros con cuatro ruedas y enganche de tres puntos.",
        caracteristicas: {
            anchoTrabajo: "1,5 m",
            cantidadRuedas: 4,
            enganche: "Tres puntos",
            tipo: "Invertida"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 144,
        marca: "Hanomag",
        modelo: "DESM 1,7",
        categoria: "implementos",
        nombre: "Cespera DESM 1,7",
        descripcion: "Cespera de 1,7 metros con una rueda y enganche de tres puntos.",
        caracteristicas: {
            anchoTrabajo: "1,7 m",
            cantidadRuedas: 1,
            enganche: "Tres puntos"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - PALAS CARGADORAS
    ======================================== */

    {
        id: 145,
        marca: "Hanomag",
        modelo: "H104",
        categoria: "palas",
        nombre: "Pala cargadora H104",
        descripcion: "Pala cargadora de 40 HP con capacidad de carga de 1000 kg y protección ROPS.",
        caracteristicas: {
            potencia: "40 HP",
            capacidadBalde: "0,50 m³ aprox.",
            capacidadCarga: "1000 kg",
            proteccion: "ROPS"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 146,
        marca: "Hanomag",
        modelo: "H104C",
        categoria: "palas",
        nombre: "Pala cargadora H104C",
        descripcion: "Pala cargadora de 40 HP con capacidad de carga de 1000 kg y cabina sin aire acondicionado.",
        caracteristicas: {
            potencia: "40 HP",
            capacidadBalde: "0,50 m³ aprox.",
            capacidadCarga: "1000 kg",
            cabina: true,
            aireAcondicionado: false
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - ELEVADORES ARTICULADOS
    ======================================== */

    {
        id: 147,
        marca: "Hanomag",
        modelo: "E143",
        categoria: "autoelevadores",
        nombre: "Elevador articulado E143",
        descripcion: "Elevador articulado de 40 HP con doble tracción, capacidad de 2000 kg y elevación de 4 metros.",
        caracteristicas: {
            potencia: "40 HP",
            traccion: "4WD",
            capacidadCarga: "2000 kg",
            alturaElevacion: "4 m",
            articulado: true,
            desplazador: true,
            cabina: true,
            aireAcondicionado: false
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 148,
        marca: "Hanomag",
        modelo: "E100/4 II",
        categoria: "autoelevadores",
        nombre: "Elevador articulado E100/4 II",
        descripcion: "Elevador articulado todo terreno con doble tracción, capacidad de 2500 kg y elevación de 4 metros.",
        caracteristicas: {
            traccion: "4WD",
            capacidadCarga: "2500 kg",
            alturaElevacion: "4 m",
            articulado: true,
            todoTerreno: true,
            proteccion: "ROPS"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 149,
        marca: "Hanomag",
        modelo: "E100/4C II",
        categoria: "autoelevadores",
        nombre: "Elevador articulado E100/4C II",
        descripcion: "Elevador articulado todo terreno con cabina, capacidad de 2500 kg y elevación de 4 metros.",
        caracteristicas: {
            traccion: "4WD",
            capacidadCarga: "2500 kg",
            alturaElevacion: "4 m",
            articulado: true,
            todoTerreno: true,
            cabina: true
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - EXCAVADORAS BURGER
    ======================================== */

    {
        id: 150,
        marca: "Hanomag",
        modelo: "BURGER K10",
        categoria: "excavadoras",
        nombre: "Excavadora BURGER K10",
        descripcion: "Excavadora compacta de 1000 kg con joystick hidráulico y motor COOP.",
        caracteristicas: {
            peso: "1000 kg",
            motor: "COOP",
            joystick: "Hidráulico"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 151,
        marca: "Hanomag",
        modelo: "BURGER K15",
        categoria: "excavadoras",
        nombre: "Excavadora BURGER K15",
        descripcion: "Excavadora compacta de 1200 kg con motor diésel COOP de 10 HP.",
        caracteristicas: {
            peso: "1200 kg",
            potencia: "10 HP",
            motor: "COOP",
            combustible: "Diésel"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 152,
        marca: "Hanomag",
        modelo: "BURGER K20",
        categoria: "excavadoras",
        nombre: "Excavadora BURGER K20",
        descripcion: "Excavadora compacta de 1800 kg con motor Laidong de 18 kW.",
        caracteristicas: {
            peso: "1800 kg",
            potencia: "18 kW",
            motor: "Laidong"
        },
        imagen: "",
        fichaTecnica: ""
    },

    {
        id: 153,
        marca: "Hanomag",
        modelo: "BURGER K30",
        categoria: "excavadoras",
        nombre: "Excavadora BURGER K30",
        descripcion: "Excavadora compacta de 2700 kg con motor Shanchai.",
        caracteristicas: {
            peso: "2700 kg",
            motor: "Shanchai"
        },
        imagen: "",
        fichaTecnica: ""
    },

    /* ========================================
       HANOMAG - MINI PALA ESPECIAL
    ======================================== */

    {
        id: 154,
        marca: "Hanomag",
        modelo: "VOGEL 10",
        categoria: "palas",
        nombre: "Mini pala VOGEL 10",
        descripcion: "Mini pala especial con balde de 0,15 metros cúbicos.",
        caracteristicas: {
            capacidadBalde: "0,15 m³",
            tipo: "Mini pala especial"
        },
        imagen: "",
        fichaTecnica: ""
    }

];

