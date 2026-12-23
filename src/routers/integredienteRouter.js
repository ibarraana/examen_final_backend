import { Router } from "express"

import { 
    obtenerIngredientes, 
    obtenerIngredientePorId, 
    crearIngrediente, 
    actualizarIngrediente, 
    eliminarIngrediente 
} from "../controllers/ingredienteController.js" 

export const IngredienteRouteo = Router()

IngredienteRouteo.get('/', obtenerIngredientes)
IngredienteRouteo.get('/:id', obtenerIngredientePorId)
IngredienteRouteo.post('/', crearIngrediente)
IngredienteRouteo.put('/:id', actualizarIngrediente)
IngredienteRouteo.delete('/:id', eliminarIngrediente)