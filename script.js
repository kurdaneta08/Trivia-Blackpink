// Arreglos de respuestas definidos como constantes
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
const resultados = [false, false, false, false];

// 1. Renderizar las preguntas
function mostrarPreguntas() {
  const bloques = document.querySelectorAll(".question-block");

  todasLasPreguntas.forEach(function(opcionesRespuesta, indicePregunta) {
    const bloqueActual = bloques[indicePregunta];

    if (bloqueActual) {
      let botonesHTML = "";

      opcionesRespuesta.forEach(function(opcion) {
        botonesHTML += 
          '<button type="button" class="option-btn" onclick="seleccionarOpcion(' + 
            indicePregunta + ', ' + opcion.esCorrecta + ', this)">' + 
            opcion.texto + 
          '</button>';
      });

      bloqueActual.innerHTML = 
        '<div class="question-title">' +
          '<span class="q-badge">' + (indicePregunta + 1) + '</span>' +
          enunciados[indicePregunta] +
        '</div>' +
        '<div class="options-grid">' +
          botonesHTML +
        '</div>';
    }
  });
}

// 2. Manejar selección de opciones
function seleccionarOpcion(indicePregunta, esCorrecta, botonSeleccionado) {
  resultados[indicePregunta] = esCorrecta;

  const contenedorOpciones = botonSeleccionado.parentElement;
  const botonesDelGrupo = contenedorOpciones.querySelectorAll(".option-btn");

  botonesDelGrupo.forEach(function(btn) {
    btn.classList.remove("selected");
  });

  botonSeleccionado.classList.add("selected");
  actualizarContador();
}

// 3. Calcular puntaje y mostrar mensaje final correspondiente
function actualizarContador() {
  let correctas = 0;

  resultados.forEach(function(esCorrecta) {
    if (esCorrecta === true) {
      correctas++;
    }
  });

  document.querySelector(".score-value").textContent = correctas + " / " + todasLasPreguntas.length;

  // Elementos de la tarjeta de mensaje
  const tarjetaMensaje = document.getElementById("resultado-mensaje");
  const titulo = document.getElementById("mensaje-titulo");
  const texto = document.getElementById("mensaje-texto");
  const coreano = document.getElementById("mensaje-coreano");

  // Mostrar el contenedor de mensaje
  tarjetaMensaje.classList.remove("hidden");

  // Evaluación de puntajes según la imagen
  if (correctas === 4) {
    titulo.textContent = "TODAS LAS RESPUESTAS CORRECTAS";
    texto.textContent = "FELICIDADES ERES TODA UNA BLINK";
    coreano.textContent = "아주 좋아";
  } else if (correctas === 2 || correctas === 3) {
    titulo.textContent = "2 A 3 RESPUESTAS CORRECTAS";
    texto.textContent = "SIGUE INVESTIGANDO PARA CONVERTIRTE EN UNA BLINK";
    coreano.textContent = "행운";
  } else {
    // Para 0 o 1 respuesta correcta
    titulo.textContent = "DE 0 A 1 RESPUESTA CORRECTA";
    texto.textContent = "SUERTE A LA PROXIMA";
    coreano.textContent = "힘내!";
  }
}

// 4. Reiniciar la trivia
function reiniciarTrivia() {
  resultados.forEach(function(_, i) {
    resultados[i] = false;
  });

  const todosLosBotones = document.querySelectorAll(".option-btn");
  todosLosBotones.forEach(function(btn) {
    btn.classList.remove("selected");
  });

  document.getElementById("resultado-mensaje").classList.add("hidden");
  actualizarContador();
}

mostrarPreguntas();