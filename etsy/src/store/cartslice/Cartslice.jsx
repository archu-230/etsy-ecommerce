import { createSlice } from "@reduxjs/toolkit";
const storedItems = localStorage.getItem("cartItems");
const initialState = {
  cartItems: storedItems ? JSON.parse(storedItems):[],
};
const cartSlice = createSlice({
  name:"cart",
initialState,
reducers:{
  addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.cartItems.find(
         (item) => item._id === newItem._id
          );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          _id: newItem._id,
          title: newItem.title,
          img: newItem.img,
          food: newItem.food,
          price: newItem.price,
          quantity: 1,
           });
      }
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
      deleteFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload._id
      );
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
     updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cartItems.find((item) => item._id === id);
      if (item) {
        item.quantity = quantity;
        localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
      }
    },
      clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem("cartItems");
    },
}
});
export const { addToCart, deleteFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;