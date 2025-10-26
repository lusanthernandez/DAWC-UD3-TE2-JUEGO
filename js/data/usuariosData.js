import { UsuarioLogin } from "../model/usuarioLogin.model.js";

const jsonUsuarios = `[   
   {
      "id":1,
      "nombre" : "Iker",
      "apellido" : "Arana",
      "usuario":"iarana",
      "contrasena":"1234Abcd"
   },
   {
      "id":2,
      "nombre" : "Ander",
      "apellido" : "Goikoetxea",
      "usuario":"agoikoetxea",
      "contrasena":"5678Efgh"
   },

   {
      "id":3,
      "nombre" : "Jokin",
      "apellido" : "Olano",
      "usuario":"jolano",
      "contrasena":"9012Ijkl"
   },

    {
      "id":4,
      "nombre" : "Nora",
      "apellido" : "Vera",
      "usuario":"noravera50",
      "contrasena":"vidabuena1234"
   },

    {
      "id":5,
      "nombre" : "Monica",
      "apellido" : "Toro",
      "usuario":"monicahablalo",
      "contrasena":"vidabuena1234"
   }
]`;

localStorage.setItem("usuariosLogin", jsonUsuarios);