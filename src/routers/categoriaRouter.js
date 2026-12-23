import { Router } from "express"

import { 
    obtenerCategorias, 
    obtenerCategoriaPorId, 
    crearCategoria, 
    actualizarCategoria, 
    eliminarCategoria 
} from "../controllers/categoriaController.js" 

export const CategoriaRouteo = Router()

CategoriaRouteo.get('/', obtenerCategorias)
CategoriaRouteo.get('/:id', obtenerCategoriaPorId)
CategoriaRouteo.post('/', crearCategoria)
CategoriaRouteo.put('/:id', actualizarCategoria)
CategoriaRouteo.delete('/:id', eliminarCategoria)