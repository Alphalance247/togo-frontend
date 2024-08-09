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
      const { message } = action.payload;
      // Check if the message is not already present in the state
      if (!state.messages.find(msg => msg.id === message.id)) {
        state.messages.push(message);
      }
    }
    ,
    setMessages: (state, action) => {
      state.messages = action.payload.messages;
    }
  }
});

export const { sendMessage, receiveMessage, setMessages } = chatSlice.actions;

export default chatSlice.reducer;