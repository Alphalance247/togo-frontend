// chatSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  messages: []
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    sendMessage: (state, action) => {
      state.messages.push(action.payload.message);
    },
    receiveMessage: (state, action) => {
      state.messages.push(action.payload.message);
    },
    setMessages: (state, action) => {
      state.messages = action.payload.messages;
    }
  }
});

export const { sendMessage, receiveMessage, setMessages } = chatSlice.actions;

export default chatSlice.reducer;