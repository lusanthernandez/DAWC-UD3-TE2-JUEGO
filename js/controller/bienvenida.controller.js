import { configuracionNiveles } from "../config/niveles.config.js";

// ===========================================================
// EVENTO: CHANGE - Selección de nivel
// ============================================================
// Detecta cuando el usuario cambia el nivel de dificultad

const radiosNivel = document.querySelectorAll('input[name="nivel"]');
let nivelSeleccionado = 'principiante'; // Valor por defecto

radiosNivel.forEach(radio => {
    radio.addEventListener('change', function() {
        nivelSeleccionado = this.value;
        
        // mostramos por consola la info del nivel seleccionado.
        // Usamos la clave para buscar en nuestro objeto.
        const configDelNivelElegido = configuracionNiveles[nivelSeleccionado];
        console.log("Nivel seleccionado:", configDelNivelElegido.nombre);
    });
});

// ============================================================
// EVENTO: CLICK - Botón de inicio
// ============================================================
// Cuando el usuario hace clic en "COMENZAR JUEGO"

const botonInicio = document.getElementById('botonInicio');

botonInicio.addEventListener('click', function() {
    console.log('Iniciando juego con nivel:', nivelSeleccionado);
    
    // Guardar el nivel seleccionado (para usarlo en la siguiente pantalla)
    localStorage.setItem('nivelSeleccionado', nivelSeleccionado);
    
    // Cambiamos a pantalla de juego
     setTimeout(() => {
        window.location.href = "juego.html";
        }, 1500);
        console.log(window.location.href)
});



