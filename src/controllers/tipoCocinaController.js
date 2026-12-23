import { TipoCocina } from '../models/index.js'

export const obtenerTipoCocina = async (req, res) => {
    try { 
      res.json(await TipoCocina.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const obtenerTipoCocinaPorId = async (req, res) => {
    try { 
        const tipoCocina = await TipoCocina.findByPk(req.params.id); 
        if (!tipoCocina) return res.status(404).json({ error: 'Tipo Cocina no fue encontrada' });
        res.json(tipoCocina); 
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearTipoCocina = async (req, res) => {
    try { 
      res.status(201).json(await TipoCocina.create(req.body)); 
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const actualizarTipoCocina = async (req, res) => {
    try { 
        const [filas] = await TipoCocina.update(req.body, { where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Tipo Cocina no fue encontrada' })
        res.json({ message: 'Actualizado' })
    } catch (e) { 
      res.status(400).json({ error: e.message }) 
    }
}

export const eliminarTipoCocina = async (req, res) => {
    try { 
        const filas = await TipoCocina.destroy({ where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Tipo Cocina no fue encontrada' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}