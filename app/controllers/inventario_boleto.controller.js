const db = require('../models')
const InventarioBoleto = db.inventarioboleto
const Op = db.Sequelize.Op

exports.create = (req, res) => {
    if (!req.body.id_partido || !req.body.id_localidad || !req.body.cantidad_total || !req.body.cantidad_disponible) {
        res.status(400).send({
            message: 'El contenido no puede estar vacío!',
        })
        return
    }

    const inventarioboleto = {
        id_partido: req.body.id_partido,
        id_localidad: req.body.id_localidad,
        cantidad_total: req.body.cantidad_total,
        cantidad_disponible: req.body.cantidad_disponible,
    }

    InventarioBoleto.create(inventarioboleto)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al crear el Inventario de Boletos.',
            })
        })
}

exports.findAll = (req, res) => {
    const id_partido = req.query.id_partido
    var condition = id_partido ? { id_partido: Number(id_partido) } : null

    InventarioBoleto.findAll({ where: condition })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Inventarios de Boletos.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id
    InventarioBoleto.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar el Inventario de Boletos con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar el Inventario de Boletos con id=' + id,
            })
        })
}

exports.update = (req, res) => {
    const id = req.params.id

    InventarioBoleto.update(req.body, {
        where: { id_inventario: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Inventario de Boletos fue actualizado exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede actualizar el Inventario de Boletos con id=${id}. Tal vez no se encontró o el cuerpo de la solicitud está vacío.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al actualizar el Inventario de Boletos con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id

    InventarioBoleto.destroy({
        where: { id_inventario: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Inventario de Boletos fue eliminado exitosamente.',
                })
            } else {
                res.send({
                    message: `No se puede eliminar el Inventario de Boletos con id=${id}. Tal vez no se encontró.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar el Inventario de Boletos con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    InventarioBoleto.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Inventarios de Boletos fueron eliminados exitosamente!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar los Inventarios de Boletos.',
            })
        })
}

exports.findByPartido = async (req, res) => {
    try {
        const id_partido = Number(req.params.id_partido)
        const data = await InventarioBoleto.findAll({ where: { id_partido } })
        res.json(data)
    } catch (err) {
        res.status(500).json({ message: err.message || 'Error al recuperar por partido.' })
    }
}

exports.findByLocalidadAndPartido = async (req, res) => {
    try {
        const id_partido = Number(req.params.id_partido)
        const id_localidad = Number(req.params.id_localidad)
        const data = await InventarioBoleto.findOne({ where: { id_partido, id_localidad } })
        if (!data) {
            return res.status(404).json({
                message: `No se encontró inventario para partido=${id_partido} localidad=${id_localidad}.`,
            })
        }
        res.json(data)
    } catch (err) {
        res.status(500).json({ message: err.message || 'Error al recuperar inventario.' })
    }
}

exports.descontar = async (req, res) => {
    const t = await db.sequelize.transaction()
    try {
        const id_partido = Number(req.body.id_partido)
        const id_localidad = Number(req.body.id_localidad)
        const cantidad = Number(req.body.cantidad)

        if (
            !Number.isFinite(id_partido) ||
            !Number.isFinite(id_localidad) ||
            !Number.isFinite(cantidad) ||
            cantidad <= 0
        ) {
            await t.rollback()
            return res.status(400).json({ message: 'Faltan campos requeridos o cantidades inválidas.' })
        }

        // 1) Verificación previa: que exista el inventario y ver su disponible actual
        const inv = await InventarioBoleto.findOne({
            where: { id_partido, id_localidad },
            attributes: ['id_inventario', 'cantidad_total', 'cantidad_disponible'],
            transaction: t,
            lock: t.LOCK.UPDATE, // bloquea fila durante la transacción
        })

        if (!inv) {
            await t.rollback()
            return res.status(404).json({ message: 'Inventario no encontrado para ese partido y localidad.' })
        }

        if (inv.cantidad_disponible < cantidad) {
            await t.rollback()
            return res.status(400).json({
                message: 'No hay suficientes boletos disponibles.',
                disponible_actual: inv.cantidad_disponible,
            })
        }

        const [affected] = await InventarioBoleto.update(
            { cantidad_disponible: db.Sequelize.literal(`cantidad_disponible - ${cantidad}`) },
            {
                where: {
                    id_partido,
                    id_localidad,
                    cantidad_disponible: { [Op.gte]: cantidad },
                },
                transaction: t,
            },
        )

        if (affected !== 1) {
            await t.rollback()
            return res.status(400).json({ message: 'No hay suficientes boletos disponibles.' })
        }

        await t.commit()

        const row = await InventarioBoleto.findOne({
            where: { id_partido, id_localidad },
            attributes: ['id_inventario', 'id_partido', 'id_localidad', 'cantidad_total', 'cantidad_disponible'],
        })

        return res.json({ message: 'Descuento aplicado', inventario: row })
    } catch (err) {
        console.error(err)
        await t.rollback()
        return res.status(500).json({ message: err.message || 'Error al descontar inventario.' })
    }
}
