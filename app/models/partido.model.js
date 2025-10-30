module.exports = (sequelize, Sequelize) => {
    const Partido = sequelize.define('partido', {
        id_partido: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        id_estadio: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        equipo_local: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        equipo_visitante: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        fecha_partido: {
            type: Sequelize.DATE,
            allowNull: false,
        },
        estado: {
            type: Sequelize.ENUM('programado', 'activo', 'finalizado'),
            allowNull: false,
        },
    })
    return Partido
}
