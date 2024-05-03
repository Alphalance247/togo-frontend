import { createSlice } from '@reduxjs/toolkit'
import messageProfilePic1 from "../../assets/message-profile-pic-1.png";
import messageProfilePic2 from "../../assets/message-profile-pic-2.png";
import messageProfilePic3 from "../../assets/message-profile-pic-3.png";
import messageProfilePic4 from "../../assets/message-profile-pic-4.png";
import messageProfilePic5 from "../../assets/message-profile-pic-5.png";
import messageProfilePic6 from "../../assets/message-profile-pic-6.png";

const initialState = [{
    userId: 1,
    userPicture: messageProfilePic1,
    userName: "Tola David",
    latestMessage: "Where are you",
    time: "9:23am",
    unreadMessage: 3,
    messages: [
      {
        message: "I'm at the waiting point",
        from: "user",
        to: "rider",
        time: "9:24am",
      },
      {
        message: "Where are you parked, I can't locate you",
        from: "user",
        to: "rider",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
    ],
  },
  {
    userId: 2,
    userPicture: messageProfilePic2,
    userName: "Muhammed Ali",
    latestMessage: "Where are you",
    time: "9:23am",
    unreadMessage: 0,
    messages: [
      {
        message: "I'm at the waiting point",
        from: "user",
        to: "rider",
        time: "9:24am",
      },
      {
        message: "Where are you parked, I can't locate you",
        from: "user",
        to: "rider",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
    ],
  },
  {
    userId: 3,
    userPicture: messageProfilePic3,
    userName: "Enekan Okon",
    latestMessage: "Where are you",
    time: "9:23am",
    unreadMessage: 3,
    messages: [
      {
        message: "I'm at the waiting point",
        from: "user",
        to: "rider",
        time: "9:24am",
      },
      {
        message: "Where are you parked, I can't locate you",
        from: "user",
        to: "rider",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
    ],
  },
  {
    userId: 4,
    userPicture: messageProfilePic4,
    userName: "Oyinda Olanrewaju",
    latestMessage: "Where are you",
    time: "9:23am",
    unreadMessage: 0,
    messages: [
      {
        message: "I'm at the waiting point",
        from: "user",
        to: "rider",
        time: "9:24am",
      },
      {
        message: "Where are you parked, I can't locate you",
        from: "user",
        to: "rider",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
    ],
  },
  {
    userId: 5,
    userPicture: messageProfilePic5,
    userName: "Ife Adelere",
    latestMessage: "Where are you",
    time: "9:23am",
    unreadMessage: 0,
    messages: [
      {
        message: "I'm at the waiting point",
        from: "user",
        to: "rider",
        time: "9:24am",
      },
      {
        message: "Where are you parked, I can't locate you",
        from: "user",
        to: "rider",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
    ],
  },
  {
    userId: 6,
    userPicture: messageProfilePic6,
    userName: "Abdullah Jumah",
    latestMessage: "Where are you",
    time: "9:23am",
    unreadMessage: 0,
    messages: [
      {
        message: "I'm at the waiting point",
        from: "user",
        to: "rider",
        time: "9:24am",
      },
      {
        message: "Where are you parked, I can't locate you",
        from: "user",
        to: "rider",
        time: "9:25am",
      },
      {
        message: "I'll soon be there.📌",
        from: "rider",
        to: "user",
        time: "9:25am",
      },
    ],
  },]

  const messagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: { 
      sendMessage: (state, action) => {
        const {id, message} = action.payload
        const newState = state.map((msg) => {
          if (id === msg.userId) {
            return {...msg, messages: [...msg.messages, message]}
          } else {
            return msg;
          }
        })
        return newState;
      }
    }

  })

export const { sendMessage } = messagesSlice.actions
export default messagesSlice.reducer