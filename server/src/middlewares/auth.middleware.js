import jwt from "jsonwebtoken";
import config from "../configs/config.js";
import productModel from "../models/product.model.js";

export const authenticateSeller = async( req, res, next ) => {

    const token = req.cookies.token

    if(!token){
        return res.status(401).json({ message : 'Token is not verified.' })
    }

    try {
        
        const decoded = jwt.verify(token, config.JWT_SECRET)

        const user = await productModel.findById(decoded.id)

        if(!user){
            return res.status(401).json({ message : 'unauthorised' })
        }

        if(user !== 'seller'){
            return res.status(403).json({ message : 'forbidden' })
        }

        req.user = user
        next()

    } catch (error) {
        console.log(error.message)
    }

}