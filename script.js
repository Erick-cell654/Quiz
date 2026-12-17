// Edita estas preguntas con tus propios datos
const preguntas = [
    {
        pregunta: "¿Cuál es mi anime favorito?",
        opciones: ["Shingeki no Kyojin", "Dragon ball", "Bleach", "Naruto"],
        correcta: 0 // Índice de la respuesta correcta (0 = Pizza, 1 = Sushi, etc.)
    },
    {
        pregunta: "¿En que fecha nací?",
        opciones: ["05/07/2009", "05/05/2008", "06/05/2009", "05/06/2009"],
        correcta: 3
    },
    {
        pregunta: "¿Cuál es mi color favorito?",
        opciones: ["Azul", "Negro", "Verde", "Morado"],
        correcta: 0
    },
    {
        pregunta: "¿Cuánto duró mi relación mas larga?",
        opciones: ["1 día", "6 meses", "3 meses", "1 año"],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es mi comida favorita?",
        opciones: ["Arroz con pollo", "Papas fritas", "Las menores", "Todas son correctas"],
        correcta: 3
    }, 

    {
        pregunta: "¿De que lado soy politicamente?",
        opciones: ["De derecha", "De izquierda", "Centro", "Ninguno"],
        correcta: 2
    },

    {
        pregunta: "¿Que me gusta más?",
        opciones: ["Los autos", "Los dinosaurios", "Sonic", "Programar"],
        correcta: 1
    },

    {
        pregunta: "¿En que año empecé a hacer deporte?",
        opciones: ["2022", "2025", "2023", "2024"],
        correcta: 0
    },

    
    {
        pregunta: "¿Cuantas personas he besado en 2026?",
        opciones: ["1", "0", "4", "2"],
        correcta: 2
    },

    {
        pregunta: "¿Con cuantas menores he estado?",
        opciones: ["3", "0", "6", "2"],
        correcta: 0
    },

    {
        pregunta: "¿Cual de estas afirmaciones es verdadera?",
        opciones: ["Me encantan los completos", "Tengo sida", "Me vi todo One Piece", "Tengo fimosis"],
        correcta: 3
    }
];

let preguntaActual = 0;
let puntaje = 0;

// Elementos del DOM
const secInicio = document.getElementById("inicio");
const secJuego = document.getElementById("juego");
const secResultado = document.getElementById("resultado");

const txtNumeroPregunta = document.getElementById("numeroPregunta");
const txtContador = document.getElementById("contador");
const barraRelleno = document.getElementById("relleno");
const txtPregunta = document.getElementById("pregunta");
const divAlternativas = document.getElementById("alternativas");

function comenzarQuiz() {
    secInicio.classList.add("oculto");
    secJuego.classList.remove("oculto");
    cargarPregunta();
}

function cargarPregunta() {
    const datos = preguntas[preguntaActual];
    
    // Actualizar textos y barra de progreso
    txtNumeroPregunta.textContent = `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;
    txtContador.textContent = `Puntos: ${puntaje}`;
    const porcentaje = ((preguntaActual) / preguntas.length) * 100;
    barraRelleno.style.width = `${porcentaje}%`;

    txtPregunta.textContent = datos.pregunta;
    divAlternativas.innerHTML = "";

    // Crear botones de opciones
    datos.opciones.forEach((opcion, indice) => {
        const boton = document.createElement("button");
        boton.textContent = opcion;
        boton.classList.add("opcion-btn");
        boton.onclick = () => verificarRespuesta(indice, boton);
        divAlternativas.appendChild(boton);
    });
}

function verificarRespuesta(indiceSeleccionado, botonSeleccionado) {
    const indiceCorrecto = preguntas[preguntaActual].correcta;
    const todosLosBotones = divAlternativas.querySelectorAll("button");

    // Deshabilitar todos los botones para evitar múltiples clics
    todosLosBotones.forEach(btn => btn.disabled = true);

    if (indiceSeleccionado === indiceCorrecto) {
        botonSeleccionado.classList.add("correcta");
        puntaje++;
        txtContador.textContent = `Puntos: ${puntaje}`;
    } else {
        botonSeleccionado.classList.add("incorrecta");
        // Mostrar cuál era la correcta
        todosLosBotones[indiceCorrecto].classList.add("correcta");
    }

    // Esperar 1.2 segundos antes de pasar a la siguiente pregunta
    setTimeout(() => {
        preguntaActual++;
        if (preguntaActual < preguntas.length) {
            cargarPregunta();
        } else {
            mostrarResultado();
        }
    }, 1200);
}

function mostrarResultado() {
    barraRelleno.style.width = "100%";
    secJuego.classList.add("oculto");
    secResultado.classList.remove("oculto");

    const divPuntuacion = document.getElementById("puntuacion");
    const txtMensaje = document.getElementById("mensaje");

    divPuntuacion.textContent = `${puntaje} / ${preguntas.length}`;

    // Mensaje personalizado según puntaje
    const porcentaje = (puntaje / preguntas.length) * 100;
    if (porcentaje === 100) {
        txtMensaje.textContent = "¡Increíble! Me conoces a la perfección.";
    } else if (porcentaje >= 60) {
        txtMensaje.textContent = "¡Bastante bien! Se nota que me prestas atención.";
    } else {
        txtMensaje.textContent = "Mmm... parece que tenemos que conversar más seguido.";
    }
}
