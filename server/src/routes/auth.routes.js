import { Router } from "express"
import { registerValidation, loginValidation } from "../validator/auth.validator.js"
import { loginUserController, registerUserController } from "../controllers/auth.controller.js"

const router = Router()

router.post("/register", registerValidation, registerUserController)

router.post("/login", loginValidation, loginUserController)

export default router