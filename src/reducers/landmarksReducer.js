import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: 0,
    rider_route: 0,
    route_to: "",
    rider_price: "",
  },
];

const landmarksSlice = createSlice({
  name: "landmarks",
  initialState,
  reducers: {
    addLandmarks: (state, action) => {
      state.length = 0; // Empty the array
      state.push(...action.payload);
    },
    addLandMark: (state, action) => {
      // state.push(action.payload)
      return [action.payload, ...state]
    },
    

    updateLandmark: (state, action) => {
      const {id, route_from, route_to, rider_price} = action.payload
      return state.map((currentLanmark) => {
        if (currentLanmark.id === id) {
          return { ...currentLanmark, route_from, route_to, rider_price };
        }
        return currentLanmark;
      });
    },

    removeLandmark: (state, action) => {
      const index = state.findIndex((ride) => ride.id === action.payload);
      if (index !== -1) {
        state.splice(index, 1);
      }
    },
  },
});

export const { addLandmarks, addLandMark, updateLandmark, removeLandmark } = landmarksSlice.actions;

export default landmarksSlice.reducer;
