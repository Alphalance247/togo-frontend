import { w3cwebsocket as W3CWebSocket } from "websocket";

const devBaseUrl = 'wss://togo-backend-2e254d713f2f.herokuapp.com'
const productionBaseUrl = 'wss://togo-backend-live-pro-81ce286b131c.herokuapp.com'
const danieldevBaseUrl = 'wss://viable-special-puma.ngrok-free.app/'
let baseUrl;

if (process.env.NODE_ENV === 'production') {
    baseUrl = productionBaseUrl
} else {
    baseUrl = devBaseUrl
}

export const passengerSocket = (token) => {
    return new W3CWebSocket(
        `${baseUrl}/ws/notify-passenger/?token=${token}`
    );
}

export const riderSocket = (token) => {
    return new W3CWebSocket(
        `${baseUrl}/ws/notify-rider/?token=${token}`
    );
}

export const chatSocket = (token, userId) => {
    return new W3CWebSocket(
        `${baseUrl}/ws/chat/${userId}/?token=${token}`
    );
}