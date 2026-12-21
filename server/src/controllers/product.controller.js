import productModel from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js";

export const createProductController = async( req, res) => {

    const { title, description, priceAmount, priceCurrency } = req.body

    const seller = req.user

    const images = await Promise.all(req.files.map(async (file) => {
        return await uploadFile(file.buffer, file.originalname)
    }))

    const product = await productModel.create({
        title, 
        description, 
        seller : seller._id,
        price : {amount : priceAmount, currency : priceCurrency || "INR" },
        images
    })

    return res.status(201).json({
        message : 'product is created',
        product : product
    })

}