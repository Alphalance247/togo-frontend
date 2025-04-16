import { createContext, useContext, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { passengerSocket, riderSocket } from '../services/websocket';
import { createReconnectingSocket } from '@/utils';

const WebSocketContext = createContext(null);

export const WebSocketProvider = ({ children }) => {
  const [passengerWs, setPassengerWs] = useState(null);
  const [riderWs, setRiderWs] = useState(null);
  const [lastMessage, setLastMessage] = useState(null);
  const { user, token } = useSelector((state) => state.user);
  const userType = user?.user_type;

  useEffect(() => {
    let passengerCleanup;
    let riderCleanup;

    if (token) {
      if (userType === 'passenger') {
        const socket = passengerSocket(token);
        const reconnectingSocket = createReconnectingSocket('Passenger WebSocket', socket, {
          maxRetries: Infinity,
          minRetryDelay: 1000,
          maxRetryDelay: 30000,
          backoffFactor: 1.5,
        });
        
        socket.onmessage = (event) => {
          console.log('Passenger websocket message: ', event);
          const parsedMessage = JSON.parse(event.data);
          setLastMessage(parsedMessage);
        };

        setPassengerWs(reconnectingSocket.getSocket());
        passengerCleanup = reconnectingSocket.cleanup;
      }

      if (userType === 'rider') {
        const socket = riderSocket(token);
        const reconnectingSocket = createReconnectingSocket('Rider WebSocket', socket, {
          maxRetries: Infinity,
          minRetryDelay: 1000,
          maxRetryDelay: 30000,
          backoffFactor: 1.5,
        });
        
        socket.onmessage = (event) => {
          console.log('Rider websocket message: ', event);
          const parsedMessage = JSON.parse(event.data);
          setLastMessage(parsedMessage);
        };

        setRiderWs(reconnectingSocket.getSocket());
        riderCleanup = reconnectingSocket.cleanup;
      }
    }

    return () => {
      if (passengerCleanup) passengerCleanup();
      if (riderCleanup) riderCleanup();
    };
  }, [token, userType]);

  return (
    <WebSocketContext.Provider value={{ passengerWs, riderWs, lastMessage }}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};