import { w3cwebsocket as W3CWebSocket } from "websocket";

const devBaseUrl = 'https://togo-development-app-pu5sj.ondigitalocean.app';
const productionBaseUrl = 'https://togo-production-app-yp86g.ondigitalocean.app';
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