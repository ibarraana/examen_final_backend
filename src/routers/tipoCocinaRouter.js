import { Router } from "express"

import { 
    obtenerTipoCocina, 
    obtenerTipoCocinaPorId, 
    crearTipoCocina, 
    actualizarTipoCocina, 
    eliminarTipoCocina 
} from "../controllers/tipoCocinaController.js" 

export const TipoCocinaRouteo = Router()

TipoCocinaRouteo.get('/', obtenerTipoCocina)
TipoCocinaRouteo.get('/:id', obtenerTipoCocinaPorId)
TipoCocinaRouteo.post('/', crearTipoCocina)
TipoCocinaRouteo.put('/:id', actualizarTipoCocina)
TipoCocinaRouteo.delete('/:id', eliminarTipoCocina)