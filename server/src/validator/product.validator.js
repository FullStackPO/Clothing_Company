import { body, validationResult } from 'express-validator'

const validationRequest = ( req, res, next ) => {

    const error = validationResult(req)

    if(!error.notEmpty()){
        return res.status(400).json({
            errors : error.array()
        })
    }

    next()
}

export const productValidation = [

    body("title").notEmpty().withMessage("Title is required"),

    body("description").notEmpty().withMessage("description is required"),

    body("priceAmount").isNumeric().withMessage("amount must be numeric")
    .notEmpty().withMessage("price amount is required"),

    body("priceCurreny").notEmpty().withMessage("currency is required"),

    validationRequest
]