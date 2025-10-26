import { GestorLogin } from "./gestorLogin.service.js";
import "../data/usuariosData.js";

// =======================================
// REFERENCIAS AL DOM 
// =======================================
const formularioLogin = document.getElementById('formularioLogin');
const inputUsuario = document.getElementById('inputUsuario');
const  inputContrasena = document.getElementById('inputContrasena');

// Creamos el objeto intermediario para manejar los datos de usuarios guardados en el localStorage del navegador
const login = new GestorLogin();

formularioLogin.addEventListener('submit', function(evento){
    evento.preventDefault();

    const usuario = inputUsuario.value.trim(); // Quitamos los espacios en el nombre de usuario
    const contrasena = inputContrasena.value;
    const resultado = login.validar(usuario, contrasena); // Validamos, si el usuario existe llamando a la función

    const msg = document.getElementById("mensaje");
    msg.textContent = resultado.mensaje;
    msg.style.color = resultado.ok ? "green" : "red";

    // Si el usuario existe, abre la siguiente página con un tiempo de espera
    if (resultado.ok) {
        setTimeout(() => {
        window.location.href = "pages/bienvenida.html";
        }, 1500);
    }    
});



