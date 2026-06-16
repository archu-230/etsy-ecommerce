import cartReducer from "./cartslice/Cartslice"
import {configureStore} from "@reduxjs/toolkit"
export const store = configureStore({
  reducer:{
    cart:cartReducer,
  },
  devTools : true,
});