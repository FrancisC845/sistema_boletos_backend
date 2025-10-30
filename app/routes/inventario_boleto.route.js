module.exports = app => {
    const inventario_boletos = require('../controllers/inventario_boleto.controller.js')

    var router = require('express').Router()

    router.post('/create/', inventario_boletos.create)

    router.get('/', inventario_boletos.findAll)

    router.get('/:id', inventario_boletos.findOne)

    router.put('/update/:id', inventario_boletos.update)

    router.delete('/delete/:id', inventario_boletos.delete)

    router.delete('/delete/all', inventario_boletos.deleteAll)

    router.get('/partidos/:id_partido', inventario_boletos.findByPartido)

    router.get('/partidos/:id_partido/localidad/:id_localidad', inventario_boletos.findByLocalidadAndPartido)

    router.put('/descontar', inventario_boletos.descontar)

    app.use('/api/inventario_boletos', router)
}
