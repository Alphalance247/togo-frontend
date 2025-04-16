import { createSlice } from '@reduxjs/toolkit';

const initialState = [];

const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    addTrips: (state, action) => {
      state.length = 0; // Empty the array
      
      const uniqueTrips = action.payload.reduce((acc, trip) => {
        const existingTrip = acc.get(trip.rider.id);
        if (!existingTrip) {
          acc.set(trip.rider.id, trip);
        }
        return acc;
      }, new Map());

      state.push(...Array.from(uniqueTrips.values()));
    },
  },
});

export const { addTrips } = tripsSlice.actions;

export default tripsSlice.reducer;