module.exports = app => {
    const detalle_ventas = require('../controllers/detalle_venta.controller.js')

    var router = require('express').Router()

    router.post('/create/', detalle_ventas.create)

    router.get('/', detalle_ventas.findAll)

    router.get('/:id', detalle_ventas.findOne)

    router.put('/update/:id', detalle_ventas.update)

    router.delete('/delete/:id', detalle_ventas.delete)

    router.delete('/delete/all', detalle_ventas.deleteAll)

    router.get('/venta/:id_venta', detalle_ventas.findByVenta)

    app.use('/api/detalle_ventas', router)
}
