const dbConfig = require('../config/db.config.js')
const Sequelize = require('sequelize')

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false,
        },
    },
    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquire: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle,

        ssl: {
            rejectUnauthorized: false,
        },
    },
})

const db = {}

db.Sequelize = Sequelize
db.sequelize = sequelize

db.usuario = require('./usuario.model.js')(sequelize, Sequelize)
db.partido = require('./partido.model.js')(sequelize, Sequelize)
db.localidad = require('./localidad.model.js')(sequelize, Sequelize)
db.inventarioboleto = require('./inventario_boleto.model.js')(sequelize, Sequelize)
db.venta = require('./venta.model.js')(sequelize, Sequelize)
db.detalleventa = require('./detalle_venta.model.js')(sequelize, Sequelize)
db.estadio = require('./estadio.model.js')(sequelize, Sequelize)
db.boleto = require('./boleto.model.js')(sequelize, Sequelize)

db.usuario.hasMany(db.venta, { foreignKey: 'id_usuario' })
db.venta.belongsTo(db.usuario, { foreignKey: 'id_usuario' })

db.venta.hasMany(db.detalleventa, { foreignKey: 'id_venta' })
db.detalleventa.belongsTo(db.venta, { foreignKey: 'id_venta' })

db.localidad.hasMany(db.detalleventa, { foreignKey: 'id_localidad' })
db.detalleventa.belongsTo(db.localidad, { foreignKey: 'id_localidad' })

db.partido.hasMany(db.detalleventa, { foreignKey: 'id_partido' })
db.detalleventa.belongsTo(db.partido, { foreignKey: 'id_partido' })

db.partido.hasMany(db.inventarioboleto, { foreignKey: 'id_partido' })
db.inventarioboleto.belongsTo(db.partido, { foreignKey: 'id_partido' })

db.localidad.hasMany(db.inventarioboleto, { foreignKey: 'id_localidad' })
db.inventarioboleto.belongsTo(db.localidad, { foreignKey: 'id_localidad' })

db.estadio.hasMany(db.partido, { foreignKey: 'id_estadio' })
db.partido.belongsTo(db.estadio, { foreignKey: 'id_estadio' })

db.estadio.hasMany(db.localidad, { foreignKey: 'id_estadio' })
db.localidad.belongsTo(db.estadio, { foreignKey: 'id_estadio' })

db.localidad.hasMany(db.boleto, { foreignKey: 'id_localidad' })
db.boleto.belongsTo(db.localidad, { foreignKey: 'id_localidad' })

db.partido.belongsTo(db.estadio, { foreignKey: 'id_estadio' })
db.estadio.hasMany(db.partido, { foreignKey: 'id_estadio' })

db.localidad.belongsTo(db.estadio, { foreignKey: 'id_estadio' })
db.estadio.hasMany(db.localidad, { foreignKey: 'id_estadio' })

db.inventarioboleto.belongsTo(db.partido, { foreignKey: 'id_partido' })
db.inventarioboleto.belongsTo(db.localidad, { foreignKey: 'id_localidad' })
db.partido.hasMany(db.inventarioboleto, { foreignKey: 'id_partido' })
db.localidad.hasMany(db.inventarioboleto, { foreignKey: 'id_localidad' })

module.exports = db
