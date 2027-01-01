import productModel from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js";

export const createProductController = async( req, res ) => {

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

export const getProductController = async( req, res ) => {

    const seller = req.user

    const products = await productModel.find({ seller : seller._id })

    if(!products || products.length === 0){
        return res.status(200).json({
            message : "No product is listed."
        })
    }

    return res.status(200).json({
        message : 'fetched products',
        success : true,
        products : products
    })

}

export const getAllProductsBuyerController = async(req, res) => {

    const products = await productModel.find()

    return res.status(200).json({
        message : 'products fetched',
        success : true,
        products : products
    })

}

export const productDetail = async(req, res) => {

    const { productId } = req.params

    if(!productId){
        return res.status(400).json({
            message : `Product Id not found`,
            success : false
        })
    }

    const product = await productModel.findById(productId)

    return res.status(200).json({
        message : `Product found`,
        success : true,
        product : product
    })
}