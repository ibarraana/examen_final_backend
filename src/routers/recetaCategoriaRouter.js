import { Router } from "express"

import { 
    obtenerRecetaCategoria, 
    obtenerRecetaCategoriaPorId, 
    crearRecetaCategoria, 
    actualizarRecetaCategoria, 
    eliminarRecetaCategoria 
} from "../controllers/recetaCategoriaController.js" 

export const RecetaCategoriaRouteo = Router()

RecetaCategoriaRouteo.get('/', obtenerRecetaCategoria)
RecetaCategoriaRouteo.get('/:id', obtenerRecetaCategoriaPorId)
RecetaCategoriaRouteo.post('/', crearRecetaCategoria)
RecetaCategoriaRouteo.put('/:id', actualizarRecetaCategoria)
RecetaCategoriaRouteo.delete('/:id', eliminarRecetaCategoria)