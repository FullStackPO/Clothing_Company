import { Router } from "express"
import { registerValidation, loginValidation } from "../validator/auth.validator.js"
import { googleCallback, loginUserController, registerUserController } from "../controllers/auth.controller.js"
import passport from "passport"
import config from "../configs/config.js"

const router = Router()

router.post("/register", registerValidation, registerUserController)

router.post("/login", loginValidation, loginUserController)

router.get("/google", passport.authenticate('google', {scope : ['profile', 'email']}))

router.get("/google/callback", 
    passport.authenticate('google', 
        { session : false, 
            failureRedirect : config.NODE_ENV == "development" ? "http://localhost:5173/login" : "/login"})
            , googleCallback)

export default router