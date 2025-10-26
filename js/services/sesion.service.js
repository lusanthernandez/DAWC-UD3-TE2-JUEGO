import { UsuarioLogin } from "../model/usuarioLogin.model.js";

export class SesionService {

  // Obtenemos el usuario logueado desde localStorage
  static obtenerUsuarioLogueado() {
    const data = localStorage.getItem("usuarioLogueado");
    if (!data) return null;

    const obj = JSON.parse(data);
    return new UsuarioLogin(obj.id, obj.nombre, obj.apellido, obj.usuario, obj.contrasena);
  }

  // Guardamos el usuario logueado
  static guardarUsuario(usuario) {
    localStorage.setItem("usuarioLogueado", JSON.stringify(usuario));
  }

  // Cerramos sesión (borrar usuario)
  static cerrarSesion() {
    localStorage.removeItem("usuarioLogueado");
  }
}
