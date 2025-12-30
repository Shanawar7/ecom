import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/products/productsSlice";
import uiReducer from "../features/ui/uiSlice";
import authReducer from "../features/authSlice";
import cartReducer from "../features/cartSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    ui: uiReducer,
    auth: authReducer,
    cart: cartReducer,
  },
});
