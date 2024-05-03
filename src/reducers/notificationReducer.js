import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    message: "", 
    extraMessage: "", 
    type: "", 
    timeout: 5000
}
const notificationSlice = createSlice({
    name: 'notification',
    initialState,
    reducers: { 
        newNotification: (state, action) => {
            const { message, extraMessage, type } = action.payload;
            state.message = message;
            state.extraMessage = extraMessage;
            state.type = type;
        }
    }
})

export const { newNotification } = notificationSlice.actions
export default notificationSlice.reducer