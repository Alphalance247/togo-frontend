import { w3cwebsocket as W3CWebSocket } from "websocket";


export const passengerSocket = (token) => {
    return new W3CWebSocket(
        `wss://togo-backend-2e254d713f2f.herokuapp.com/ws/notify-passenger/?token=${token}`
    );
}

export const riderSocket = (token) => {
    return new W3CWebSocket(
        `wss://togo-backend-2e254d713f2f.herokuapp.com/ws/notify-rider/?token=${token}`
    );
}

export const chatSocket = (token, userId) => {
    return new W3CWebSocket(
        `wss:togo-backend-2e254d713f2f.herokuapp.com/ws/chat/${userId}/?token=${token}`
    );
}
