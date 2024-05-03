import { createSlice } from "@reduxjs/toolkit";

const initialState = []

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    addOrders: (state, action) => {
      state.length = 0 // Empty the array
      state.push(...action.payload);
    },
    removeOrder: (state, action) => {
      const index = state.findIndex((order) => order.id === action.payload);
      if (index !== -1) {
        state.splice(index, 1);
      }
    },
  },
  
});

export const { addOrders, removeOrder } = ordersSlice.actions;

export default ordersSlice.reducer;
