module.exports = app => {
    const boletos = require('../controllers/boleto.controller.js')

    var router = require('express').Router()

    router.post('/create/', boletos.create)

    router.get('/', boletos.findAll)

    router.get('/:id', boletos.findOne)

    router.put('/update/:id', boletos.update)

    router.delete('/delete/:id', boletos.delete)

    router.delete('/delete/all', boletos.deleteAll)

    app.use('/api/boletos', router)
}
