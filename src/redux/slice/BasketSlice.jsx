import { createSlice } from '@reduxjs/toolkit'

const writeFromBasketToStoradge = (basket) => {
    localStorage.setItem("basket", JSON.stringify(basket));
}

const getBasketFromStoradge = () => {
    if (localStorage.getItem("basket")) {
        return JSON.parse(localStorage.getItem("basket"));
    }
    return [];
}

const initialState = {
    products: getBasketFromStoradge(),
}


export const BasketSlice = createSlice({
    name: "basket",
    initialState,
    reducers: {
        addToBasket: (state, action) => {
            const findProduct = state.products && state.products.find((product) => product.id === action.payload.id)
            if (findProduct) {
                findProduct.amount += action.payload.amount;
                writeFromBasketToStoradge(state.products);
            }
            else {
                state.products = [...state.products, action.payload];
                writeFromBasketToStoradge(state.products);
            }
        },
        removeFromBasket: (state, action) => {
            state.products = state.products.filter((product) => (
                product.id !== action.payload.id
            ))
            writeFromBasketToStoradge(state.products);
        },
    },
    extraReducers: (builder) => {

    }
})

export const { addToBasket, removeFromBasket } = BasketSlice.actions

export default BasketSlice.reducer