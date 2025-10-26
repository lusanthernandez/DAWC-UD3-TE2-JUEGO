// ===============================================================
// TRAEMOS DEL sessionStorage los resultados guardados en el juego
// ===============================================================
const resultadosString = sessionStorage.getItem('resultadosUltimaPartida');
const resultados = JSON.parse(resultadosString);
console.log('Los resultados son los siguientes: ',  resultados);

// =======================================
// REFERENCIAS AL DOM
// =======================================
const mensajeResultado = document.getElementById('mensajeResultado');
const modoFinal = document.getElementById('modoFinal');
const victoriasNombreJugador = document.getElementById('victoriasNombreJugador');
const victoriasJugadorFinal = document.getElementById('victoriasJugadorFinal');
const derrotas = document.getElementById('derrotas');
const empatesFinal = document.getElementById('empatesFinal');
const rondasTotales = document.getElementById('rondasTotales');
const puntosTotales = document.getElementById('puntosTotales');
const botonJugarDeNuevo = document.getElementById('botonJugarDeNuevo');
const botonCambiarModo = document.getElementById('botonCambiarModo');
const botonSalir = document.getElementById('botonSalir');

// =======================================
// MOSTRAMOS LOS RESULTADOS
// =======================================
mensajeResultado.textContent = resultados.mensaje;
modoFinal.textContent = resultados.nivel;
victoriasNombreJugador.textContent = `Tus victorias ${resultados.nombreUsuario}: `;
victoriasJugadorFinal.textContent = resultados.victorias;
derrotas.textContent = resultados.derrotas;
empatesFinal.textContent = resultados.empates;
rondasTotales.textContent = resultados.rondas;
puntosTotales.textContent = resultados.puntuacion;

// =======================================
// OPCIONES FINALES
// =======================================
botonJugarDeNuevo.addEventListener('click', () => {
    setTimeout(() => {
       window.location.href = "juego.html";
       }, 1500);
})

botonCambiarModo.addEventListener('click', () => {
    setTimeout(() => {
       window.location.href = "bienvenida.html";
       }, 1500);
})

botonSalir.addEventListener('click', () => {
    setTimeout(() => {
       window.location.href = "../index.html";
       }, 1500);
})
