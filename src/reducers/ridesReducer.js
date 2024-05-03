import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const ridesSlice = createSlice({
  name: "rides",
  initialState,
  reducers: {
    addRides: (state, action) => {
      state.length = 0; // Empty the array
      state.push(...action.payload);
    },

    updateRides: (state, action) => {
      return state.map((ride) => {
        if (ride.id === action.payload.id) {
          return { ...ride, rider_order_status: action.payload.status };
        }
        return ride;
      });
    },
    removeRides: (state, action) => {
      const index = state.findIndex((ride) => ride.id === action.payload);
      if (index !== -1) {
        state.splice(index, 1);
      }
    },
  },
});

export const { addRides, updateRides, removeRides } = ridesSlice.actions;

export default ridesSlice.reducer;
