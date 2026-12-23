import Usuario from "./Usuario.js"
import Receta from "./Receta.js"
import Categoria from "./Categoria.js"
import RecetaCategoria from "./RecetaCategoria.js"
import TipoCocina from "./TipoCocina.js"
import Ingrediente from "./Ingrediente.js"
import UnidadMedida from "./UnidadMedida.js"
import RecetaIngrediente from "./RecetaIngrediente.js"

Usuario.hasMany(Receta, { foreignKey: "nombreUsuario", sourceKey: "nombre" })
Receta.belongsTo(Usuario, { foreignKey: "nombreUsuario", sourceKey: "nombre" })

RecetaCategoria.hasMany(Receta, { foreignKey: "idReceta", sourceKey: "id" })
Receta.belongsTo(RecetaCategoria, { foreignKey: "idReceta", sourceKey: "id" })

RecetaCategoria.hasMany(Categoria, { foreignKey: "idCategoria", sourceKey: "id" })
Categoria.hasMany(RecetaCategoria, { foreignKey: "idCategoria", sourceKey: "id" })

TipoCocina.hasMany(Receta, { foreignKey: "idTipoCocina", sourceKey: "id" })
Receta.belongsTo(TipoCocina, { foreignKey: "idTipoCocina", sourceKey: "id" })

Receta.hasMany(RecetaIngrediente, { foreignKey: "idReceta", sourceKey: "id" })
RecetaIngrediente.belongsTo(Receta, { foreignKey: "idReceta", sourceKey: "id" })

Ingrediente.hasMany(RecetaIngrediente, { foreignKey: "idIngrediente", sourceKey: "id" })
RecetaIngrediente.belongsTo(Ingrediente, { foreignKey: "idIngrediente", sourceKey: "id" })

UnidadMedida.hasMany(RecetaIngrediente, { foreignKey: "idUnidadMedida", sourceKey: "id" })
RecetaIngrediente.belongsTo(UnidadMedida, { foreignKey: "idUnidadMedida", sourceKey: "id" })

export {
    Usuario,
    Receta,
    Categoria,
    RecetaCategoria,
    TipoCocina,
    Ingrediente,
    UnidadMedida,
    RecetaIngrediente
}