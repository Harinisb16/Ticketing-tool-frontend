// import { io, Socket } from "socket.io-client";

// const SERVER_URL = "http://localhost:5000"; // replace with your backend URL
// export const socket: Socket = io(SERVER_URL); // connect to backend

// // Optional: log connection
// socket.on("connect", () => {
//   console.log("Connected to WebSocket server. Socket ID:", socket.id);
// });

// import { io, Socket } from "socket.io-client";

// let socket: Socket | null = null;

// export const connectSocket = (userId: number) => {
//   socket = io("http://localhost:5000", {
//     query: { userId: userId.toString() },
//   });

//   socket.on("connect", () => {
//     console.log("Connected:", socket?.id);
//   });

//   socket.on("disconnect", () => {
//     console.log("Disconnected");
//   });
// };

// export const getSocket = () => {
//   return socket;
// };

// import { io, Socket } from "socket.io-client";

// let socket: Socket | null = null;

// export const connectSocket = (userId: number) => {
//   if (!socket) {
//     socket = io(import.meta.env.VITE_SOCKET_URL, {
//       query: { userId: userId.toString() },
//     });

//     socket.on("connect", () => {
//       console.log("Connected:", socket?.id);
//     });

//     socket.on("disconnect", () => {
//       console.log("Disconnected");
//     });
//   }
// };

// export const getSocket = (): Socket => {
//   if (!socket) {
//     throw new Error("Socket not initialized. Call connectSocket first.");
//   }
//   return socket;
// // };

// import { io, Socket } from "socket.io-client";

// export let socket: Socket | null = null;

// export const connectSocket = () => {
//   if (!socket) {
//     socket = io("http://localhost:5000", {
//       withCredentials: true,
//       autoConnect: true,
//     });

//     socket.on("connect", () => {
//       console.log("Socket connected:", socket?.id);
//     });

//     socket.on("disconnect", () => {
//       console.log("Socket disconnected");
//     });
//   }

//   return socket;
// };

// export const getSocket = (): Socket => {
//   if (!socket) {
//     throw new Error("Socket not connected. Call connectSocket() first.");
//   }
//   return socket;
// };

import { io } from "socket.io-client";

// export const socket = io("http://localhost:5000", {
//   withCredentials: true,
//   autoConnect: true,   // ✅ enable
//   transports: ["websocket"], // ✅ disable polling error
// });

export const socket = io(import.meta.env.VITE_API_URL, {
//  disable polling
 autoConnect: false,
});


socket.on("connect", () => {
  console.log(" Socket connected:", socket.id);
});

socket.on("disconnect", () => {
  console.log(" Socket disconnected");
});


// import { io } from "socket.io-client";

// export const socket = io("http://localhost:5000", {
//   withCredentials: true,
//   autoConnect: false,
// });

// // Optional debug logs (recommended)
// socket.on("connect", () => {
//   console.log("Socket connected:", socket.id);
// });

// socket.on("disconnect", () => {
//   console.log("Socket disconnected");
// });
