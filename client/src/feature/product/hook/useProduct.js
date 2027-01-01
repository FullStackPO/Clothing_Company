import { createProduct, getAllproducts, getProduct, getProductDetail } from "../services/product.api";
import { useDispatch } from "react-redux";
import { setBuyerProducts, setProducts, setProduct } from "../state/product.slice";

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

    const handleProductDetail = async (productId) => {
    try {
        const data = await getProductDetail(productId);

        dispatch(setProduct(data.product));

        return data.product;

    } catch (error) {
        console.error("Product detail error:", error);
        dispatch(setProduct(null));
        throw error;
    }
};

    return { handleCreateProduct, handlegetProduct, handleBuyerProducts, handleProductDetail };
};