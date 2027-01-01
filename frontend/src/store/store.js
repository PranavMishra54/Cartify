import { configureStore } from "@reduxjs/toolkit";
import authReducer from './auth/authSlice';
import productsReducer from './shop/productsSlice';
import cartReducer from './shop/cartSlice';
import wishlistReducer from './shop/wishlistSlice';
import orderReducer from './shop/orderSlice';



const store=configureStore({
    reducer : {
        auth : authReducer,
        products : productsReducer,
        cart : cartReducer,  
        wishlist : wishlistReducer,
        orders : orderReducer,
    },
})


export default store;