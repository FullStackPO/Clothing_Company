import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({

    title : {
        type : String,
        required : [true, "title is required for product"]
    },

    description : {
        type : String,
        required : true
    },

    seller : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'user',
        required : true
    },

    price : {
        amount : {
            type : Number,
            required : true
        },
        currency : {
            type : String,
            enum : ["US", "JPY", "INR"],
            default : "INR"
        }
    },

    images: {
        type: [
            {
                url: {
                    type: String,
                    required: true
                }
            }
        ],
        default: []
    }

}, { timestamps : true })

const productModel = mongoose.model('product', productSchema)

export default productModel

