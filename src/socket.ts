import { io, Socket } from "socket.io-client";

const SERVER_URL = "http://localhost:5000"; // replace with your backend URL
export const socket: Socket = io(SERVER_URL); // connect to backend

// Optional: log connection
socket.on("connect", () => {
  console.log("Connected to WebSocket server. Socket ID:", socket.id);
});
