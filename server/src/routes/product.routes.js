import { Router } from "express"
import { authenticateSeller } from "../middlewares/auth.middleware.js"
import multer from "multer"
import { productValidation } from "../validator/product.validator.js"
import { createProductController } from "../controllers/product.controller.js"

const upload = multer({
    storage : multer.memoryStorage(),
    limits : {
        fieldSize : 5 * 1024 * 1024
    }
})

const productRouter = Router()

productRouter.post("/", authenticateSeller, productValidation, upload.array('images', 7), createProductController)

export default productRouter