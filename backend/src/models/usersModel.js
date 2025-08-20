
import pool from "../../db/config.js"
import bcrypt from "bcryptjs"

export const createUserModel = async (rol, lenguage, email, password) => {
 const hashedPassword = await bcrypt.hash(password, 10)
 const SQLquery = {
    text: "INSERT INTO usuarios (rol, lenguage, email, password) VALUES ($1, $2, $3, $4) RETURNING rol, lenguage, email",
    values: [rol, lenguage, email, hashedPassword]
 }

 const response = await pool.query(SQLquery)
 return response.rows[0]
}

export const findUserByEmailModel = async (email) => {
  const SQLquery = {
    text: "SELECT * FROM usuarios WHERE email = $1",
    values: [email]
  }
  const response = await pool.query(SQLquery)
  return response.rows[0]
}
