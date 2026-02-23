// // // src/Layouts/ChatApplication.tsx

// // import {  GuestChat } from "my-chat-app"; 

// // function ChatApplication() {
// //   return (
// //     <div>
// //       {/* <App /> */}
// //       {/* Optional extras */}
// //       {/* <FloatingChat /> */}
// //       <GuestChat />
// //     </div>
// //   );
// // }

// // export default ChatApplication;

// import React from "react";

// interface ChatApplicationProps {
//   isFullPage?: boolean; //  ADD THIS
// }

// const ChatApplication: React.FC<ChatApplicationProps> = ({ isFullPage }) => {
//   return (
//     <div
//       className={isFullPage ? "chat-fullpage" : "chat-widget"}
//       style={{
//         height: isFullPage ? "100%" : "400px",
//         width: isFullPage ? "100%" : "350px",
//       }}
//     >
//       {/* YOUR EXISTING CHAT UI */}
//     </div>
//   );
// };

// export default ChatApplication;

// import React from "react";
// import ChatLayout from "../Components/Chat/ChatLayout";

// interface ChatApplicationProps {
//   isFullPage?: boolean;
// }

// const ChatApplication: React.FC<ChatApplicationProps> = ({ isFullPage }) => {
//   return (
//     <div
//       style={{
//         height: isFullPage ? "100vh" : "400px",
//         width: "100%",
//       }}
//     >
//       <ChatLayout />
//     </div>
//   );
// };

// export default ChatApplication;

// import ChatLayout from "../Components/Chat/ChatLayout";

// interface Props {
//   isFullPage?: boolean;
// }

// const ChatApplication = ({ isFullPage }: Props) => {
//   return (
//     <div
//       style={{
//         height: isFullPage ? "calc(100vh - 80px)" : "400px",
//         padding: "16px",
//       }}
//     >
//       <ChatLayout />
//     </div>
//   );
// };

// export default ChatApplication;

import { useEffect, useState } from "react";
import axios from "axios";
import { useChat } from "../Components/Chat/ChatContext";
import type { ChatMessage } from "../Components/Chat/types";

export interface Props {
  isFullPage?: boolean;
  toRole?: "admin" | "user";
}

const ChatApplication: React.FC<Props> = ({ isFullPage, toRole }) => {
  const { socket, onlineUsers } = useChat();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");

  const userId = Number(localStorage.getItem("userId"));
  const selectedUserId = 2;

  const isUserOnline = onlineUsers.includes(selectedUserId);

  useEffect(() => {
    if (!socket) return;

    socket.on("receive-message", (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("receive-message");
    };
  }, [socket]);

  const handleSend = async () => {
    if (!text.trim()) return;

    socket?.emit("send-message", {
      senderId: userId,
      receiverId: selectedUserId,
      message: text,
      toRole,
    });

    if (!isUserOnline) {
      await axios.post("http://localhost:5000/api/chat/offline-mail", {
        senderId: userId,
        receiverId: selectedUserId,
      });
    }

    setText("");
  };

  return (
  <div style={{ height: isFullPage ? "100vh" : "400px" }}>
    <div>
      {messages.map((msg, index) => (
        <div key={index}>
          <strong>{msg.senderId}:</strong> {msg.message}
        </div>
      ))}
    </div>

    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Type a message..."
    />

    <button onClick={handleSend}>Send</button>
  </div>
);

};

export default ChatApplication;
