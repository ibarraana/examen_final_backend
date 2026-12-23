import { Router } from "express"

import { 
    obtenerRecetas, 
    obtenerRecetaPorId, 
    crearReceta, 
    actualizarReceta, 
    eliminarReceta 
} from "../controllers/recetaController.js" 

export const RecetaRouteo = Router()

RecetaRouteo.get('/', obtenerRecetas)
RecetaRouteo.get('/:id', obtenerRecetaPorId)
RecetaRouteo.post('/', crearReceta)
RecetaRouteo.put('/:id', actualizarReceta)
RecetaRouteo.delete('/:id', eliminarReceta)