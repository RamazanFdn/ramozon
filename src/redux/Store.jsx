import { configureStore } from '@reduxjs/toolkit'
import AppReducer from './slice/AppSlice.jsx'
import ProductReducer from './slice/ProductSlice.jsx'
import BasketReducer from './slice/BasketSlice.jsx'


export const store = configureStore({
    reducer: {
        app: AppReducer,
        product: ProductReducer,
        basket: BasketReducer
    },
})