import { createUserModel, findUserByEmailModel } from "../models/usersModel.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const registerUser = async (req, res) => {
    try {
        const { rol, lenguage, email, password } = req.body
        const newUser = await createUserModel(rol, lenguage, email, password)
        res.status(201).json({
            message: "Usuario creado exitosamente",
            user: newUser
        });
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Error al crear usuario",
            error: error.message
        });
    }
}

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await findUserByEmailModel(email)
    if (!user) {
      return res.status(401).json({ message: "Credenciales inválidas" })
    }
    const validPassword = await bcrypt.compare(password, user.password)
    if (!validPassword) {
      return res.status(401).json({ message: "Credenciales inválidas" })
    }
    const token = jwt.sign({ email: user.email }, process.env.JWTSECRET, { expiresIn: "1h" })
    res.json({ token })
  } catch (error) {
    res.status(500).json({ message: "Error en login", error: error.message })
  }
}

export const getUser = async (req, res) => {
    try {
        const email = req.user
        console.log("Buscando usuario con email:", email)
        const user = await findUserByEmailModel(email)
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" })
        }
        delete user.password
        res.json(user)
    } catch (error) {
        res.status(500).json({ message: "Error al obtener usuario", error: error.message })
    }
}