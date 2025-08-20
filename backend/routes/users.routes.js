import { Router } from "express"

const router = Router()

import verifyToken from "../middleware/verifyToken.middleware.js"
import { registerUser, loginUser, getUser } from "../src/controllers/usersControllers.js"

router.post("/usuarios", registerUser)
router.post("/login", loginUser)
router.get("/usuarios", verifyToken, getUser)

export default router