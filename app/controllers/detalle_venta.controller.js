const e = require('express')
const db = require('../models')
const DetalleVenta = db.detalleventa
const Op = db.Sequelize.Op

exports.create = (req, res) => {
    if (
        !req.body.id_venta ||
        !req.body.id_localidad ||
        !req.body.id_partido ||
        !req.body.numero_factura ||
        !req.body.precio_total ||
        !!req.body.cantidad
    ) {
        res.status(400).send({
            message: 'El contenido no puede estar vacío!',
        })
        return
    }

    const detalleventa = {
        id_venta: req.body.id_venta,
        id_localidad: req.body.id_localidad,
        id_partido: req.body.id_partido,
        numero_factura: req.body.numero_factura,
        precio_total: req.body.precio_total,
        cantidad: req.body.cantidad,
    }

    DetalleVenta.create(detalleventa)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al crear el Detalle de Venta.',
            })
        })
}

exports.findAll = (req, res) => {
    const id_venta = req.query.id_venta ? Number(req.query.id_venta) : null

    const where = {}
    if (id_venta) {
        where.id_venta = id_venta
    }

    DetalleVenta.findAll({ where })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Error al recuperar detalles de ventas.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id

    DetalleVenta.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar el Detalle de Venta con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar el Detalle de Venta con id=' + id,
            })
        })
}

exports.update = (req, res) => {
    const id = req.params.id

    DetalleVenta.update(req.body, {
        where: { id_detalle_venta: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Detalle de Venta fue actualizado exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede actualizar el Detalle de Venta con id=${id}. Tal vez no se encontró el Detalle de Venta o el cuerpo de la solicitud está vacío.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al actualizar el Detalle de Venta con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id

    DetalleVenta.destroy({
        where: { id_detalle_venta: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Detalle de Venta fue eliminado exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede eliminar el Detalle de Venta con id=${id}. Tal vez no se encontró.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar el Detalle de Venta con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    DetalleVenta.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Detalles de Venta fueron eliminados exitosamente!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar los Detalles de Venta.',
            })
        })
}

exports.findByVenta = (req, res) => {
    const id_venta = Number(req.params.id_venta)

    if (!id_venta) {
        return res.status(400).send({ message: 'id_venta inválido' })
    }

    DetalleVenta.findAll({ where: { id_venta } })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Error al obtener los detalles de la venta.',
            })
        })
}
