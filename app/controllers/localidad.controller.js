const db = require('../models')
const Localidad = db.localidad
const Op = db.Sequelize.Op

exports.create = (req, res) => {
    if (!req.body.id_estadio || !req.body.nombre || !req.body.precio) {
        res.status(400).send({
            message: 'El contenido no puede estar vacío!',
        })
        return
    }
    const localidad = {
        id_estadio: req.body.id_estadio,
        nombre: req.body.nombre,
        precio: req.body.precio,
    }

    Localidad.create(localidad)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al crear la Localidad.',
            })
        })
}

exports.findAll = (req, res) => {
    const nombre = req.query.nombre
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null

    Localidad.findAll({ where: condition })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar las Localidades.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id

    Localidad.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar la Localidad con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar la Localidad con id=' + id,
            })
        })
}

exports.update = (req, res) => {
    const id = req.params.id

    Localidad.update(req.body, {
        where: { id_localidad: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'La Localidad fue actualizada exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede actualizar la Localidad con id=${id}. `,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al actualizar la Localidad con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id

    Localidad.destroy({
        where: { id_localidad: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'La Localidad fue eliminada exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede eliminar la Localidad con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'No se pudo eliminar la Localidad con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    Localidad.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Localidades fueron eliminadas exitosamente!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar las Localidades.',
            })
        })
}
