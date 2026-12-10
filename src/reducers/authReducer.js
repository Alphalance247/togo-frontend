import { createSlice } from "@reduxjs/toolkit";

/**
 * Logged-in user for the v1 auth flow. Read it with `useAuth()`
 * (src/hooks/useAuth.js) rather than `useSelector` directly.
 *
 * Tokens are NOT kept here — they stay in cookies.
 * (The legacy `user` slice is still used by the old passenger/rider flows.)
 */
const initialState = {
  user: null,
  isAuthenticated: false,
  // false until AuthProvider has restored the session on page load
  isReady: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.isReady = true;
    },
    clearCredentials: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isReady = true;
    },
  },
});

export const { setCredentials, clearCredentials } = authSlice.actions;
export default authSlice.reducer;
