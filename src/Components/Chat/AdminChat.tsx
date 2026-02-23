// import { useEffect, useState } from "react";
// import { socket } from "../../socket";

// interface Message {
//   senderId: number;
//   receiverId: number;
//   message: string;
// }

// interface Props {
//   adminId: number;
//   selectedUserId: number;
// }

// export default function AdminChat({ adminId, selectedUserId }: Props) {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [input, setInput] = useState("");

//   useEffect(() => {
//     if (!selectedUserId) return;

//     // ✅ JOIN ROOM
//     socket.emit("joinRoom", {
//       user1: adminId,
//       user2: selectedUserId,
//     });

//     setMessages([]);

//     const handleMessage = (data: Message) => {
//       if (
//         (data.senderId === adminId &&
//           data.receiverId === selectedUserId) ||
//         (data.senderId === selectedUserId &&
//           data.receiverId === adminId)
//       ) {
//         setMessages((prev) => [...prev, data]);
//       }
//     };

//     socket.on("receiveMessage", handleMessage);

//     return () => {
//       socket.emit("leaveRoom", {
//         user1: adminId,
//         user2: selectedUserId,
//       });

//       socket.off("receiveMessage", handleMessage);
//     };
//   }, [adminId, selectedUserId]);

//   const sendMessage = () => {
//     if (!input.trim()) return;

//     const message: Message = {
//       senderId: adminId,
//       receiverId: selectedUserId,
//       message: input,
//     };

//     // ✅ MATCH BACKEND
//     socket.emit("sendMessage", message);

//     setMessages((prev) => [...prev, message]);
//     setInput("");
//   };

//   return (
//     <div>
//       <h3>Admin Chat</h3>

//       <div style={{ height: 300, overflowY: "auto" }}>
//         {messages.map((m, i) => (
//           <div key={i}>
//             <b>{m.senderId === adminId ? "You" : "User"}:</b>{" "}
//             {m.message}
//           </div>
//         ))}
//       </div>

//       <input
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <button onClick={sendMessage}>Send</button>
//     </div>
//   );
// }
