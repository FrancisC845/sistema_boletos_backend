module.exports = app => {
    const partidos = require('../controllers/partido.controller.js')

    var router = require('express').Router()

    router.post('/create/', partidos.create)

    router.get('/', partidos.findAll)

    router.get('/:id', partidos.findOne)

    router.put('/update/:id', partidos.update)

    router.delete('/delete/:id', partidos.delete)

    router.delete('/delete/all', partidos.deleteAll)

    router.get('/programados', partidos.findAllProgramados)

    router.get('/activos', partidos.findAllActivos)

    router.get('/finalizados', partidos.findAllFinalizados)

    app.use('/api/partidos', router)
}
