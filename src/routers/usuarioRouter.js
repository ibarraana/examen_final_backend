import { Router } from "express"

import { 
    obtenerUsuarios, 
    obtenerUsuarioPorNombre, 
    crearUsuario, 
    actualizarUsuario, 
    eliminarUsuario 
} from "../controllers/usuariosController.js" 

export const UsuarioRouteo = Router()

UsuarioRouteo.get('/', obtenerUsuarios)
UsuarioRouteo.get('/:id', obtenerUsuarioPorNombre)
UsuarioRouteo.post('/', crearUsuario)
UsuarioRouteo.put('/:id', actualizarUsuario)
UsuarioRouteo.delete('/:id', eliminarUsuario)