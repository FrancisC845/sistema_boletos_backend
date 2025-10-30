require('dotenv').config()

const express = require('express')
const app = express()
const db = require('./app/models')
const bodyParser = require('body-parser')
const cors = require('cors')

var corsOptions = {
    origin: 'http://localhost:8081',
}

app.use(cors(corsOptions))
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

db.sequelize
    .sync()
    .then(() => {
        console.log('Base de datos sincronizada.')
    })
    .catch(err => {
        console.log('Error al sincronizar la base de datos: ' + err.message)
    })

app.get('/', (req, res) => {
    res.json({ message: 'Venta de boletos de fútbol.' })
})

require('./app/routes/usuario.route')(app)
require('./app/routes/partido.route')(app)
require('./app/routes/localidad.route')(app)
require('./app/routes/inventario_boleto.route')(app)
require('./app/routes/venta.route')(app)
require('./app/routes/detalle_venta.route')(app)
require('./app/routes/estadio.route')(app)
require('./app/routes/boleto.route')(app)

const PORT = process.env.PORT || 8081

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}.`)
})
