module.exports = (sequelize, Sequelize) => {
    const Boleto = sequelize.define('boleto', {
        id_boleto: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        id_localidad: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        numero_boleto: {
            type: Sequelize.INTEGER,
            allowNull: false,
            unique: true,
            get() {
                const val = this.getDataValue('numero_boleto')
                return val == null ? null : String(val).padStart(4, '0')
            },
        },
        asiento: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        nombre_cliente: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        numero_dpi: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        estado: {
            type: Sequelize.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    })
    return Boleto
}
