import { UnidadMedida } from '../models/index.js'

export const obtenerUnidadMedida = async (req, res) => {
    try { 
      res.json(await UnidadMedida.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const obtenerUnidadMedidaPorId = async (req, res) => {
    try { 
        const unidadMedida = await UnidadMedida.findByPk(req.params.id); 
        if (!unidadMedida) return res.status(404).json({ error: 'Unidad Medida no fue encontrada' });
        res.json(unidadMedida); 
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearUnidadMedida = async (req, res) => {
    try { 
      res.status(201).json(await UnidadMedida.create(req.body)); 
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const actualizarUnidadMedida = async (req, res) => {
    try { 
        const [filas] = await UnidadMedida.update(req.body, { where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Unidad Medida no fue encontrada' })
        res.json({ message: 'Actualizado' })
    } catch (e) { 
      res.status(400).json({ error: e.message }) 
    }
}

export const eliminarUnidadMedida = async (req, res) => {
    try { 
        const filas = await UnidadMedida.destroy({ where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Unidad Medida no fue encontrada' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}