import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  token: "",
  user: {},
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: { 
        updateUser: (state, action) => {
            const { user, token } = action.payload;
            // An empty string is a meaningful value here: it is how an
            // expired session / logout clears the stored token.
            if (token !== undefined) state.token = token;
            state.user = user;
        },
    }
})

export const { updateUser } = userSlice.actions
export default userSlice.reducer