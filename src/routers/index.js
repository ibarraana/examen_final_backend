import { Router } from "express"

import { CategoriaRouteo } from "./categoriaRouter.js"
import { IngredienteRouteo } from "./integredienteRouter.js"
import { RecetaCategoriaRouteo } from "./recetaCategoriaRouter.js"
import { RecetaRouteo } from "./recetaRouter.js"
import { TipoCocinaRouteo } from "./tipoCocinaRouter.js"
import { UsuarioRouteo } from "./usuarioRouter.js"
import { RecetaIngredienteRouteo } from "./recetaIngredienteRouter.js"

const ruteo = Router()

ruteo.use('/categorias', CategoriaRouteo)
ruteo.use('/integredientes', IngredienteRouteo)
ruteo.use('/recetas-categorias', RecetaCategoriaRouteo)
ruteo.use('/recetas', RecetaRouteo)
ruteo.use('/tipo-cocina', TipoCocinaRouteo)
ruteo.use('/usuarios', UsuarioRouteo)
ruteo.use('/receta-ingrediente', RecetaIngredienteRouteo)

export default ruteo