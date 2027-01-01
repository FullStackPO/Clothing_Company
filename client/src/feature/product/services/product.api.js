import axios from 'axios'

const productApiInstance = axios.create({
    baseURL : "/api/product",
    withCredentials : true
})

export const createProduct = async(formdata) => {
    const response = await productApiInstance.post("/", formdata)
    return response.data
}

export const getProduct = async() => {
    const response = await productApiInstance.get("/seller")
    return response.data
}

export const getAllproducts = async() => {
    const response = await productApiInstance.get("/")
    return response.data
}

export const getProductDetail = async(productId) => {
    const response = await productApiInstance.get(`/detail/${productId}`)
    return response.data
}