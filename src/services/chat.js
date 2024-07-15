import axios from "axios";

const devBaseUrl = 'https://togo-development-app-pu5sj.ondigitalocean.app/api';
const productionBaseUrl = 'https://togo-production-app-yp86g.ondigitalocean.app';

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === 'dev') {
    baseUrl = devBaseUrl
} else {
    baseUrl = productionBaseUrl 
}

export const getChatConnectedUsers = async (token) => {
    const config = {
      headers: { Authorization: `Bearer ${token}` },
    };
    const response = await axios.get(`${baseUrl}/chat/conntected-users-list/`, config);
    return response;
};

export const getRoomChats = async (token, roomId) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` },
      };
      const response = await axios.get(`${baseUrl}/chat/room-user-chats/${roomId}/`, config);
      return response;
}