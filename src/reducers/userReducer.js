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
            const {user, token} = action.payload
            if (token)
                state.token = token;
                state.user = user
        },
    }
})

export const { updateUser } = userSlice.actions
export default userSlice.reducer