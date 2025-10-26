import { SesionService } from "../services/sesion.service.js";
import { configuracionNiveles } from "../config/niveles.config.js";

// Obtener el nivel que el usuario seleccionó en la pantalla de bienvenida
const nivelSeleccionado = localStorage.getItem('nivelSeleccionado') || 'principiante';

const usuario = SesionService.obtenerUsuarioLogueado();
const nombre_jugador = document.getElementById('nombre-jugador');
nombre_jugador.textContent = usuario.nombre;
nombre_jugador.style.fontWeight = "bold"; 
nombre_jugador.style.textTransform = "uppercase"; 

console.log("Inicia el juego:", usuario.nombre);
console.log(nivelSeleccionado);

// ============================
// 1: CONFIGURACIÓN DE NIVELES 
// ============================
// Obtener la configuración del nivel seleccionado
const nivelConfig = configuracionNiveles[nivelSeleccionado];
console.log('El nivel seleccionado es:', nivelConfig);

// ========================
// 2: VARIABLES DEL JUEGO
// ========================
const puntosPorVictoria = nivelConfig.puntosPorVictoria;
let victoriasJugador = 0;
let victoriasOrdenador = 0;
let empates = 0;
let rondaNumero = 0;
let puntuacionTotal = 0;
let tiempoRestante = nivelConfig.tiempo; // Usar el tiempo del nivel
let intervaloTemporizador = null;
let juegoActivo = true;
let intervaloAleatorio = null, jugadaAleatoriaActual = null;

// Mapeo de jugadas a emojis
const emojis = {
piedra: '✊',
papel: '✋',
tijera: '✌️'
};

// =======================================
// 3: REFERENCIAS AL DOM
// =======================================
const temporizadorElemento = document.getElementById('temporizador');
const infoNivelElemento = document.getElementById('textoNivel');
const puntosJugador = document.getElementById('puntosJugador');
const puntosOrdenador = document.getElementById('puntosOrdenador');
const rondaActual = document.getElementById('rondaActual');
const eleccionJugador = document.getElementById('eleccionJugador');
const eleccionOrdenador = document.getElementById('eleccionOrdenador');
const mensajeRonda = document.getElementById('mensajeRonda');
const zonaJugador = document.getElementById('zonaJugador');

//===========================
// 4: INICIALIZAR LA INTERFAZ
//===========================
function inicializarInterfaz() {
// Mostrar la configuración del nivel en pantalla
infoNivelElemento.innerHTML = `
       Nivel: <strong>${nivelConfig.nombre}</strong> | 
       Objetivo: <strong>${nivelConfig.objetivoVictorias} victorias</strong> | 
       Puntos: <strong>+${nivelConfig.puntosPorVictoria} por victoria</strong>
`;

// Establecer el tiempo inicial
temporizadorElemento.textContent = tiempoRestante;
}

//========================================
// 5: INICIAR EL TEMPORIZADOR (AUTOMÁTICO)
//========================================
function iniciarTemporizador() {
       console.log('Temporizador iniciado:', tiempoRestante, 'segundos');

       intervaloTemporizador = setInterval(function() {
              tiempoRestante--;
              temporizadorElemento.textContent = tiempoRestante;
              
              // Si quedan 10 segundos o menos, marcar como urgente
              if (tiempoRestante <= 10) {
              temporizadorElemento.classList.add('urgente');
              }
              
               // Si el tiempo llega a 0, detener el temporizador y finalizar el juego
              if (tiempoRestante <= 0) {
              clearInterval(intervaloTemporizador); // Detener intervalo
              finalizarJuego('tiempo'); // Llamar a la función final del juego
              }
       }, 1000); // Se ejecuta cada 1000ms (1 segundo)
}

//=============================
// 6: INICIA LOS EVENTOS 
//=============================
// Evento 1. Iniciar ruleta al pasar el ratón por la zona del jugador
zonaJugador.addEventListener('mouseover', () => {
       if (!juegoActivo || intervaloAleatorio) return;
       const opciones = ['piedra', 'papel', 'tijera'];
       intervaloAleatorio = setInterval(() => {
       const opcionAleatoria = opciones[Math.floor(Math.random() * 3)];
       jugadaAleatoriaActual = opcionAleatoria;
       eleccionJugador.textContent = emojis[opcionAleatoria];
       }, 100);
});

 // Evento 2. Detener la ruleta al sacar el ratón
zonaJugador.addEventListener('mouseout', () => {
       clearInterval(intervaloAleatorio);
       intervaloAleatorio = null;
       jugadaAleatoriaActual = null;
       if (juegoActivo) {
       eleccionJugador.textContent = '❓';
       }
});

// Evento 3. Jugar al hacer clic en el emoji
eleccionJugador.addEventListener('click', () => {
       if (!juegoActivo || !jugadaAleatoriaActual) return;
       clearInterval(intervaloAleatorio);
       intervaloAleatorio = null;
       const jugadaElegida = jugadaAleatoriaActual;
       jugadaAleatoriaActual = null;
       jugarRonda(jugadaElegida);
});

// Evento 4. Jugar con teclado (sin cambios)
document.addEventListener('keydown', e => {
       if (!juegoActivo) return;
       const tecla = e.key.toLowerCase();
       let jugada = null;
       if (tecla === 'p') jugada = 'piedra';
       if (tecla === 'a') jugada = 'papel';
       if (tecla === 't') jugada = 'tijera';
       if (jugada) {
       clearInterval(intervaloAleatorio);
       jugarRonda(jugada);
       }
});

//=====================================
// 7: INICIA EL JUEGO (LÓGICA DE JUEGO)
//===================================== 
 function jugarRonda(jugadaJugador) {
       deshabilitarControl();
       const opciones = ['piedra', 'papel', 'tijera'];
       const jugadaOrdenador = opciones[Math.floor(Math.random() * 3)];
       eleccionJugador.textContent = emojis[jugadaJugador];
       eleccionOrdenador.textContent = emojis[jugadaOrdenador];
       const resultado = determinarGanador(jugadaJugador, jugadaOrdenador);

       if (resultado === 'jugador') {
              victoriasJugador++;
              puntuacionTotal += puntosPorVictoria;
              mostrarMensaje('¡GANASTE ESTA RONDA! 🎉', 'ganaste');
       } else if (resultado === 'ordenador') {
              victoriasOrdenador++;
              mostrarMensaje('😭 PERDISTE ESTA RONDA 😢', 'perdiste');
       } else {
              empates++;
              mostrarMensaje('¡EMPATE! 🤝', 'empate');
       }
       actualizarInterfaz();
       const victoriasNecesarias = nivelConfig.objetivoVictorias;
       if (victoriasJugador >= victoriasNecesarias || victoriasOrdenador >= victoriasNecesarias) {
              setTimeout(() => finalizarJuego(victoriasJugador >= victoriasNecesarias ? 'jugador' : 'ordenador'), 2000);
       } else {
              rondaNumero++;
              setTimeout(() => { reiniciarMensajes(); habilitarControl(); }, 1000);
       }
}

// 7.1 Determina el ganador
function determinarGanador(jugador, ordenador) {
       if (jugador === ordenador) {
       return 'empate';
       }

       if (
       (jugador === 'piedra' && ordenador === 'tijera') ||
       (jugador === 'papel' && ordenador === 'piedra') ||
       (jugador === 'tijera' && ordenador === 'papel')
       ) {
              return 'jugador';
       } else {
              return 'ordenador';
       }
}

// 7.2 Mostramos mensaje con el ganador de cada ronda
function mostrarMensaje(texto, tipo) {
       mensajeRonda.textContent = texto;
       mensajeRonda.className = 'mensaje-ronda ' + tipo;
}

// 7.3 Actualizamos la información en la interfaz
function actualizarInterfaz() {
       puntosJugador.textContent = victoriasJugador;
       puntosOrdenador.textContent = victoriasOrdenador;
       rondaActual.textContent = 'Ronda ' + rondaNumero;
}

// 7.4 Reiniciamos los mensajes para seguir jugando
function reiniciarMensajes() {
       eleccionJugador.textContent = '❓';
       eleccionOrdenador.textContent = '❓';
       mensajeRonda.textContent = '¡Pasa el ratón sobre el ❓ para empezar!';
       mensajeRonda.className = 'mensaje-ronda';
       actualizarInterfaz();
}

// 7.5 Deshabilitamos el control para jugar
function deshabilitarControl() {
       juegoActivo = false;
       zonaJugador.style.cursor = 'not-allowed';
}

// 7.6 habilitamos el control para decir los resultados después de una ronda
function habilitarControl() {
       juegoActivo = true;
       zonaJugador.style.cursor = 'pointer';
}


//================================================
// 8 TERMINAMOS EL JUEGO POR GANADOR O POR TIEMPO
//================================================
function finalizarJuego(ganador) {
       juegoActivo = false;
       let mensajeFinal = '';

       // Envia los datos a resultados
       if (ganador === 'jugador') {
              mensajeFinal = `🎉 ¡FELICIDADES! ¡GANASTE, ${usuario.nombre}! 💪🥳`;
       } else if (ganador === 'ordenador') {
              mensajeFinal = `😢 ¡PERDISTE!, ${usuario.nombre} El ordenador ganó.`;
       } else if (ganador === 'tiempo') {
              if (victoriasJugador > victoriasOrdenador) {
                     mensajeFinal = `⏰ ¡Se acabó el tiempo! 🎉 ¡Ganaste, ${usuario.nombre}! 🥳`;
              } else if (victoriasOrdenador > victoriasJugador) {
                     mensajeFinal = '⏰ 👎 ¡Se acabó el tiempo! ¡Gana el ordenador! 😭';
              } else {
                     mensajeFinal = '⏰ 😪 ¡Se acabó el tiempo! ¡Empate! 🥱';
              }
       }

       //Creamos un objeto con los resultados
       const resultadosPartida = {
              nombreUsuario: usuario.nombre,
              nivel: nivelConfig.nombre,
              victorias: victoriasJugador,
              derrotas: victoriasOrdenador,
              empates: empates,
              rondas: rondaNumero,
              puntuacion: puntuacionTotal,
              mensaje: mensajeFinal 
       }

       // Guardamos el objeto en el sessionStorage
       sessionStorage.setItem('resultadosUltimaPartida', JSON.stringify(resultadosPartida));

       setTimeout(() => {
       window.location.href = "resultados.html";
       }, 1500);
}

// --- LLAMADAS INICIALES ---
inicializarInterfaz(); // <--- Iniciamos la interfaz
iniciarTemporizador(); // ¡El temporizador se inicia automáticamente!