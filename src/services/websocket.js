import { w3cwebsocket as W3CWebSocket } from "websocket";

const devBaseUrl = 'https://togo-backend-development-app.azurewebsites.net';
const productionBaseUrl = 'https://togo-backend-production-app.azurewebsites.net';
// const danieldevBaseUrl = 'wss://viable-special-puma.ngrok-free.app/'

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === 'dev') {
    baseUrl = devBaseUrl
} else {
    baseUrl = productionBaseUrl 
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