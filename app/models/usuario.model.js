module.exports = (sequelize, Sequelize) => {
    const Usuarios = sequelize.define('usuarios', {
        id_usuario: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre_usuario: {
            type: Sequelize.STRING,
            unique: true,
            allowNull: false,
        },
        contrasena_hash: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        nombre_completo: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        rol: {
            type: Sequelize.ENUM('administrador', 'vendedor'),
            allowNull: false,
        },
        fecha_creacion: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW,
        },
    })
    return Usuarios
}
