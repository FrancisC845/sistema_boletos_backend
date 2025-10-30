const db = require('../models')
const Partido = db.partido
const Op = db.Sequelize.Op

exports.create = (req, res) => {
    if (
        !req.body.id_estadio ||
        !req.body.equipo_local ||
        !req.body.equipo_visitante ||
        !req.body.fecha_partido ||
        !req.body.estadio ||
        !req.body.estado
    ) {
        res.status(400).send({
            message: 'El contenido no puede estar vacío!',
        })
        return
    }

    const partido = {
        id_estadio: req.body.id_estadio,
        equipo_local: req.body.equipo_local,
        equipo_visitante: req.body.equipo_visitante,
        fecha_partido: req.body.fecha_partido,
        estadio: req.body.estadio,
        estado: req.body.estado,
    }

    Partido.create(partido)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al crear el Partido.',
            })
        })
}

exports.findAll = (req, res) => {
    const equipo_local = req.query.equipo_local
    var condition = equipo_local ? { equipo_local: { [Op.iLike]: `%${equipo_local}%` } } : null

    Partido.findAll({ where: condition })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Partidos.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id

    Partido.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar el Partido con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al recuperar el Partido con id=' + id,
            })
        })
}

exports.update = (req, res) => {
    const id = req.params.id

    Partido.update(req.body, {
        where: { id_partido: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Partido fue actualizado correctamente.',
                })
            } else {
                res.send({
                    message: `No se puede actualizar el Partido con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al actualizar el Partido con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id

    Partido.destroy({
        where: { id_partido: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Partido fue eliminado correctamente.',
                })
            } else {
                res.send({
                    message: `No se puede eliminar el Partido con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al eliminar el Partido con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    Partido.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Partidos fueron eliminados correctamente!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar los Partidos.',
            })
        })
}

exports.findAllProgramados = (req, res) => {
    Partido.findAll({ where: { estado: 'programado' } })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Partidos programados.',
            })
        })
}

exports.findAllActivos = (req, res) => {
    Partido.findAll({ where: { estado: 'activo' } })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Partidos activos.',
            })
        })
}

exports.findAllFinalizados = (req, res) => {
    Partido.findAll({ where: { estado: 'finalizado' } })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Partidos finalizados.',
            })
        })
}
