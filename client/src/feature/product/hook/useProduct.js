import { createProduct, getProduct } from "../services/product.api";
import { useDispatch } from "react-redux";
import { setProducts } from "../state/product.slice";

export const useProduct = () => {

    const dispatch = useDispatch();

    const handleCreateProduct = async (formdata) => {
        const data = await createProduct(formdata);
        return data.product;
    };

    const handlegetProduct = async () => {
        const data = await getProduct();

        console.log("Product response:", data);

        dispatch(setProducts(data.products || []));

        return data.products || [];
    };

    return { handleCreateProduct, handlegetProduct };
};