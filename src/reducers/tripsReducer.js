import { createSlice } from '@reduxjs/toolkit';

const initialState = [];

const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    addTrips: (state, action) => {
      state.length = 0; // Empty the array
      state.push(...action.payload);
    },
  },
});

export const { addTrips } = tripsSlice.actions;

export default tripsSlice.reducer;
