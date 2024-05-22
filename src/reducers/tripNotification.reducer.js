import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  message: "",
  picture: "",
  type: "",
};
const tripNotificationSlice = createSlice({
  name: "tripNotification",
  initialState,
  reducers: {
    newTripNotification: (state, action) => {
      const { message, picture } = action.payload;
      state.message = message;
      state.picture = picture;
      state.type = type;
    },
  },
});

export const { newTripNotification } = tripNotificationSlice.actions;
export default tripNotificationSlice.reducer;
