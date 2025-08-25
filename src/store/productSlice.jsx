import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
const PRODUCTS_URL = 'https://fakestoreapi.com/products'
const initialState = {
    data: [],
    status: 'idle',
    error: null

}
export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const response = await axios.get(PRODUCTS_URL)
    return response.data
})
const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder
            .addCase(fetchProducts.pending, (state, action) => {
                state.status = "loading"
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = "succeeded"
                state.data = action.payload;
            })

    },


})
export const selectAllProducts = (state) => state.products.data;
export default productSlice.reducer