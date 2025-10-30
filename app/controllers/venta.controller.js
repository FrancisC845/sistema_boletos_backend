// app/controllers/venta.controller.js
const db = require('../models')
const Venta = db.venta
const Op = db.Sequelize.Op

exports.create = (req, res) => {
    if (!req.body.id_usuario || !req.body.total_venta || !req.body.cantidad) {
        res.status(400).send({
            message: 'El contenido no puede estar vacío!',
        })
        return
    }
    const venta = {
        id_usuario: req.body.id_usuario,
        total_venta: req.body.total_venta,
        cantidad: req.body.cantidad,
    }
    Venta.create(venta)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al crear la Venta.',
            })
        })
}

exports.findAll = (req, res) => {
    const { id_usuario } = req.query

    const condition =
        id_usuario !== undefined && id_usuario !== null && id_usuario !== ''
            ? { id_usuario: { [Op.eq]: Number(id_usuario) } }
            : null

    Venta.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar las Ventas.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id

    Venta.findByPk(id)
        .then(data => {
            if (data) res.send(data)
            else res.status(404).send({ message: `No se puede encontrar la Venta con id=${id}.` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar la Venta con id=' + id,
            })
        })
}

exports.update = (req, res) => {
    const id = req.params.id

    Venta.update(req.body, { where: { id_venta: id } })
        .then(num => {
            if (num == 1) res.send({ message: 'La Venta fue actualizada exitosamente.' })
            else res.send({ message: `No se puede actualizar la Venta con id=${id}.` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al actualizar la Venta con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id

    Venta.destroy({ where: { id_venta: id } })
        .then(num => {
            if (num == 1) res.send({ message: 'La Venta fue eliminada exitosamente.' })
            else res.send({ message: `No se puede eliminar la Venta con id=${id}.` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar la Venta con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    Venta.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `${nums} Ventas fueron eliminadas correctamente!` }))
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar las Ventas.',
            })
        })
}
