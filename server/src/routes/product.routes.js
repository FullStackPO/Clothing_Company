import { Router } from "express"
import { authenticateSeller } from "../middlewares/auth.middleware.js"
import multer from "multer"
import { createProductValidator } from "../validator/product.validator.js"
import { createProductController, getAllProductsBuyerController, getProductController, productDetail } from "../controllers/product.controller.js"

const upload = multer({
    storage : multer.memoryStorage(),
    limits : {
        fieldSize : 5 * 1024 * 1024
    }
})

const productRouter = Router()

productRouter.post("/", authenticateSeller, upload.array('images', 7), createProductValidator, createProductController)

productRouter.get("/seller", authenticateSeller, getProductController)

productRouter.get("/", getAllProductsBuyerController)

productRouter.get("/detail/:productId", productDetail)

export default productRouter