const productos = [
    {
        "id": 1,
        "marca": "Michigan",
        "modelo": "R40 CII",
        "categoria": "palas",
        "nombre": "Pala cargadora R40 CII",
        "descripcion": "Pala forrajera de 56 HP, motor Xinchai y cabina sin aire acondicionado.",
        "caracteristicas": {
            "potencia": "56 HP",
            "motor": "Xinchai",
            "capacidadCarga": "1000 kg",
            "aireAcondicionado": false
        },
        "imagen": "img/maquinaria/michigan/r40-cii-1.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/622_618CargadorasR40CIIMichgian.pdf"
    },
    {
        "id": 2,
        "marca": "Michigan",
        "modelo": "R45 IV",
        "categoria": "palas",
        "nombre": "Pala cargadora R45 IV",
        "descripcion": "Pala forrajera de 60 HP, motor Xinchai y transmisión de 8 marchas.",
        "caracteristicas": {
            "potencia": "60 HP",
            "motor": "Xinchai",
            "capacidadCarga": "1600 kg",
            "marchas": 8,
            "aireAcondicionado": false
        },
        "imagen": "img/maquinaria/michigan/r45-iv-2.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/651_638632BASEMichiganMiniCargadoraR45IV.pdf"
    },
    {
        "id": 3,
        "marca": "Michigan",
        "modelo": "R45 IV PLUS",
        "categoria": "palas",
        "nombre": "Pala cargadora R45 IV PLUS",
        "descripcion": "Pala forrajera de 60 HP con acople rápido y tercera vía hidráulica.",
        "caracteristicas": {
            "potencia": "60 HP",
            "motor": "Xinchai",
            "capacidadCarga": "1600 kg",
            "aireAcondicionado": false,
            "acopleRapido": true,
            "terceraVia": true
        },
        "imagen": "img/maquinaria/michigan/r45-iv-plus-3.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 4,
        "marca": "Michigan",
        "modelo": "R45 II PLUS",
        "categoria": "palas",
        "nombre": "Pala cargadora R45 II PLUS",
        "descripcion": "Pala forrajera de 60 HP con motor Xinchai, acople rápido y tercera vía.",
        "caracteristicas": {
            "potencia": "60 HP",
            "motor": "Xinchai",
            "capacidadCarga": "1600 kg",
            "aireAcondicionado": false,
            "acopleRapido": true,
            "terceraVia": true
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 5,
        "marca": "Michigan",
        "modelo": "FP55 IV",
        "categoria": "palas",
        "nombre": "Pala cargadora FP55 IV",
        "descripcion": "Pala cargadora de 100 HP, motor Yunnei, joystick y aire acondicionado.",
        "caracteristicas": {
            "potencia": "100 HP",
            "motor": "Yunnei",
            "joystick": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/fp55-iv-5.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/669_CargadorasFP55IVARTMichigan.pdf"
    },
    {
        "id": 6,
        "marca": "Michigan",
        "modelo": "FP75 IV",
        "categoria": "palas",
        "nombre": "Pala cargadora FP75 IV",
        "descripcion": "Pala cargadora de 125 HP, motor Weichai, joystick y aire acondicionado.",
        "caracteristicas": {
            "potencia": "125 HP",
            "motor": "Weichai",
            "joystick": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/fp75-iv-6.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/670_CargadorasFP75IVARTMichigan.pdf"
    },
    {
        "id": 7,
        "marca": "Michigan",
        "modelo": "M47HD",
        "categoria": "palas",
        "nombre": "Pala cargadora M47HD",
        "descripcion": "Pala forrajera de 50 HP con capacidad de carga de 1600 kg.",
        "caracteristicas": {
            "potencia": "50 HP",
            "capacidadCarga": "1600 kg",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/m47hd-7.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 8,
        "marca": "Michigan",
        "modelo": "M50HD",
        "categoria": "palas",
        "nombre": "Pala cargadora M50HD",
        "descripcion": "Pala forrajera de 85 HP con motor turbo y cabina climatizada.",
        "caracteristicas": {
            "potencia": "85 HP",
            "capacidadCarga": "1700 kg",
            "turbo": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/m50hd-8.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 9,
        "marca": "Michigan",
        "modelo": "M50HD+",
        "categoria": "palas",
        "nombre": "Pala cargadora M50HD+",
        "descripcion": "Pala forrajera de 85 HP con turbo, acople rápido y tercera vía.",
        "caracteristicas": {
            "potencia": "85 HP",
            "capacidadCarga": "1700 kg",
            "turbo": true,
            "aireAcondicionado": true,
            "acopleRapido": true,
            "terceraVia": true
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 10,
        "marca": "Michigan",
        "modelo": "M55HD",
        "categoria": "palas",
        "nombre": "Pala cargadora M55HD",
        "descripcion": "Pala forrajera de 100 HP con motor turbo y capacidad de carga de 2000 kg.",
        "caracteristicas": {
            "potencia": "100 HP",
            "capacidadCarga": "2000 kg",
            "turbo": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/m55hd-10.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 11,
        "marca": "Michigan",
        "modelo": "M55HD+",
        "categoria": "palas",
        "nombre": "Pala cargadora M55HD+",
        "descripcion": "Pala forrajera de 100 HP con turbo, acople rápido y tercera vía.",
        "caracteristicas": {
            "potencia": "100 HP",
            "capacidadCarga": "2000 kg",
            "turbo": true,
            "aireAcondicionado": true,
            "acopleRapido": true,
            "terceraVia": true
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 12,
        "marca": "Michigan",
        "modelo": "M75HDII+",
        "categoria": "palas",
        "nombre": "Pala cargadora M75HDII+",
        "descripcion": "Pala cargadora de 125 HP, motor Weichai, doble filtro y doble radiador.",
        "caracteristicas": {
            "potencia": "125 HP",
            "motor": "Weichai",
            "capacidadCarga": "3000 kg",
            "dobleFiltro": true,
            "dobleRadiador": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/m75hdii-plus-12.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 13,
        "marca": "Michigan",
        "modelo": "M75HDII F",
        "categoria": "palas",
        "nombre": "Pala cargadora M75HDII F",
        "descripcion": "Pala cargadora de 125 HP con motor Weichai, acople rápido y tercera vía.",
        "caracteristicas": {
            "potencia": "125 HP",
            "motor": "Weichai",
            "capacidadCarga": "3000 kg",
            "aireAcondicionado": true,
            "acopleRapido": true,
            "terceraVia": true
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 14,
        "marca": "Michigan",
        "modelo": "M80HDII",
        "categoria": "palas",
        "nombre": "Pala cargadora M80HDII",
        "descripcion": "Pala cargadora de 125 HP con motor Cummins y capacidad de carga de 3000 kg.",
        "caracteristicas": {
            "potencia": "125 HP",
            "motor": "Cummins",
            "capacidadCarga": "3000 kg",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/m80hdii-14.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 15,
        "marca": "Michigan",
        "modelo": "M95HDII",
        "categoria": "palas",
        "nombre": "Pala cargadora M95HDII",
        "descripcion": "Pala cargadora de 220 HP con motor Weichai y capacidad de carga de 5000 kg.",
        "caracteristicas": {
            "potencia": "220 HP",
            "motor": "Weichai",
            "capacidadCarga": "5000 kg",
            "aireAcondicionado": true
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 16,
        "marca": "Michigan",
        "modelo": "M95HDII+",
        "categoria": "palas",
        "nombre": "Pala cargadora M95HDII+",
        "descripcion": "Pala cargadora de 220 HP con motor Weichai, acople rápido y tercera vía.",
        "caracteristicas": {
            "potencia": "220 HP",
            "motor": "Weichai",
            "capacidadCarga": "5000 kg",
            "aireAcondicionado": true,
            "acopleRapido": true,
            "terceraVia": true
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 17,
        "marca": "Michigan",
        "modelo": "M100HDII",
        "categoria": "palas",
        "nombre": "Pala cargadora M100HDII",
        "descripcion": "Pala cargadora de 220 HP con motor Cummins y capacidad de carga de 5000 kg.",
        "caracteristicas": {
            "potencia": "220 HP",
            "motor": "Cummins",
            "capacidadCarga": "5000 kg",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/m100hdii-17.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 18,
        "marca": "Michigan",
        "modelo": "M130HD",
        "categoria": "palas",
        "nombre": "Pala cargadora M130HD",
        "descripcion": "Pala cargadora de 238 HP con motor Weichai y capacidad de carga de 6500 kg.",
        "caracteristicas": {
            "potencia": "238 HP",
            "motor": "Weichai",
            "capacidadCarga": "6500 kg",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/m130hd-18.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 19,
        "marca": "Michigan",
        "modelo": "M160HD",
        "categoria": "palas",
        "nombre": "Pala cargadora M160HD",
        "descripcion": "Pala cargadora de 265 HP con motor Weichai y capacidad de carga de 7000 kg.",
        "caracteristicas": {
            "potencia": "265 HP",
            "motor": "Weichai",
            "capacidadCarga": "7000 kg",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/m160hd-19.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/610_568BASEMichiganMiniCargadoraM160HD.pdf"
    },
    {
        "id": 20,
        "marca": "Michigan",
        "modelo": "E55HD",
        "categoria": "electricos",
        "nombre": "Pala eléctrica E55HD",
        "descripcion": "Pala eléctrica forrajera de 53,6 HP con capacidad de carga de 2000 kg.",
        "caracteristicas": {
            "potencia": "53,6 HP",
            "capacidadCarga": "2000 kg",
            "aireAcondicionado": true,
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e55hd-20.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 21,
        "marca": "Michigan",
        "modelo": "E75HD",
        "categoria": "electricos",
        "nombre": "Pala eléctrica E75HD",
        "descripcion": "Pala eléctrica de 93,8 HP con capacidad de carga de 3000 kg.",
        "caracteristicas": {
            "potencia": "93,8 HP",
            "capacidadCarga": "3000 kg",
            "aireAcondicionado": true,
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e75hd-21.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 22,
        "marca": "Michigan",
        "modelo": "E100HD",
        "categoria": "electricos",
        "nombre": "Pala eléctrica E100HD",
        "descripcion": "Pala eléctrica de 134 HP con capacidad de carga de 5000 kg.",
        "caracteristicas": {
            "potencia": "134 HP",
            "capacidadCarga": "5000 kg",
            "aireAcondicionado": true,
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e100hd-22.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 23,
        "marca": "Michigan",
        "modelo": "ME20-45TII",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME20-45TII",
        "descripcion": "Autoelevador de 2000 kg con torre triple y desplazador lateral.",
        "caracteristicas": {
            "capacidadCarga": "2000 kg",
            "alturaElevacion": "4,5 m",
            "torre": "Triple",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me20-45tii-23.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 24,
        "marca": "Michigan",
        "modelo": "ME25-30TII",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME25-30TII",
        "descripcion": "Autoelevador de 2500 kg con elevación de 3 metros.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "3 m",
            "torre": "Triple",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me25-30tii-24.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 25,
        "marca": "Michigan",
        "modelo": "ME25-45TII",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME25-45TII",
        "descripcion": "Autoelevador de 2500 kg con torre triple de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "4,5 m",
            "torre": "Triple",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me25-45tii-25.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 26,
        "marca": "Michigan",
        "modelo": "ME25-45TII D",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME25-45TII DUAL",
        "descripcion": "Autoelevador DUAL de 2500 kg con torre triple y desplazador.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "4,5 m",
            "torre": "Triple",
            "desplazador": true,
            "motorizacion": "Dual"
        },
        "imagen": "img/maquinaria/michigan/me25-45tii-d-26.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 27,
        "marca": "Michigan",
        "modelo": "ME25-60TII",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME25-60TII",
        "descripcion": "Autoelevador de 2500 kg con torre triple de 6 metros.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "6 m",
            "torre": "Triple",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me25-60tii-27.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 28,
        "marca": "Michigan",
        "modelo": "ME25-60TII D",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME25-60TII DUAL",
        "descripcion": "Autoelevador DUAL de 2500 kg con elevación de 6 metros.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "6 m",
            "torre": "Triple",
            "desplazador": true,
            "motorizacion": "Dual"
        },
        "imagen": "img/maquinaria/michigan/me25-60tii-d-28.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 29,
        "marca": "Michigan",
        "modelo": "ME30-45T",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME30-45T",
        "descripcion": "Autoelevador de 3000 kg con torre triple de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "3000 kg",
            "alturaElevacion": "4,5 m",
            "torre": "Triple",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me30-45t-29.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/534_BASEMichiganExcavadoraME3045.pdf"
    },
    {
        "id": 30,
        "marca": "Michigan",
        "modelo": "ME30-45T D",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME30-45T DUAL",
        "descripcion": "Autoelevador DUAL de 3000 kg con torre triple y desplazador.",
        "caracteristicas": {
            "capacidadCarga": "3000 kg",
            "alturaElevacion": "4,5 m",
            "torre": "Triple",
            "desplazador": true,
            "motorizacion": "Dual"
        },
        "imagen": "img/maquinaria/michigan/me30-45t-d-30.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 31,
        "marca": "Michigan",
        "modelo": "ME30-60TII",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME30-60TII",
        "descripcion": "Autoelevador de 3000 kg con torre triple de 6 metros.",
        "caracteristicas": {
            "capacidadCarga": "3000 kg",
            "alturaElevacion": "6 m",
            "torre": "Triple",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me30-60tii-31.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 32,
        "marca": "Michigan",
        "modelo": "ME30-60TII D",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME30-60TII DUAL",
        "descripcion": "Autoelevador DUAL de 3000 kg con elevación de 6 metros.",
        "caracteristicas": {
            "capacidadCarga": "3000 kg",
            "alturaElevacion": "6 m",
            "torre": "Triple",
            "desplazador": true,
            "motorizacion": "Dual"
        },
        "imagen": "img/maquinaria/michigan/me30-60tii-d-32.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 33,
        "marca": "Michigan",
        "modelo": "ME3,8-45T",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME3,8-45T",
        "descripcion": "Autoelevador de 3800 kg con torre triple y desplazador.",
        "caracteristicas": {
            "capacidadCarga": "3800 kg",
            "alturaElevacion": "4,5 m",
            "torre": "Triple",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me3-8-45t-33.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 34,
        "marca": "Michigan",
        "modelo": "ME3,8-45T D",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME3,8-45T DUAL",
        "descripcion": "Autoelevador DUAL de 3800 kg con torre triple de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "3800 kg",
            "alturaElevacion": "4,5 m",
            "torre": "Triple",
            "desplazador": true,
            "motorizacion": "Dual"
        },
        "imagen": "img/maquinaria/michigan/me3-8-45t-d-34.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 35,
        "marca": "Michigan",
        "modelo": "ME70-30D",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME70-30D",
        "descripcion": "Autoelevador de 7000 kg con elevación de 3 metros y desplazador.",
        "caracteristicas": {
            "capacidadCarga": "7000 kg",
            "alturaElevacion": "3 m",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me70-30d-35.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/537_BASEMichiganExcavadoraME7030D.pdf"
    },
    {
        "id": 36,
        "marca": "Michigan",
        "modelo": "ME70-45",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME70-45",
        "descripcion": "Autoelevador de 7000 kg con elevación de 4,5 metros y desplazador.",
        "caracteristicas": {
            "capacidadCarga": "7000 kg",
            "alturaElevacion": "4,5 m",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me70-45-36.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/606_537BASEMichiganExcavadoraME7045T.pdf"
    },
    {
        "id": 37,
        "marca": "Michigan",
        "modelo": "ME100-30D",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME100-30D",
        "descripcion": "Autoelevador de 10000 kg con elevación de 3 metros.",
        "caracteristicas": {
            "capacidadCarga": "10000 kg",
            "alturaElevacion": "3 m",
            "desplazador": true
        },
        "imagen": "img/maquinaria/michigan/me100-30d-37.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/538_BASEMichiganExcavadoraME10030D.pdf"
    },
    {
        "id": 38,
        "marca": "Michigan",
        "modelo": "ME160-30D",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador ME160-30D",
        "descripcion": "Autoelevador de 16000 kg con uñas de 2,4 metros y desplazador individual y paralelo.",
        "caracteristicas": {
            "capacidadCarga": "16000 kg",
            "longitudUnas": "2,4 m",
            "desplazador": "Individual y paralelo"
        },
        "imagen": "img/maquinaria/michigan/me160-30d-38.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/539_BASEMichiganExcavadoraME16030D.pdf"
    },
    {
        "id": 39,
        "marca": "Michigan",
        "modelo": "ME35-45-2WD",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador todo terreno ME35-45-2WD",
        "descripcion": "Autoelevador todo terreno de 3500 kg con tracción 2WD.",
        "caracteristicas": {
            "capacidadCarga": "3500 kg",
            "alturaElevacion": "4,5 m",
            "traccion": "2WD",
            "todoTerreno": true
        },
        "imagen": "img/maquinaria/michigan/me35-45-2wd-39.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 40,
        "marca": "Michigan",
        "modelo": "ME35-45-4WD",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador todo terreno ME35-45-4WD",
        "descripcion": "Autoelevador todo terreno de 3500 kg con tracción 4WD.",
        "caracteristicas": {
            "capacidadCarga": "3500 kg",
            "alturaElevacion": "4,5 m",
            "traccion": "4WD",
            "todoTerreno": true
        },
        "imagen": "img/maquinaria/michigan/me35-45-4wd-40.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 41,
        "marca": "Michigan",
        "modelo": "T25-40",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador todo terreno T25-40",
        "descripcion": "Autoelevador articulado 4x4 de 2500 kg con estructura de protección ROP.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "4 m",
            "traccion": "4x4",
            "articulado": true,
            "todoTerreno": true,
            "proteccion": "ROP"
        },
        "imagen": "img/maquinaria/michigan/t25-40-41.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 42,
        "marca": "Michigan",
        "modelo": "T25-40C",
        "categoria": "autoelevadores",
        "nombre": "Autoelevador todo terreno T25-40C",
        "descripcion": "Autoelevador articulado 4x4 de 2500 kg equipado con cabina.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "4 m",
            "traccion": "4x4",
            "articulado": true,
            "todoTerreno": true,
            "cabina": true
        },
        "imagen": "img/maquinaria/michigan/t25-40c-42.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/676_T2540CAmichigana.pdf"
    },
    {
        "id": 43,
        "marca": "Michigan",
        "modelo": "E15-30",
        "categoria": "electricos",
        "nombre": "Autoelevador eléctrico E15-30",
        "descripcion": "Autoelevador eléctrico triciclo de 1500 kg con elevación de 3 metros.",
        "caracteristicas": {
            "capacidadCarga": "1500 kg",
            "alturaElevacion": "3 m",
            "bateria": "Ácido",
            "configuracion": "Triciclo",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e15-30-43.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/400_MichiganELEVADORElectricE1530.pdf"
    },
    {
        "id": 44,
        "marca": "Michigan",
        "modelo": "E15-45",
        "categoria": "electricos",
        "nombre": "Autoelevador eléctrico E15-45",
        "descripcion": "Autoelevador eléctrico triciclo de 1500 kg con elevación de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "1500 kg",
            "alturaElevacion": "4,5 m",
            "bateria": "Ácido",
            "configuracion": "Triciclo",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e15-45-44.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/403_MichiganELEVADORElectricE1545.pdf"
    },
    {
        "id": 45,
        "marca": "Michigan",
        "modelo": "E18-45",
        "categoria": "electricos",
        "nombre": "Autoelevador eléctrico E18-45",
        "descripcion": "Autoelevador eléctrico de 1800 kg con batería de ácido y elevación de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "1800 kg",
            "alturaElevacion": "4,5 m",
            "bateria": "Ácido",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e18-45-45.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/401_MichiganELEVADORElectricE1845.pdf"
    },
    {
        "id": 46,
        "marca": "Michigan",
        "modelo": "E25-45",
        "categoria": "electricos",
        "nombre": "Autoelevador eléctrico E25-45",
        "descripcion": "Autoelevador eléctrico de 2500 kg con batería de litio y elevación de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "4,5 m",
            "bateria": "Litio",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e25-45-46.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/426_389MichiganELEVADORElectricE2545.pdf"
    },
    {
        "id": 47,
        "marca": "Michigan",
        "modelo": "E25-60",
        "categoria": "electricos",
        "nombre": "Autoelevador eléctrico E25-60",
        "descripcion": "Autoelevador eléctrico de 2500 kg con batería de litio y elevación de 6 metros.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "6 m",
            "bateria": "Litio",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e25-60-47.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 48,
        "marca": "Michigan",
        "modelo": "E30-45",
        "categoria": "electricos",
        "nombre": "Autoelevador eléctrico E30-45",
        "descripcion": "Autoelevador eléctrico de 3000 kg con batería de litio y elevación de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "3000 kg",
            "alturaElevacion": "4,5 m",
            "bateria": "Litio",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e30-45-48.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/427_390MichiganELEVADORElectricE3045.pdf"
    },
    {
        "id": 49,
        "marca": "Michigan",
        "modelo": "E30-60",
        "categoria": "electricos",
        "nombre": "Autoelevador eléctrico E30-60",
        "descripcion": "Autoelevador eléctrico de 3000 kg con batería de litio y elevación de 6 metros.",
        "caracteristicas": {
            "capacidadCarga": "3000 kg",
            "alturaElevacion": "6 m",
            "bateria": "Litio",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e30-60-49.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 50,
        "marca": "Michigan",
        "modelo": "101/25",
        "categoria": "retroexcavadoras",
        "nombre": "Retroexcavadora 101/25",
        "descripcion": "Retroexcavadora de 96 HP con tracción 4WD y cabina climatizada.",
        "caracteristicas": {
            "potencia": "96 HP",
            "motor": "Kirloska",
            "traccion": "4WD",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/101-25-50.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 51,
        "marca": "Michigan",
        "modelo": "101/25II",
        "categoria": "retroexcavadoras",
        "nombre": "Retroexcavadora 101/25II",
        "descripcion": "Retroexcavadora de 100 HP con motor Perkins, tracción 4WD y cabina climatizada.",
        "caracteristicas": {
            "potencia": "100 HP",
            "motor": "Perkins",
            "traccion": "4WD",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/101-25ii-51.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/589_566BASEMichiganRetropalas4WD10125II.pdf"
    },
    {
        "id": 52,
        "marca": "Michigan",
        "modelo": "100/LK",
        "categoria": "retroexcavadoras",
        "nombre": "Retroexcavadora 100/LK",
        "descripcion": "Retroexcavadora de 100 HP con motor Weichai y tracción 4WD.",
        "caracteristicas": {
            "potencia": "100 HP",
            "motor": "Weichai",
            "traccion": "4WD",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/100-lk-52.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/646_BASEMichiganRetropalas4WD100LK.pdf"
    },
    {
        "id": 53,
        "marca": "Michigan",
        "modelo": "102/30HC",
        "categoria": "retroexcavadoras",
        "nombre": "Retroexcavadora 102/30HC",
        "descripcion": "Retroexcavadora de 100 HP con motor Weichai y cabina climatizada.",
        "caracteristicas": {
            "potencia": "100 HP",
            "motor": "Weichai",
            "traccion": "4WD",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/102-30hc-53.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 54,
        "marca": "Michigan",
        "modelo": "MP45III",
        "categoria": "minicargadoras",
        "nombre": "Minicargadora MP45III",
        "descripcion": "Minicargadora de 50 HP con motor Xinchai y cabina sin aire acondicionado.",
        "caracteristicas": {
            "potencia": "50 HP",
            "motor": "Xinchai",
            "aireAcondicionado": false
        },
        "imagen": "img/maquinaria/michigan/mp45iii-54.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/626_BASEMichiganMiniCargadoraMP45III.pdf"
    },
    {
        "id": 55,
        "marca": "Michigan",
        "modelo": "MP36",
        "categoria": "minicargadoras",
        "nombre": "Minicargadora MP36",
        "descripcion": "Minicargadora de 50 HP con motor Xinchai, joystick y cabina climatizada.",
        "caracteristicas": {
            "potencia": "50 HP",
            "motor": "Xinchai",
            "joystick": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/mp36-55.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/627_BASEMichiganMiniCargadoraMP36.pdf"
    },
    {
        "id": 56,
        "marca": "Michigan",
        "modelo": "MP42",
        "categoria": "minicargadoras",
        "nombre": "Minicargadora MP42",
        "descripcion": "Minicargadora de 60 HP con motor Kubota, joystick y aire acondicionado.",
        "caracteristicas": {
            "potencia": "60 HP",
            "motor": "Kubota",
            "joystick": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/mp42-56.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/591_BASEMichiganMiniCargadoraMP42.pdf"
    },
    {
        "id": 57,
        "marca": "Michigan",
        "modelo": "MP55",
        "categoria": "minicargadoras",
        "nombre": "Minicargadora MP55",
        "descripcion": "Minicargadora de 75 HP con motor Xinchai, joystick y aire acondicionado.",
        "caracteristicas": {
            "potencia": "75 HP",
            "motor": "Xinchai",
            "joystick": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/mp55-57.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/544_BASEMichiganMiniCargadoraMP55.pdf"
    },
    {
        "id": 58,
        "marca": "Michigan",
        "modelo": "MP63",
        "categoria": "minicargadoras",
        "nombre": "Minicargadora MP63",
        "descripcion": "Minicargadora de 85 HP con motor Kubota, joystick y cabina climatizada.",
        "caracteristicas": {
            "potencia": "85 HP",
            "motor": "Kubota",
            "joystick": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/mp63-58.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/543_BASEMichiganMiniCargadoraMP63.pdf"
    },
    {
        "id": 59,
        "marca": "Michigan",
        "modelo": "ME40",
        "categoria": "excavadoras",
        "nombre": "Excavadora ME40",
        "descripcion": "Excavadora de 3,8 toneladas con motor Kubota de 25 HP y orugas de caucho.",
        "caracteristicas": {
            "potencia": "25 HP",
            "motor": "Kubota",
            "peso": "3800 kg",
            "rodado": "Orugas de caucho"
        },
        "imagen": "img/maquinaria/michigan/me40-59.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 60,
        "marca": "Michigan",
        "modelo": "ME60",
        "categoria": "excavadoras",
        "nombre": "Excavadora ME60",
        "descripcion": "Excavadora sobre orugas de 6 toneladas con motor Weichai de 50 HP.",
        "caracteristicas": {
            "potencia": "50 HP",
            "motor": "Weichai",
            "peso": "6000 kg",
            "rodado": "Orugas"
        },
        "imagen": "img/maquinaria/michigan/me60-60.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 61,
        "marca": "Michigan",
        "modelo": "ME80",
        "categoria": "excavadoras",
        "nombre": "Excavadora ME80",
        "descripcion": "Excavadora sobre orugas de 7,5 toneladas con motor Weichai de 60 HP.",
        "caracteristicas": {
            "potencia": "60 HP",
            "motor": "Weichai",
            "peso": "7500 kg",
            "rodado": "Orugas"
        },
        "imagen": "img/maquinaria/michigan/me80-61.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/553_BASEMichiganExcavadoraME80.pdf"
    },
    {
        "id": 62,
        "marca": "Michigan",
        "modelo": "ME150",
        "categoria": "excavadoras",
        "nombre": "Excavadora ME150",
        "descripcion": "Excavadora sobre orugas de 13,5 toneladas con motor Cummins de 100 HP.",
        "caracteristicas": {
            "potencia": "100 HP",
            "motor": "Cummins",
            "peso": "13500 kg",
            "rodado": "Orugas"
        },
        "imagen": "img/maquinaria/michigan/me150-62.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/554_BASEMichiganExcavadoraME150.pdf"
    },
    {
        "id": 63,
        "marca": "Michigan",
        "modelo": "ME220W",
        "categoria": "excavadoras",
        "nombre": "Excavadora ME220W",
        "descripcion": "Excavadora sobre orugas de 21 toneladas con motor Weichai de 150 HP.",
        "caracteristicas": {
            "potencia": "150 HP",
            "motor": "Weichai",
            "peso": "21000 kg",
            "rodado": "Orugas"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 64,
        "marca": "Michigan",
        "modelo": "ME220.1",
        "categoria": "excavadoras",
        "nombre": "Excavadora ME220.1",
        "descripcion": "Excavadora sobre orugas de 22 toneladas con motor Cummins de 150 HP.",
        "caracteristicas": {
            "potencia": "150 HP",
            "motor": "Cummins",
            "peso": "22000 kg",
            "rodado": "Orugas"
        },
        "imagen": "img/maquinaria/michigan/me220-1-64.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/613_611BASEMichiganExcavadoraME220.1.pdf"
    },
    {
        "id": 65,
        "marca": "Michigan",
        "modelo": "ME350",
        "categoria": "excavadoras",
        "nombre": "Excavadora ME350",
        "descripcion": "Excavadora sobre orugas de 33 toneladas con motor Isuzu Tier III de 284 HP.",
        "caracteristicas": {
            "potencia": "284 HP",
            "motor": "Isuzu",
            "peso": "33000 kg",
            "rodado": "Orugas",
            "emisiones": "Tier III"
        },
        "imagen": "img/maquinaria/michigan/me350-65.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/558_BASEMichiganExcavadoraME350.pdf"
    },
    {
        "id": 66,
        "marca": "Michigan",
        "modelo": "MEN7",
        "categoria": "excavadoras",
        "nombre": "Excavadora MEN7",
        "descripcion": "Excavadora sobre neumáticos de 7 toneladas con tracción 4x4 y motor Xinchai.",
        "caracteristicas": {
            "potencia": "67 HP",
            "motor": "Xinchai",
            "peso": "7000 kg",
            "rodado": "Neumáticos",
            "traccion": "4x4"
        },
        "imagen": "img/maquinaria/michigan/men7-66.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/600_BASEMichiganExcavadoraMEN7.pdf"
    },
    {
        "id": 67,
        "marca": "Michigan",
        "modelo": "MEN10",
        "categoria": "excavadoras",
        "nombre": "Excavadora MEN10",
        "descripcion": "Excavadora sobre neumáticos de 10 toneladas con tracción 4x4 y motor Yuchai.",
        "caracteristicas": {
            "potencia": "100 HP",
            "motor": "Yuchai",
            "peso": "10000 kg",
            "rodado": "Neumáticos",
            "traccion": "4x4"
        },
        "imagen": "img/maquinaria/michigan/men10-67.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/546_BASEMichiganExcavadoraMEN10.pdf"
    },
    {
        "id": 68,
        "marca": "Michigan",
        "modelo": "HD170M",
        "categoria": "motoniveladoras",
        "nombre": "Motoniveladora HD170M",
        "descripcion": "Motoniveladora de 15 toneladas con motor Cummins de 170 HP, ripper y cabina climatizada.",
        "caracteristicas": {
            "potencia": "170 HP",
            "motor": "Cummins",
            "peso": "15000 kg",
            "ripper": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/hd170m-68.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/597_265MotoniveladoraHD170MAILs.pdf"
    },
    {
        "id": 69,
        "marca": "Michigan",
        "modelo": "HD180M",
        "categoria": "motoniveladoras",
        "nombre": "Motoniveladora HD180M",
        "descripcion": "Motoniveladora de 15 toneladas con motor Cummins de 180 HP, ripper y cabina climatizada.",
        "caracteristicas": {
            "potencia": "180 HP",
            "motor": "Cummins",
            "peso": "15000 kg",
            "ripper": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/hd180m-69.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/612_MichiganMotoniveladoraHD180M.pdf"
    },
    {
        "id": 70,
        "marca": "Michigan",
        "modelo": "HD220M",
        "categoria": "motoniveladoras",
        "nombre": "Motoniveladora HD220M",
        "descripcion": "Motoniveladora de 18 toneladas con motor Cummins de 220 HP, ripper y cabina climatizada.",
        "caracteristicas": {
            "potencia": "220 HP",
            "motor": "Cummins",
            "peso": "18000 kg",
            "ripper": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/hd220m-70.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/269_MotoniveladoraHD220MMAILs.pdf"
    },
    {
        "id": 71,
        "marca": "Michigan",
        "modelo": "MEC12",
        "categoria": "compactadores",
        "nombre": "Compactador MEC12",
        "descripcion": "Compactador mecánico de 12 toneladas con pata de cabra y motor Yuchai de 115 HP.",
        "caracteristicas": {
            "potencia": "115 HP",
            "motor": "Yuchai",
            "peso": "12000 kg",
            "tipo": "Mecánico",
            "pataDeCabra": true
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 72,
        "marca": "Michigan",
        "modelo": "HID12",
        "categoria": "compactadores",
        "nombre": "Compactador HID12",
        "descripcion": "Compactador hidráulico de 12 toneladas con pata de cabra, doble tracción y motor Cummins.",
        "caracteristicas": {
            "potencia": "150 HP",
            "motor": "Cummins",
            "peso": "12000 kg",
            "tipo": "Hidráulico",
            "traccion": "Doble",
            "pataDeCabra": true
        },
        "imagen": "img/maquinaria/michigan/hid12-72.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 73,
        "marca": "Michigan",
        "modelo": "MEC14",
        "categoria": "compactadores",
        "nombre": "Compactador MEC14",
        "descripcion": "Compactador mecánico de 14 toneladas con pata de cabra y motor Weichai de 130 HP.",
        "caracteristicas": {
            "potencia": "130 HP",
            "motor": "Weichai",
            "peso": "14000 kg",
            "tipo": "Mecánico",
            "pataDeCabra": true
        },
        "imagen": "img/maquinaria/michigan/mec14-73.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 74,
        "marca": "Michigan",
        "modelo": "MD18",
        "categoria": "topadoras",
        "nombre": "Topadora MD18",
        "descripcion": "Topadora sobre orugas de 18 toneladas con motor Weichai de 170 HP y tres ripper.",
        "caracteristicas": {
            "potencia": "170 HP",
            "motor": "Weichai",
            "peso": "18000 kg",
            "rodado": "Orugas",
            "cantidadRipper": 3
        },
        "imagen": "img/maquinaria/michigan/md18-74.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/605_527MD18.pdf"
    },
    {
        "id": 75,
        "marca": "Michigan",
        "modelo": "MD23",
        "categoria": "topadoras",
        "nombre": "Topadora MD23",
        "descripcion": "Topadora sobre orugas de 23 toneladas con motor Weichai de 240 HP y un ripper.",
        "caracteristicas": {
            "potencia": "240 HP",
            "motor": "Weichai",
            "peso": "23000 kg",
            "rodado": "Orugas",
            "cantidadRipper": 1
        },
        "imagen": "img/maquinaria/michigan/md23-75.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/559_MD23.pdf"
    },
    {
        "id": 76,
        "marca": "Michigan",
        "modelo": "TH3-7",
        "categoria": "manipuladores",
        "nombre": "Manipulador telescópico TH3-7",
        "descripcion": "Manipulador telescópico con capacidad de carga de 3000 kg y alcance de elevación de 7 metros.",
        "caracteristicas": {
            "potencia": "95 HP (motor Yuchai)",
            "motor": "Yuchai o Weichai",
            "capacidadCarga": "3000 kg",
            "alturaElevacion": "7 m"
        },
        "imagen": "img/maquinaria/michigan/th3-7-76.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/674_10582200N.pdf"
    },
    {
        "id": 77,
        "marca": "Michigan",
        "modelo": "D15GM",
        "categoria": "volquetes",
        "nombre": "Volquete giratorio D15GM",
        "descripcion": "Volquete giratorio de 40 HP para trabajos de movimiento de materiales.",
        "caracteristicas": {
            "potencia": "40 HP",
            "tipo": "Giratorio"
        },
        "imagen": "img/maquinaria/michigan/d15gm-77.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 78,
        "marca": "Michigan",
        "modelo": "PR45",
        "categoria": "forestal",
        "nombre": "Portarrollos PR45",
        "descripcion": "Portarrollos de 60 HP con capacidad de carga de 1500 kg, equipado con balde y pinza.",
        "caracteristicas": {
            "potencia": "60 HP",
            "capacidadCarga": "1500 kg",
            "accesorios": "Balde y pinza"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 79,
        "marca": "Michigan",
        "modelo": "PT50",
        "categoria": "forestal",
        "nombre": "Portatroncos PT50",
        "descripcion": "Portatroncos 3 en 1 de 80 HP, equipado con pinza, balde, uñas y cabina climatizada.",
        "caracteristicas": {
            "potencia": "80 HP",
            "capacidadCarga": "1500 kg aprox.",
            "accesorios": "Pinza, balde y uñas",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/pt50-79.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/474_465421PortatroncosPT50.pdf"
    },
    {
        "id": 80,
        "marca": "Michigan",
        "modelo": "PT55",
        "categoria": "forestal",
        "nombre": "Portatroncos PT55",
        "descripcion": "Portatroncos 3 en 1 de 100 HP con capacidad de carga aproximada de 2000 kg.",
        "caracteristicas": {
            "potencia": "100 HP",
            "capacidadCarga": "2000 kg aprox.",
            "accesorios": "Pinza, balde y uñas",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/pt55-80.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/465_421PortatroncosPT552003.pdf"
    },
    {
        "id": 81,
        "marca": "Michigan",
        "modelo": "PT75",
        "categoria": "forestal",
        "nombre": "Portatroncos PT75",
        "descripcion": "Portatroncos 3 en 1 de 125 HP con capacidad de carga aproximada de 3000 kg.",
        "caracteristicas": {
            "potencia": "125 HP",
            "capacidadCarga": "3000 kg aprox.",
            "accesorios": "Pinza, balde y uñas",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/pt75-81.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 82,
        "marca": "Michigan",
        "modelo": "PT95",
        "categoria": "forestal",
        "nombre": "Portatroncos PT95",
        "descripcion": "Portatroncos 3 en 1 de 220 HP con capacidad de carga aproximada de 5000 kg y cabina climatizada.",
        "caracteristicas": {
            "potencia": "220 HP",
            "capacidadCarga": "5000 kg aprox.",
            "accesorios": "Pinza, balde y uñas",
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/michigan/pt95-82.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/664_BASEMichiganMiniCargadoraPT95.pdf"
    },
    {
        "id": 83,
        "marca": "Michigan",
        "modelo": "15-30",
        "categoria": "apiladores",
        "nombre": "Apilador eléctrico 15-30",
        "descripcion": "Apilador eléctrico caminante de 1500 kg con elevación de 3 metros.",
        "caracteristicas": {
            "capacidadCarga": "1500 kg",
            "alturaElevacion": "3 m",
            "bateria": "Ácido",
            "tipo": "Caminante",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/15-30-83.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/409_MichiganAPILADORElectric1530.pdf"
    },
    {
        "id": 84,
        "marca": "Michigan",
        "modelo": "15-45",
        "categoria": "apiladores",
        "nombre": "Apilador eléctrico 15-45",
        "descripcion": "Apilador eléctrico caminante de 1500 kg con elevación de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "1500 kg",
            "alturaElevacion": "4,5 m",
            "bateria": "Ácido",
            "tipo": "Caminante",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/15-45-84.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/410_MichiganAPILADORElectric1545.pdf"
    },
    {
        "id": 85,
        "marca": "Michigan",
        "modelo": "20-45",
        "categoria": "apiladores",
        "nombre": "Apilador eléctrico caminante 20-45",
        "descripcion": "Apilador eléctrico caminante de 2000 kg con elevación de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "2000 kg",
            "alturaElevacion": "4,5 m",
            "bateria": "Ácido",
            "tipo": "Caminante",
            "motorizacion": "Eléctrica"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 86,
        "marca": "Michigan",
        "modelo": "20-45",
        "categoria": "apiladores",
        "nombre": "Apilador eléctrico 20-45 con plataforma",
        "descripcion": "Apilador eléctrico de 2000 kg con plataforma para el operador y elevación de 4,5 metros.",
        "caracteristicas": {
            "capacidadCarga": "2000 kg",
            "alturaElevacion": "4,5 m",
            "bateria": "Ácido",
            "tipo": "Montado con plataforma",
            "motorizacion": "Eléctrica"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 87,
        "marca": "Michigan",
        "modelo": "E15-200",
        "categoria": "transpaletas",
        "nombre": "Transpaleta eléctrica E15-200",
        "descripcion": "Transpaleta eléctrica caminante de 1500 kg con batería de litio.",
        "caracteristicas": {
            "capacidadCarga": "1500 kg",
            "alturaElevacion": "200 mm",
            "bateria": "Litio",
            "tipo": "Caminante",
            "motorizacion": "Eléctrica"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 88,
        "marca": "Michigan",
        "modelo": "E20-200",
        "categoria": "transpaletas",
        "nombre": "Transpaleta eléctrica E20-200",
        "descripcion": "Transpaleta eléctrica caminante de 2000 kg con batería de litio.",
        "caracteristicas": {
            "capacidadCarga": "2000 kg",
            "alturaElevacion": "200 mm",
            "bateria": "Litio",
            "tipo": "Caminante",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/e20-200-88.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 89,
        "marca": "Michigan",
        "modelo": "M20-200",
        "categoria": "transpaletas",
        "nombre": "Transpaleta manual M20-200",
        "descripcion": "Transpaleta manual con capacidad de carga de 2000 kg.",
        "caracteristicas": {
            "capacidadCarga": "2000 kg",
            "alturaElevacion": "200 mm",
            "tipo": "Manual"
        },
        "imagen": "img/maquinaria/michigan/m20-200-89.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 90,
        "marca": "Michigan",
        "modelo": "M25-200",
        "categoria": "transpaletas",
        "nombre": "Transpaleta manual M25-200",
        "descripcion": "Transpaleta manual con capacidad de carga de 2500 kg.",
        "caracteristicas": {
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "200 mm",
            "tipo": "Manual"
        },
        "imagen": "img/maquinaria/michigan/m25-200-90.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 91,
        "marca": "Michigan",
        "modelo": "MS750",
        "categoria": "mesas-elevadoras",
        "nombre": "Mesa elevadora manual MS750",
        "descripcion": "Mesa elevadora manual de 750 kg con elevación de 1 metro.",
        "caracteristicas": {
            "capacidadCarga": "750 kg",
            "alturaElevacion": "1 m",
            "tipo": "Manual"
        },
        "imagen": "img/maquinaria/michigan/ms750-91.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 92,
        "marca": "Michigan",
        "modelo": "EET8",
        "categoria": "plataformas",
        "nombre": "Plataforma eléctrica de tijera EET8",
        "descripcion": "Plataforma elevadora eléctrica de tijera de 8 metros con batería de ácido.",
        "caracteristicas": {
            "alturaElevacion": "8 m",
            "bateria": "Ácido",
            "tipo": "Tijera",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/eet8-92.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/677_631ElevadorTijeraEET8Michigan13.pdf"
    },
    {
        "id": 93,
        "marca": "Michigan",
        "modelo": "EET14",
        "categoria": "plataformas",
        "nombre": "Plataforma eléctrica de tijera EET14",
        "descripcion": "Plataforma elevadora eléctrica de tijera de 14 metros con batería de ácido.",
        "caracteristicas": {
            "alturaElevacion": "14 m",
            "bateria": "Ácido",
            "tipo": "Tijera",
            "motorizacion": "Eléctrica"
        },
        "imagen": "img/maquinaria/michigan/eet14-93.jpg",
        "fichaTecnica": "https://www.michiganweb.com.ar/assets/ficha_tecnica/678_630ElevadorTijeraEET14Michigan22.pdf"
    },
    {
        "id": 94,
        "marca": "Michigan",
        "modelo": "P. TRONCO IV",
        "categoria": "accesorios",
        "nombre": "Portatroncos R45 IV Plus",
        "descripcion": "Accesorio portatroncos para pala cargadora Michigan R45 IV Plus.",
        "caracteristicas": {
            "tipo": "Portatroncos",
            "compatibilidad": "R45 IV Plus"
        },
        "imagen": "img/maquinaria/michigan/p-tronco-iv-94.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 95,
        "marca": "Michigan",
        "modelo": "PINCHE IV",
        "categoria": "accesorios",
        "nombre": "Pinche portarrollos R45 IV Plus",
        "descripcion": "Pinche de tres púas para el manejo de rollos.",
        "caracteristicas": {
            "tipo": "Portarrollos",
            "cantidadPuas": 3,
            "compatibilidad": "R45 IV Plus"
        },
        "imagen": "img/maquinaria/michigan/pinche-iv-95.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 96,
        "marca": "Michigan",
        "modelo": "P. PALET IV",
        "categoria": "accesorios",
        "nombre": "Portapalets R45 IV Plus",
        "descripcion": "Accesorio para la elevación y movimiento de palets.",
        "caracteristicas": {
            "tipo": "Portapalets",
            "compatibilidad": "R45 IV Plus"
        },
        "imagen": "img/maquinaria/michigan/p-palet-iv-96.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 97,
        "marca": "Michigan",
        "modelo": "P. P. FARDO II",
        "categoria": "accesorios",
        "nombre": "Pinza portafardos R45 II",
        "descripcion": "Pinza portafardos fija con brazo lateral.",
        "caracteristicas": {
            "tipo": "Portafardos",
            "configuracion": "Brazo lateral fijo",
            "compatibilidad": "R45 II"
        },
        "imagen": "img/maquinaria/michigan/p-p-fardo-ii-97.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 98,
        "marca": "Michigan",
        "modelo": "PINCHE II",
        "categoria": "accesorios",
        "nombre": "Pinche portarrollos R45 II Plus",
        "descripcion": "Pinche de tres púas para el manejo de rollos.",
        "caracteristicas": {
            "tipo": "Portarrollos",
            "cantidadPuas": 3,
            "compatibilidad": "R45 II Plus"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 99,
        "marca": "Michigan",
        "modelo": "P. PALET II",
        "categoria": "accesorios",
        "nombre": "Portapalets R45 II Plus",
        "descripcion": "Accesorio para la elevación y movimiento de palets.",
        "caracteristicas": {
            "tipo": "Portapalets",
            "compatibilidad": "R45 II Plus"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 100,
        "marca": "Michigan",
        "modelo": "P. TRONCO 50",
        "categoria": "accesorios",
        "nombre": "Portatroncos M50HD+",
        "descripcion": "Accesorio portatroncos para pala cargadora Michigan M50HD+.",
        "caracteristicas": {
            "tipo": "Portatroncos",
            "compatibilidad": "M50HD+"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 101,
        "marca": "Michigan",
        "modelo": "P. PALET 50",
        "categoria": "accesorios",
        "nombre": "Portapalets M50HD+",
        "descripcion": "Accesorio portapalets para pala cargadora Michigan M50HD+.",
        "caracteristicas": {
            "tipo": "Portapalets",
            "compatibilidad": "M50HD+"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 102,
        "marca": "Michigan",
        "modelo": "P. TRONCO 55",
        "categoria": "accesorios",
        "nombre": "Portatroncos M55HD+",
        "descripcion": "Accesorio portatroncos para pala cargadora Michigan M55HD+.",
        "caracteristicas": {
            "tipo": "Portatroncos",
            "compatibilidad": "M55HD+"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 103,
        "marca": "Michigan",
        "modelo": "P. PALET 55",
        "categoria": "accesorios",
        "nombre": "Portapalets M55HD+",
        "descripcion": "Accesorio portapalets para pala cargadora Michigan M55HD+.",
        "caracteristicas": {
            "tipo": "Portapalets",
            "compatibilidad": "M55HD+"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 104,
        "marca": "Michigan",
        "modelo": "P. TRONCO 75",
        "categoria": "accesorios",
        "nombre": "Portatroncos M75HDII F",
        "descripcion": "Accesorio portatroncos para pala cargadora Michigan M75HDII F.",
        "caracteristicas": {
            "tipo": "Portatroncos",
            "compatibilidad": "M75HDII F"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 105,
        "marca": "Michigan",
        "modelo": "P. PALET 75",
        "categoria": "accesorios",
        "nombre": "Portapalets M75HDII F",
        "descripcion": "Accesorio portapalets para pala cargadora Michigan M75HDII F.",
        "caracteristicas": {
            "tipo": "Portapalets",
            "compatibilidad": "M75HDII F"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 106,
        "marca": "Michigan",
        "modelo": "P. TRONCO 95",
        "categoria": "accesorios",
        "nombre": "Portatroncos M95HDII+",
        "descripcion": "Accesorio portatroncos para pala cargadora Michigan M95HDII+.",
        "caracteristicas": {
            "tipo": "Portatroncos",
            "compatibilidad": "M95HDII+"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 107,
        "marca": "Michigan",
        "modelo": "P. PALET 95",
        "categoria": "accesorios",
        "nombre": "Portapalets M95HDII",
        "descripcion": "Accesorio portapalets para pala cargadora Michigan M95HDII.",
        "caracteristicas": {
            "tipo": "Portapalets",
            "compatibilidad": "M95HDII"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 108,
        "marca": "Hanomag",
        "modelo": "KA 254",
        "categoria": "tractores",
        "nombre": "Tractor KA 254",
        "descripcion": "Tractor agrícola de 25 HP con doble tracción.",
        "caracteristicas": {
            "potencia": "25 HP",
            "traccion": "4WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/ka-254-108.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 109,
        "marca": "Hanomag",
        "modelo": "KA 304",
        "categoria": "tractores",
        "nombre": "Tractor KA 304",
        "descripcion": "Tractor agrícola de 30 HP con doble tracción.",
        "caracteristicas": {
            "potencia": "30 HP",
            "traccion": "4WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/ka-304-109.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 110,
        "marca": "Hanomag",
        "modelo": "KA 504",
        "categoria": "tractores",
        "nombre": "Tractor KA 504",
        "descripcion": "Tractor agrícola de 50 HP con doble tracción.",
        "caracteristicas": {
            "potencia": "50 HP",
            "traccion": "4WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/ka-504-110.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 111,
        "marca": "Hanomag",
        "modelo": "STARK PARK2",
        "categoria": "tractores",
        "nombre": "Tractor STARK PARK2",
        "descripcion": "Tractor parquero de 25 HP con tracción simple, orientado al mantenimiento de espacios verdes.",
        "caracteristicas": {
            "potencia": "25 HP",
            "traccion": "2WD",
            "tipo": "Parquero"
        },
        "imagen": "img/maquinaria/hanomag/stark-park2-111.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 112,
        "marca": "Hanomag",
        "modelo": "STARK AGR2",
        "categoria": "tractores",
        "nombre": "Tractor STARK AGR2",
        "descripcion": "Tractor agrícola de 25 HP con tracción simple.",
        "caracteristicas": {
            "potencia": "25 HP",
            "traccion": "2WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/stark-agr2-112.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 113,
        "marca": "Hanomag",
        "modelo": "STARK AGR4",
        "categoria": "tractores",
        "nombre": "Tractor STARK AGR4",
        "descripcion": "Tractor agrícola de 25 HP con doble tracción.",
        "caracteristicas": {
            "potencia": "25 HP",
            "traccion": "4WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/stark-agr4-113.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 114,
        "marca": "Hanomag",
        "modelo": "STARK 300A",
        "categoria": "tractores",
        "nombre": "Tractor STARK 300A",
        "descripcion": "Tractor agrícola de 25 HP con tracción simple.",
        "caracteristicas": {
            "potencia": "25 HP",
            "traccion": "2WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/stark-300a-114.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 115,
        "marca": "Hanomag",
        "modelo": "STARK 300P",
        "categoria": "tractores",
        "nombre": "Tractor STARK 300P",
        "descripcion": "Tractor parquero de 25 HP con tracción simple.",
        "caracteristicas": {
            "potencia": "25 HP",
            "traccion": "2WD",
            "tipo": "Parquero"
        },
        "imagen": "img/maquinaria/hanomag/stark-300p-115.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 116,
        "marca": "Hanomag",
        "modelo": "STARK 304A",
        "categoria": "tractores",
        "nombre": "Tractor STARK 304A",
        "descripcion": "Tractor agrícola de 25 HP con doble tracción.",
        "caracteristicas": {
            "potencia": "25 HP",
            "traccion": "4WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/stark-304a-116.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 117,
        "marca": "Hanomag",
        "modelo": "STARK 304CA",
        "categoria": "tractores",
        "nombre": "Tractor STARK 304CA",
        "descripcion": "Tractor agrícola de 25 HP con doble tracción y cabina sin aire acondicionado.",
        "caracteristicas": {
            "potencia": "25 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "cabina": true,
            "aireAcondicionado": false
        },
        "imagen": "img/maquinaria/hanomag/stark-304ca-117.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 118,
        "marca": "Hanomag",
        "modelo": "STARK 500/2A",
        "categoria": "tractores",
        "nombre": "Tractor STARK 500/2A",
        "descripcion": "Tractor agrícola de 50 HP con tracción simple.",
        "caracteristicas": {
            "potencia": "50 HP",
            "traccion": "2WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/stark-500-2a-118.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 119,
        "marca": "Hanomag",
        "modelo": "STARK 500/2CA",
        "categoria": "tractores",
        "nombre": "Tractor STARK 500/2CA",
        "descripcion": "Tractor agrícola de 50 HP con tracción simple y cabina climatizada.",
        "caracteristicas": {
            "potencia": "50 HP",
            "traccion": "2WD",
            "tipo": "Agrícola",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/stark-500-2ca-119.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 120,
        "marca": "Hanomag",
        "modelo": "STARK 500/2P",
        "categoria": "tractores",
        "nombre": "Tractor STARK 500/2P",
        "descripcion": "Tractor parquero de 50 HP con tracción simple.",
        "caracteristicas": {
            "potencia": "50 HP",
            "traccion": "2WD",
            "tipo": "Parquero"
        },
        "imagen": "img/maquinaria/hanomag/stark-500-2p-120.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 121,
        "marca": "Hanomag",
        "modelo": "STARK FR500/4",
        "categoria": "tractores",
        "nombre": "Tractor STARK FR500/4",
        "descripcion": "Tractor frutero de 50 HP con doble tracción y estructura de protección ROPS.",
        "caracteristicas": {
            "potencia": "50 HP",
            "traccion": "4WD",
            "tipo": "Frutero",
            "proteccion": "ROPS"
        },
        "imagen": "img/maquinaria/hanomag/stark-fr500-4-121.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 122,
        "marca": "Hanomag",
        "modelo": "STARK 500/4A",
        "categoria": "tractores",
        "nombre": "Tractor STARK 500/4A",
        "descripcion": "Tractor agrícola de 50 HP con doble tracción y estructura de protección ROPS.",
        "caracteristicas": {
            "potencia": "50 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "proteccion": "ROPS"
        },
        "imagen": "img/maquinaria/hanomag/stark-500-4a-122.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 123,
        "marca": "Hanomag",
        "modelo": "STARK 500/4CA",
        "categoria": "tractores",
        "nombre": "Tractor STARK 500/4CA",
        "descripcion": "Tractor agrícola de 50 HP con doble tracción y cabina con aire acondicionado.",
        "caracteristicas": {
            "potencia": "50 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/stark-500-4ca-123.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 124,
        "marca": "Hanomag",
        "modelo": "STARK 800/4A",
        "categoria": "tractores",
        "nombre": "Tractor STARK 800/4A",
        "descripcion": "Tractor agrícola de 80 HP con doble tracción y estructura de protección ROPS.",
        "caracteristicas": {
            "potencia": "80 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "proteccion": "ROPS"
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 125,
        "marca": "Hanomag",
        "modelo": "STARK 800/4CA",
        "categoria": "tractores",
        "nombre": "Tractor STARK 800/4CA",
        "descripcion": "Tractor agrícola de 80 HP con doble tracción y cabina climatizada.",
        "caracteristicas": {
            "potencia": "80 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/stark-800-4ca-125.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 126,
        "marca": "Hanomag",
        "modelo": "STARK 1000/4CA",
        "categoria": "tractores",
        "nombre": "Tractor STARK 1000/4CA",
        "descripcion": "Tractor de 100 HP con doble tracción y cabina con aire acondicionado.",
        "caracteristicas": {
            "potencia": "100 HP",
            "traccion": "4WD",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/stark-1000-4ca-126.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 127,
        "marca": "Hanomag",
        "modelo": "STARK 1400/4CA",
        "categoria": "tractores",
        "nombre": "Tractor STARK 1400/4CA",
        "descripcion": "Tractor de 140 HP con doble tracción y cabina climatizada.",
        "caracteristicas": {
            "potencia": "140 HP",
            "traccion": "4WD",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/stark-1400-4ca-127.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10506041N.pdf"
    },
    {
        "id": 128,
        "marca": "Hanomag",
        "modelo": "STARK 1800/4CA",
        "categoria": "tractores",
        "nombre": "Tractor STARK 1800/4CA",
        "descripcion": "Tractor de 180 HP con doble tracción y cabina.",
        "caracteristicas": {
            "potencia": "180 HP",
            "traccion": "4WD",
            "cabina": true
        },
        "imagen": "img/maquinaria/hanomag/stark-1800-4ca-128.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10506990N.pdf"
    },
    {
        "id": 129,
        "marca": "Hanomag",
        "modelo": "STARK 2600/4CA",
        "categoria": "tractores",
        "nombre": "Tractor STARK 2600/4CA",
        "descripcion": "Tractor de 260 HP con doble tracción, cabina y sistema hidráulico de circuito cerrado.",
        "caracteristicas": {
            "potencia": "260 HP",
            "traccion": "4WD",
            "cabina": true,
            "bombaHidraulica": "Dual de pistones",
            "circuitoHidraulico": "Cerrado"
        },
        "imagen": "img/maquinaria/hanomag/stark-2600-4ca-129.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 130,
        "marca": "Hanomag",
        "modelo": "STARK HZ754",
        "categoria": "tractores",
        "nombre": "Tractor articulado STARK HZ754",
        "descripcion": "Tractor articulado isodiamétrico de 70 HP con doble tracción.",
        "caracteristicas": {
            "potencia": "70 HP",
            "traccion": "4WD",
            "articulado": true,
            "rodado": "Isodiamétrico"
        },
        "imagen": "img/maquinaria/hanomag/stark-hz754-130.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 131,
        "marca": "Hanomag",
        "modelo": "FR65",
        "categoria": "tractores",
        "nombre": "Tractor frutero FR65",
        "descripcion": "Tractor agrícola frutero de 60 HP con doble tracción y marcha ultralenta.",
        "caracteristicas": {
            "potencia": "60 HP",
            "traccion": "4WD",
            "tipo": "Frutero",
            "ultraLenta": true
        },
        "imagen": "img/maquinaria/hanomag/fr65-131.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 132,
        "marca": "Hanomag",
        "modelo": "TF704",
        "categoria": "tractores",
        "nombre": "Tractor frutero TF704",
        "descripcion": "Tractor frutero especial de 70 HP con doble tracción y marcha ultralenta.",
        "caracteristicas": {
            "potencia": "70 HP",
            "traccion": "4WD",
            "tipo": "Frutero",
            "ultraLenta": true
        },
        "imagen": "img/maquinaria/hanomag/tf704-132.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10508248N.pdf"
    },
    {
        "id": 133,
        "marca": "Hanomag",
        "modelo": "TR45",
        "categoria": "tractores",
        "nombre": "Tractor TR45",
        "descripcion": "Tractor agrícola de 40 HP con doble tracción.",
        "caracteristicas": {
            "potencia": "40 HP",
            "traccion": "4WD",
            "tipo": "Agrícola"
        },
        "imagen": "img/maquinaria/hanomag/tr45-133.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10516504N.pdf"
    },
    {
        "id": 134,
        "marca": "Hanomag",
        "modelo": "TR80",
        "categoria": "tractores",
        "nombre": "Tractor TR80",
        "descripcion": "Tractor agrícola de 80 HP con tracción simple y estructura de protección ROPS.",
        "caracteristicas": {
            "potencia": "80 HP",
            "traccion": "2WD",
            "tipo": "Agrícola",
            "proteccion": "ROPS"
        },
        "imagen": "img/maquinaria/hanomag/tr80-134.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10516520N.pdf"
    },
    {
        "id": 135,
        "marca": "Hanomag",
        "modelo": "TR85",
        "categoria": "tractores",
        "nombre": "Tractor TR85",
        "descripcion": "Tractor agrícola de 80 HP con doble tracción y estructura de protección ROPS.",
        "caracteristicas": {
            "potencia": "80 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "proteccion": "ROPS"
        },
        "imagen": "img/maquinaria/hanomag/tr85-135.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10516524N.pdf"
    },
    {
        "id": 136,
        "marca": "Hanomag",
        "modelo": "TR115",
        "categoria": "tractores",
        "nombre": "Tractor TR115",
        "descripcion": "Tractor agrícola de 100 HP con doble tracción y estructura de protección ROPS.",
        "caracteristicas": {
            "potencia": "100 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "proteccion": "ROPS"
        },
        "imagen": "img/maquinaria/hanomag/tr115-136.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10516530N.pdf"
    },
    {
        "id": 137,
        "marca": "Hanomag",
        "modelo": "TR115CA",
        "categoria": "tractores",
        "nombre": "Tractor TR115CA",
        "descripcion": "Tractor agrícola de 100 HP con doble tracción y cabina climatizada.",
        "caracteristicas": {
            "potencia": "100 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/tr115ca-137.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10516532.1N.pdf"
    },
    {
        "id": 138,
        "marca": "Hanomag",
        "modelo": "TR145CA",
        "categoria": "tractores",
        "nombre": "Tractor TR145CA",
        "descripcion": "Tractor agrícola de 130 HP con doble tracción y cabina con aire acondicionado.",
        "caracteristicas": {
            "potencia": "130 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/tr145ca-138.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10516548.1N.pdf"
    },
    {
        "id": 139,
        "marca": "Hanomag",
        "modelo": "TR145CA D",
        "categoria": "tractores",
        "nombre": "Tractor TR145CA Dual",
        "descripcion": "Tractor agrícola de 130 HP con doble tracción, configuración Dual y cabina climatizada.",
        "caracteristicas": {
            "potencia": "130 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "configuracion": "Dual",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "",
        "fichaTecnica": ""
    },
    {
        "id": 140,
        "marca": "Hanomag",
        "modelo": "TR175CA",
        "categoria": "tractores",
        "nombre": "Tractor TR175CA",
        "descripcion": "Tractor agrícola de 160 HP con doble tracción y cabina climatizada.",
        "caracteristicas": {
            "potencia": "160 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/tr175ca-140.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10516558N.pdf"
    },
    {
        "id": 141,
        "marca": "Hanomag",
        "modelo": "TR195CA",
        "categoria": "tractores",
        "nombre": "Tractor TR195CA Dual",
        "descripcion": "Tractor agrícola de 180 HP con doble tracción, configuración Dual y cabina climatizada.",
        "caracteristicas": {
            "potencia": "180 HP",
            "traccion": "4WD",
            "tipo": "Agrícola",
            "configuracion": "Dual",
            "cabina": true,
            "aireAcondicionado": true
        },
        "imagen": "img/maquinaria/hanomag/tr195ca-141.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 142,
        "marca": "Hanomag",
        "modelo": "DESM 1,5",
        "categoria": "implementos",
        "nombre": "Cespera DESM 1,5",
        "descripcion": "Cespera de 1,5 metros con cuatro ruedas y enganche de tres puntos.",
        "caracteristicas": {
            "anchoTrabajo": "1,5 m",
            "cantidadRuedas": 4,
            "enganche": "Tres puntos"
        },
        "imagen": "img/maquinaria/hanomag/desm-1-5-142.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 143,
        "marca": "Hanomag",
        "modelo": "DESM 1,5I",
        "categoria": "implementos",
        "nombre": "Cespera invertida DESM 1,5I",
        "descripcion": "Cespera invertida de 1,5 metros con cuatro ruedas y enganche de tres puntos.",
        "caracteristicas": {
            "anchoTrabajo": "1,5 m",
            "cantidadRuedas": 4,
            "enganche": "Tres puntos",
            "tipo": "Invertida"
        },
        "imagen": "img/maquinaria/hanomag/desm-1-5i-143.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 144,
        "marca": "Hanomag",
        "modelo": "DESM 1,7",
        "categoria": "implementos",
        "nombre": "Cespera DESM 1,7",
        "descripcion": "Cespera de 1,7 metros con una rueda y enganche de tres puntos.",
        "caracteristicas": {
            "anchoTrabajo": "1,7 m",
            "cantidadRuedas": 1,
            "enganche": "Tres puntos"
        },
        "imagen": "img/maquinaria/hanomag/desm-1-7-144.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 145,
        "marca": "Hanomag",
        "modelo": "H104",
        "categoria": "palas",
        "nombre": "Pala cargadora H104",
        "descripcion": "Pala cargadora de 40 HP con capacidad de carga de 1000 kg y protección ROPS.",
        "caracteristicas": {
            "potencia": "40 HP",
            "capacidadBalde": "0,50 m³ aprox.",
            "capacidadCarga": "1000 kg",
            "proteccion": "ROPS"
        },
        "imagen": "img/maquinaria/hanomag/h104-145.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 146,
        "marca": "Hanomag",
        "modelo": "H104C",
        "categoria": "palas",
        "nombre": "Pala cargadora H104C",
        "descripcion": "Pala cargadora de 40 HP con capacidad de carga de 1000 kg y cabina sin aire acondicionado.",
        "caracteristicas": {
            "potencia": "40 HP",
            "capacidadBalde": "0,50 m³ aprox.",
            "capacidadCarga": "1000 kg",
            "cabina": true,
            "aireAcondicionado": false
        },
        "imagen": "img/maquinaria/hanomag/h104c-146.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 147,
        "marca": "Hanomag",
        "modelo": "E143",
        "categoria": "autoelevadores",
        "nombre": "Elevador articulado E143",
        "descripcion": "Elevador articulado de 40 HP con doble tracción, capacidad de 2000 kg y elevación de 4 metros.",
        "caracteristicas": {
            "potencia": "40 HP",
            "traccion": "4WD",
            "capacidadCarga": "2000 kg",
            "alturaElevacion": "4 m",
            "articulado": true,
            "desplazador": true,
            "cabina": true,
            "aireAcondicionado": false
        },
        "imagen": "img/maquinaria/hanomag/e143-147.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10530050N.pdf"
    },
    {
        "id": 148,
        "marca": "Hanomag",
        "modelo": "E100/4 II",
        "categoria": "autoelevadores",
        "nombre": "Elevador articulado E100/4 II",
        "descripcion": "Elevador articulado todo terreno con doble tracción, capacidad de 2500 kg y elevación de 4 metros.",
        "caracteristicas": {
            "traccion": "4WD",
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "4 m",
            "articulado": true,
            "todoTerreno": true,
            "proteccion": "ROPS"
        },
        "imagen": "img/maquinaria/hanomag/e100-4-ii-148.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10582116N.pdf"
    },
    {
        "id": 149,
        "marca": "Hanomag",
        "modelo": "E100/4C II",
        "categoria": "autoelevadores",
        "nombre": "Elevador articulado E100/4C II",
        "descripcion": "Elevador articulado todo terreno con cabina, capacidad de 2500 kg y elevación de 4 metros.",
        "caracteristicas": {
            "traccion": "4WD",
            "capacidadCarga": "2500 kg",
            "alturaElevacion": "4 m",
            "articulado": true,
            "todoTerreno": true,
            "cabina": true
        },
        "imagen": "img/maquinaria/hanomag/e100-4c-ii-149.jpg",
        "fichaTecnica": "https://www.hanomag.com.ar/ficha_tecnica/10582116IIN.pdf"
    },
    {
        "id": 150,
        "marca": "Hanomag",
        "modelo": "BURGER K10",
        "categoria": "excavadoras",
        "nombre": "Excavadora BURGER K10",
        "descripcion": "Excavadora compacta de 1000 kg con joystick hidráulico y motor COOP.",
        "caracteristicas": {
            "peso": "1000 kg",
            "motor": "COOP",
            "joystick": "Hidráulico"
        },
        "imagen": "img/maquinaria/hanomag/burger-k10-150.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 151,
        "marca": "Hanomag",
        "modelo": "BURGER K15",
        "categoria": "excavadoras",
        "nombre": "Excavadora BURGER K15",
        "descripcion": "Excavadora compacta de 1200 kg con motor diésel COOP de 10 HP.",
        "caracteristicas": {
            "peso": "1200 kg",
            "potencia": "10 HP",
            "motor": "COOP",
            "combustible": "Diésel"
        },
        "imagen": "img/maquinaria/hanomag/burger-k15-151.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 152,
        "marca": "Hanomag",
        "modelo": "BURGER K20",
        "categoria": "excavadoras",
        "nombre": "Excavadora BURGER K20",
        "descripcion": "Excavadora compacta de 1800 kg con motor Laidong de 18 kW.",
        "caracteristicas": {
            "peso": "1800 kg",
            "potencia": "18 kW",
            "motor": "Laidong"
        },
        "imagen": "img/maquinaria/hanomag/burger-k20-152.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 153,
        "marca": "Hanomag",
        "modelo": "BURGER K30",
        "categoria": "excavadoras",
        "nombre": "Excavadora BURGER K30",
        "descripcion": "Excavadora compacta de 2700 kg con motor Shanchai.",
        "caracteristicas": {
            "peso": "2700 kg",
            "motor": "Shanchai"
        },
        "imagen": "img/maquinaria/hanomag/burger-k30-153.jpg",
        "fichaTecnica": ""
    },
    {
        "id": 154,
        "marca": "Hanomag",
        "modelo": "VOGEL 10",
        "categoria": "palas",
        "nombre": "Mini pala VOGEL 10",
        "descripcion": "Mini pala especial con balde de 0,15 metros cúbicos.",
        "caracteristicas": {
            "capacidadBalde": "0,15 m³",
            "tipo": "Mini pala especial"
        },
        "imagen": "img/maquinaria/hanomag/vogel-10-154.jpg",
        "fichaTecnica": ""
    }
];
