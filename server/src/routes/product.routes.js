import { Router } from "express"
import { authenticateSeller } from "../middlewares/auth.middleware"

const productRouter = Router()

productRouter.post("/", authenticateSeller, )

export default productRouter