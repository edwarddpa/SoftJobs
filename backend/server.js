import express from "express"
import cors from "cors"

import userRoutes from "./routes/users.routes.js"

const PORT = process.env.PORT || 3000
const app = express()
app.use(express.json())
app.use(cors())

app.use("/", userRoutes)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})