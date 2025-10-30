const db = require('../models')
const Estadio = db.estadio
const Op = db.Sequelize.Op

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: 'El contenido no puede estar vacío!',
        })
        return
    }

    const estadio = {
        nombre: req.body.nombre,
    }
    Estadio.create(estadio)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al crear el Estadio.',
            })
        })
}

exports.findAll = (req, res) => {
    const nombre = req.query.nombre
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null

    Estadio.findAll({ where: condition })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Estadios.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id
    Estadio.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar el Estadio con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar el Estadio con id=' + id,
            })
        })
}

exports.update = (req, res) => {
    const id = req.params.id
    Estadio.update(req.body, {
        where: { id_estadio: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Estadio fue actualizado exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede actualizar el Estadio con id=${id}. Tal vez no se encontró el Estadio o el cuerpo de la solicitud está vacío.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al actualizar el Estadio con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id
    Estadio.destroy({
        where: { id_estadio: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Estadio fue eliminado exitosamente!',
                })
            } else {
                res.send({
                    message: `No se puede eliminar el Estadio con id=${id}. Tal vez no se encontró el Estadio.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar el Estadio con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    Estadio.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Estadios fueron eliminados exitosamente!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar los Estadios.',
            })
        })
}
