const db = require('../models')
const Usuario = db.usuario
const Op = db.Sequelize.Op
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.create = async (req, res) => {
    if (!req.body.nombre_usuario || !req.body.contrasena || !req.body.nombre_completo || !req.body.rol) {
        res.status(400).send({
            message: 'El contenido no puede estar vacío!',
        })
        return
    }

    try {
        const hash = await bcrypt.hash(req.body.contrasena, 10)
        const usuario = {
            nombre_usuario: req.body.nombre_usuario,
            contrasena_hash: hash,
            nombre_completo: req.body.nombre_completo,
            rol: req.body.rol,
        }

        const data = await Usuario.create(usuario)
        res.send(data)
    } catch (err) {
        res.status(500).send({
            message: err.message || 'Ocurrió un error al crear el Usuario.',
        })
    }
}

exports.findAll = (req, res) => {
    const nombre_usuario = req.query.nombre_usuario
    var condition = nombre_usuario ? { nombre_usuario: { [Op.iLike]: `%${nombre_usuario}%` } } : null

    Usuario.findAll({ where: condition })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Usuarios.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id

    Usuario.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar el Usuario con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al recuperar el Usuario con id=' + id,
            })
        })
}

exports.update = async (req, res) => {
    const id = req.params.id
    let updateData = { ...req.body }

    // Si se va a actualizar la contraseña, encriptarla
    if (req.body.contrasena) {
        updateData.contrasena_hash = await bcrypt.hash(req.body.contrasena, 10)
        delete updateData.contrasena
    }

    Usuario.update(updateData, {
        where: { id_usuario: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Usuario fue actualizado correctamente.',
                })
            } else {
                res.send({
                    message: `No se puede actualizar el Usuario con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al actualizar el Usuario con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id

    Usuario.destroy({
        where: { id_usuario: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'El Usuario fue eliminado correctamente.',
                })
            } else {
                res.send({
                    message: `No se puede eliminar el Usuario con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al eliminar el Usuario con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    Usuario.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Usuarios fueron eliminados correctamente!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al eliminar los Usuarios.',
            })
        })
}

exports.findAllAdmins = (req, res) => {
    Usuario.findAll({ where: { rol: 'administrador' } })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Usuarios con rol administrador.',
            })
        })
}

exports.findAllVendedores = (req, res) => {
    Usuario.findAll({ where: { rol: 'vendedor' } })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrió un error al recuperar los Usuarios con rol vendedor.',
            })
        })
}

exports.login = async (req, res) => {
    try {
        const { nombre_usuario, contrasena } = req.body

        if (!nombre_usuario || !contrasena) {
            return res.status(400).send({ message: 'Nombre de usuario y contraseña son requeridos.' })
        }

        const usuario = await Usuario.findOne({ where: { nombre_usuario } })
        if (!usuario) {
            return res.status(404).send({ message: 'Usuario no encontrado.' })
        }

        const passwordIsValid = await bcrypt.compare(contrasena, usuario.contrasena_hash)
        if (!passwordIsValid) {
            return res.status(401).send({ message: 'Contraseña incorrecta.' })
        }

        const token = jwt.sign({ id: usuario.id_usuario, rol: usuario.rol }, process.env.SECRET_KEY, {
            expiresIn: process.env.JWT_EXPIRES_IN,
        })

        res.status(200).send({
            id_usuario: usuario.id_usuario,
            nombre_usuario: usuario.nombre_usuario,
            nombre_completo: usuario.nombre_completo,
            rol: usuario.rol,
            token,
        })
    } catch (error) {
        res.status(500).send({ message: error.message || 'Ocurrió un error durante el login.' })
    }
}
