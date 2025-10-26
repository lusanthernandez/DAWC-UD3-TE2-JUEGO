import { SesionService } from "./sesion.service.js";
import { UsuarioLogin } from "../model/usuarioLogin.model.js";

// =======================================================
// CLASE PARA MANEJAR EL ACCESO Y VALIDACIÓN DE USUARIOS
// =======================================================
export class GestorLogin {

  // Le damos el valor usuariosLogin del localStorage por defecto
  constructor(nombreStorage = "usuariosLogin") {
    // Guardamos la clave de localStorage que usará esta clase
    this.nombreStorage = nombreStorage;
    }

  // ==================================================
  // OBTENEMOS LA LISTA DE USUARIOS DESDE LOCALSTORAGE
  //===================================================
  obtenerUsuarios() {
    const data = localStorage.getItem(this.nombreStorage);

    // Si no encuentra nada, en lugar de dar un error, simplemente devuelve un array vacío.
    if (!data) return [];

    const arr = JSON.parse(data);
    // Convertimos cada objeto en una instancia de UsuarioLogin
    return arr.map(u => new UsuarioLogin(u.id, u.nombre, u.apellido, u.usuario, u.contrasena));
  }
  // ===================================
  // VALIDA LAS CREDENCIALES DEL USUARIO
  // ===================================
  validar(usuario, contrasena) {
    const usuarios = this.obtenerUsuarios();
    const regex = /^[A-Za-z0-9]+$/; // Solo letras y números

    // Verificar formato de contraseña
    if (!regex.test(contrasena)) {
      return { ok: false, mensaje: "⚠️ La contraseña solo puede contener letras y números." };
    }

    // Buscar coincidencia
    const encontrado = usuarios.find(
      u => u.usuario === usuario && u.contrasena === contrasena
    );

    if (encontrado) {
      //Guardamos el usuario loggeado en el localStorage desde sesion.service
      SesionService.guardarUsuario(encontrado);
      return { ok: true, mensaje: `✅ Bienvenido, ${encontrado.nombre}!` };
    } else {
      return { ok: false, mensaje: "❌ Usuario o contraseña incorrectos." };
    }
  }
}

