module.exports = (sequelize, Sequelize) => {
    const Estadio = sequelize.define('estadio', {
        id_estadio: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre: {
            type: Sequelize.STRING,
            allowNull: false,
            unique: true,
        },
    })
    return Estadio
}
