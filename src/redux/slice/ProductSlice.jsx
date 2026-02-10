import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = {
    products: [],
    selectedProduct: {},
    loading: false,
    filteredProducts: []
}

const BASE_URL = "https://fakestoreapi.com";

export const getAllProducts = createAsyncThunk("getAllProducts", async () => {
    const response = await axios.get(BASE_URL + "/products");
    return response.data;
})

export const ProductSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        setSelectedProduct: (state, action) => {
            state.selectedProduct = action.payload;
        },
        setFilteredProducts: (state, action) => {

            if (action.payload.trim() !== "") {
                state.filteredProducts = state.products.filter((product) => (
                    product.title.toLowerCase().includes(action.payload.toLowerCase())
                ))
            }
            else {
                state.filteredProducts = state.products;
            }
        },
        clearFilter: (state) => {
            state.filteredProducts = [];
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getAllProducts.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getAllProducts.fulfilled, (state, actions) => {
            state.loading = false;
            state.products = actions.payload;
        })
    }
})

export const { setSelectedProduct, setFilteredProducts, clearFilter } = ProductSlice.actions

export default ProductSlice.reducer