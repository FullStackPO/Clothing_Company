import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name: "product",

    initialState: {
        products: [],
        buyerProducts: [],
        product: null
    },

    reducers: {
        setProducts: (state, action) => {
            state.products = action.payload || [];
        },

        setBuyerProducts: (state, action) => {
            state.buyerProducts = action.payload || [];
        },

        setProduct: (state, action) => {
            state.product = action.payload || null;
        }
    }
});

export const { setProducts, setBuyerProducts, setProduct } = productSlice.actions;
export default productSlice.reducer;