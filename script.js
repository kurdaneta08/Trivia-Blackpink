// ==========================================
// 1. SELECTORES Y VARIABLES DE ESTADO / DATOS
// ==========================================

// Selectores del DOM
const contenedorPreguntas = document.getElementById("preguntas-container"); // Contenedor padre de los bloques de preguntas
const tarjetaMensaje = document.getElementById("resultado-mensaje");
const tituloMensaje = document.getElementById("mensaje-titulo");
const textoMensaje = document.getElementById("mensaje-texto");
const coreanoMensaje = document.getElementById("mensaje-coreano");
const btnReiniciar = document.getElementById("btn-reiniciar");

// Datos de la trivia (Constantes)
const pregunta1 = [
  { texto: "2015", esCorrecta: false },
  { texto: "2016", esCorrecta: true },
  { texto: "2017", esCorrecta: false },
  { texto: "2018", esCorrecta: false }
];

const pregunta2 = [
  { texto: "DDU-DU DDU-DU", esCorrecta: false },
  { texto: "Kill This Love", esCorrecta: false },
  { texto: "How You Like That", esCorrecta: false },
  { texto: "BOOMBAYAH", esCorrecta: true }
];

const pregunta3 = [
  { texto: "ARMY", esCorrecta: false },
  { texto: "BLINK", esCorrecta: true },
  { texto: "ONCE", esCorrecta: false },
  { texto: "ReVeluv", esCorrecta: false }
];

const pregunta4 = [
  { texto: "4 integrantes", esCorrecta: true },
  { texto: "3 integrantes", esCorrecta: false },
  { texto: "5 integrantes", esCorrecta: false },
  { texto: "6 integrantes", esCorrecta: false }
];

const enunciados = [
  "¿En qué año debutó BLACKPINK?",
  "¿Cuál fue su canción de debut?",
  "¿Cómo se llama el fandom oficial?",
  "¿Cuántas integrantes tiene el grupo?"
];

const todasLasPreguntas = [pregunta1, pregunta2, pregunta3, pregunta4];

// Estado dinámico de la aplicación
const resultados = [false, false, false, false];


// ==========================================
// 2. EVENTOS (addEventListener)
// ==========================================

// Evento para capturar los clics en los botones de las opciones (Delegación de eventos)
if (contenedorPreguntas) {
  contenedorPreguntas.addEventListener("click", manejarClicOpcion);
}

// Evento para reiniciar la trivia
if (btnReiniciar) {
  btnReiniciar.addEventListener("click", reiniciarTrivia);
}


// ==========================================
// 3. FUNCIONES
// ==========================================

// Manejador del evento de clic en cualquier botón de opción
function manejarClicOpcion(evento) {
  const botonSeleccionado = evento.target.closest(".option-btn");

  // Si el elemento cliqueado no es un botón de opción, no hace nada
  if (!botonSeleccionado) return;

  const indicePregunta = parseInt(botonSeleccionado.dataset.pregunta, 10);
  const esCorrecta = botonSeleccionado.dataset.correcta === "true";

  seleccionarOpcion(indicePregunta, esCorrecta, botonSeleccionado);
}

// Procesa la opción seleccionada y actualiza estilos
function seleccionarOpcion(indicePregunta, esCorrecta, botonSeleccionado) {
  resultados[indicePregunta] = esCorrecta;

  const contenedorOpciones = botonSeleccionado.parentElement;
  const botonesDelGrupo = contenedorOpciones.querySelectorAll(".option-btn");

  botonesDelGrupo.forEach((btn) => btn.classList.remove("selected"));
  botonSeleccionado.classList.add("selected");

  actualizarContador();
}

// Calcula puntaje y actualiza la tarjeta de mensaje
function actualizarContador() {
  const correctas = resultados.filter((esCorrecta) => esCorrecta === true).length;

  document.querySelector(".score-value").textContent = `${correctas} / ${todasLasPreguntas.length}`;

  tarjetaMensaje.classList.remove("hidden");

  if (correctas === 4) {
    tituloMensaje.textContent = "TODAS LAS RESPUESTAS CORRECTAS";
    textoMensaje.textContent = "FELICIDADES ERES TODA UNA BLINK";
    coreanoMensaje.textContent = "아주 좋아";
  } else if (correctas === 2 || correctas === 3) {
    tituloMensaje.textContent = "2 A 3 RESPUESTAS CORRECTAS";
    textoMensaje.textContent = "SIGUE INVESTIGANDO PARA CONVERTIRTE EN UNA BLINK";
    coreanoMensaje.textContent = "행운";
  } else {
    tituloMensaje.textContent = "DE 0 A 1 RESPUESTA CORRECTA";
    textoMensaje.textContent = "SUERTE A LA PROXIMA";
    coreanoMensaje.textContent = "힘내!";
  }
}

// Reinicia el estado y la interfaz
function reiniciarTrivia() {
  resultados.fill(false);

  const todosLosBotones = document.querySelectorAll(".option-btn");
  todosLosBotones.forEach((btn) => btn.classList.remove("selected"));

  tarjetaMensaje.classList.add("hidden");
  actualizarContador();
}

// Construye y renderiza las preguntas usando atributos data-* en lugar de onclick
function mostrarPreguntas() {
  const bloques = document.querySelectorAll(".question-block");

  todasLasPreguntas.forEach((opcionesRespuesta, indicePregunta) => {
    const bloqueActual = bloques[indicePregunta];

    if (bloqueActual) {
      const botonesHTML = opcionesRespuesta
        .map(
          (opcion) => `
            <button 
              type="button" 
              class="option-btn" 
              data-pregunta="${indicePregunta}" 
              data-correcta="${opcion.esCorrecta}">
              ${opcion.texto}
            </button>`
        )
        .join("");

      bloqueActual.innerHTML = `
        <div class="question-title">
          <span class="q-badge">${indicePregunta + 1}</span>
          ${enunciados[indicePregunta]}
        </div>
        <div class="options-grid">
          ${botonesHTML}
        </div>`;
    }
  });
}


// ==========================================
// 4. MOSTRAR RESULTADOS / RENDERIZAR HTML
// ==========================================

mostrarPreguntas();