import { createProduct, getAllproducts, getProduct } from "../services/product.api";
import { useDispatch } from "react-redux";
import { setBuyerProducts, setProducts } from "../state/product.slice";

export const useProduct = () => {

    const dispatch = useDispatch();

    const handleCreateProduct = async (formdata) => {
        const data = await createProduct(formdata);
        return data.product;
    };

    const handlegetProduct = async () => {
        const data = await getProduct();
        dispatch(setProducts(data.products || []));
        return data.products || [];
    };

    const handleBuyerProducts = async() => {
        const data = await getAllproducts();
        dispatch(setBuyerProducts(data.products || []))
        return data.products || [];
    }

    return { handleCreateProduct, handlegetProduct, handleBuyerProducts };
};