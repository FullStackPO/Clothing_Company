import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name: "product",

    initialState: {
        products: [],
        buyerProducts : []
    },

    reducers: {
        setProducts: (state, action) => {
            state.products = action.payload || [];
        },
        setBuyerProducts: (state, action) => {
            state.buyerProducts = action.payload || [];
        }
    }
});

export const { setProducts, setBuyerProducts } = productSlice.actions;
export default productSlice.reducer;