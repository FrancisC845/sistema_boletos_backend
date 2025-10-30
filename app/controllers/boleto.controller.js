const db = require('../models')
const Boleto = db.boleto
const Op = db.Sequelize.Op

exports.create = (req, res) => {
    if (
        !req.body.id_localidad ||
        !req.body.numero_boleto ||
        !req.body.asiento ||
        !req.body.nombre_cliente ||
        !req.body.numero_dpi ||
        !req.body.estado
    ) {
        res.status(400).send({
            message: 'El contenido no puede estar vacío!',
        })
        return
    }
    const boleto = {
        id_localidad: req.body.id_localidad,
        numero_boleto: req.body.numero_boleto,
        asiento: req.body.asiento,
        nombre_cliente: req.body.nombre_cliente,
        numero_dpi: req.body.numero_dpi,
        estado: req.body.estado,
    }

    Boleto.create(boleto)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al crear el Boleto.',
            })
        })
}

exports.findAll = (req, res) => {
    const nombre_cliente = req.query.nombre_cliente
    var condition = nombre_cliente ? { nombre_cliente: { [Op.iLike]: `%${nombre_cliente}%` } } : null
    Boleto.findAll({ where: condition })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Boletos.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id
    Boleto.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar el Boleto con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar el Boleto con id=' + id,
            })
        })
}

exports.update = (req, res) => {
    const id = req.params.id
    Boleto.update(req.body, {
        where: { id_boleto: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Boleto fue actualizado exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede actualizar el Boleto con id=${id}. Tal vez el Boleto no fue encontrado o el cuerpo de la solicitud está vacío.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al actualizar el Boleto con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id

    Boleto.destroy({
        where: { id_boleto: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Boleto fue eliminado exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede eliminar el Boleto con id=${id}. Tal vez el Boleto no fue encontrado.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar el Boleto con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    Boleto.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Boletos fueron eliminados exitosamente!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar todos los Boletos.',
            })
        })
}
