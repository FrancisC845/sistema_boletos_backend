module.exports = (sequelize, Sequelize) => {
    const Localidad = sequelize.define(
        'localidad',
        {
            id_localidad: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            id_estadio: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            nombre: {
                type: Sequelize.STRING,
                allowNull: false,
                unique: true,
            },
            precio: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false,
            },
        },
        {
            tableName: 'localidades',
        },
    )
    return Localidad
}
