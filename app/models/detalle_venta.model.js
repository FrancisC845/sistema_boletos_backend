module.exports = (sequelize, Sequelize) => {
    const DetalleVenta = sequelize.define('detalleventa', {
        id_detalle_venta: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        id_venta: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        id_localidad: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        id_partido: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        numero_factura: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        precio_total: {
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false,
        },
    })
    return DetalleVenta
}
