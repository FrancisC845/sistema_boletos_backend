module.exports = (sequelize, Sequelize) => {
    const InventarioBoleto = sequelize.define('inventarioboleto', {
        id_inventario: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        id_partido: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        id_localidad: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        cantidad_total: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        cantidad_disponible: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
    })
    return InventarioBoleto
}
