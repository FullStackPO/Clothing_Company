import { Router } from "express"
import { authenticateSeller } from "../middlewares/auth.middleware"
import multer from "multer"

const upload = multer({
    storage : multer.memoryStorage(),
    limits : {
        fieldSize : 5 * 1024 * 1024
    }
})

const productRouter = Router()

productRouter.post("/", authenticateSeller, upload.array('images', 7), )

export default productRouter