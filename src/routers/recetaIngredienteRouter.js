import { Router } from "express"

import { 
    obtenerRecetaIngrediente, 
    obtenerRecetaIngredientePorId, 
    crearRecetaIngrediente, 
    actualizarRecetaIngrediente, 
    eliminarRecetaIngrediente 
} from "../controllers/recetaIngredienteController.js" 

export const RecetaIngredienteRouteo = Router()

RecetaIngredienteRouteo.get('/', obtenerRecetaIngrediente)
RecetaIngredienteRouteo.get('/:id', obtenerRecetaIngredientePorId)
RecetaIngredienteRouteo.post('/', crearRecetaIngrediente)
RecetaIngredienteRouteo.put('/:id', actualizarRecetaIngrediente)
RecetaIngredienteRouteo.delete('/:id', eliminarRecetaIngrediente)