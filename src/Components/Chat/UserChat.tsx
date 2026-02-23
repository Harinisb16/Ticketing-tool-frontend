// import { useEffect, useState } from "react";
// import { socket } from "../../socket";

// interface Message {
//   senderId: number;
//   receiverId: number;
//   message: string;
// }

// interface Props {
//   currentUserId: number;
//   selectedUserId: number; // admin id
// }

// export default function UserChatPage({
//   currentUserId,
//   selectedUserId,
// }: Props) {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [newMessage, setNewMessage] = useState("");

//   useEffect(() => {
//     if (!selectedUserId) return;

//     // ✅ JOIN ROOM (MATCH BACKEND)
//     socket.emit("joinRoom", {
//       user1: currentUserId,
//       user2: selectedUserId,
//     });

//     setMessages([]);

//     const handleMessage = (data: Message) => {
//       if (
//         (data.senderId === currentUserId &&
//           data.receiverId === selectedUserId) ||
//         (data.senderId === selectedUserId &&
//           data.receiverId === currentUserId)
//       ) {
//         setMessages((prev) => [...prev, data]);
//       }
//     };

//     socket.on("receiveMessage", handleMessage);

//     return () => {
//       socket.emit("leaveRoom", {
//         user1: currentUserId,
//         user2: selectedUserId,
//       });

//       socket.off("receiveMessage", handleMessage);
//     };
//   }, [currentUserId, selectedUserId]);

//   const sendMessage = () => {
//     if (!newMessage.trim()) return;

//     const message: Message = {
//       senderId: currentUserId,
//       receiverId: selectedUserId,
//       message: newMessage,
//     };

//     // ✅ MATCH BACKEND
//     socket.emit("sendMessage", message);

//     setMessages((prev) => [...prev, message]);
//     setNewMessage("");
//   };

//   return (
//     <div>
//       <h3>User Chat</h3>

//       <div style={{ height: 300, overflowY: "auto" }}>
//         {messages.map((m, i) => (
//           <div key={i}>
//             <b>{m.senderId === currentUserId ? "You" : "Admin"}:</b>{" "}
//             {m.message}
//           </div>
//         ))}
//       </div>

//       <input
//         value={newMessage}
//         onChange={(e) => setNewMessage(e.target.value)}
//       />
//       <button onClick={sendMessage}>Send</button>
//     </div>
//   );
// }
