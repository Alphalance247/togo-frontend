import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

const WebSocketComponent = () => {
  const [message, setMessage] = useState("");
  const [ws, setWs] = useState(null);
  const { token } = useSelector((state) => state.user);


  useEffect(() => {
    // Create WebSocket connection

    const socket = new WebSocket(
      `wss://togo-backend-2e254d713f2f.herokuapp.com/ws/notify-passenger/?token=${token}`
    );

    // Connection opened
    socket.addEventListener("open", (event) => {
      console.log("Connected to WebSocket server", event);
    });

    // Listen for messages
    socket.addEventListener("message", (event) => {
      setMessage(event.data);
    });

    // Error handling
    socket.addEventListener("error", (error) => {
      console.error("WebSocket error:", error);
    });

    // Connection closed
    socket.addEventListener("close", (event) => {
      console.log("Disconnected from WebSocket server");
    });

    // Clean up on component unmount
    // return () => {
    //   socket.close();
    // };
  }, []);

  return (
    <div>
      <h1>WebSocket Message:</h1>
      <p>{message}</p>
    </div>
  );
};

export default WebSocketComponent;
