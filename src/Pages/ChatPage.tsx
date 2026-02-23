// import React from "react";
// import ChatApplication from "../Layouts/ChatApplication";

// const ChatPage: React.FC = () => {
//   return (
//     <div style={{ height: "80vh" }}>
//       <ChatApplication isFullPage />
//     </div>
//   );
// };

// export default ChatPage;

// import React, { useState } from "react";
// import ChatApplication from "../Layouts/ChatApplication";
// import OnlineUsers from "../Components/Chat/OnlineUsers";
// import { useChat } from "../Components/Chat/ChatContext";

// const ChatPage: React.FC = () => {
//   const [toRole, setToRole] = useState<"admin" | "user">("user");

//   const user = JSON.parse(localStorage.getItem("user") || "{}");

//   const { socket } = useChat();
  
//   return (
//     <div style={{ height: "80vh" }}>
//       {/* Admin-only role selector */}
//       {user.role === "admin" && (
//         <select
//           value={toRole}
//           onChange={(e) => setToRole(e.target.value as "admin" | "user")}
//           style={{ marginBottom: "10px" }}
//         >
//           <option value="user">Users</option>
//           <option value="admin">Admins</option>
//         </select>
//       )}
// <OnlineUsers
//   socket={socket}
//   currentUserRole={user.role}
// />
//       <ChatApplication isFullPage toRole={toRole} />
//     </div>
//   );
// };

// export default ChatPage;


// import React, { useState } from "react";
// import ChatApplication from "../Layouts/ChatApplication";
// import OnlineUsers from "../Components/Chat/OnlineUsers";
// import { useChat } from "../Components/Chat/ChatContext";
// import ChatLayout from "../Components/Chat/ChatLayout";

// const ChatPage: React.FC = () => {
//   const [toRole, setToRole] = useState<"admin" | "user">("user");

//   const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const { socket } = useChat();

//   return (
//     <ChatLayout>
//       {/* Admin-only role selector */}
//       {user.role === "admin" && (
//         <select
//           value={toRole}
//           onChange={(e) => setToRole(e.target.value as "admin" | "user")}
//           style={{ marginBottom: "10px" }}
//         >
//           <option value="user">Users</option>
//           <option value="admin">Admins</option>
//         </select>
//       )}

//       <OnlineUsers
//         socket={socket}
//         currentUserRole={user.role}
//       />

//       <ChatApplication isFullPage toRole={toRole} />
//     </ChatLayout>
//   );
  
// };

// export default ChatPage;

// import React, { useState } from "react";
// import ChatApplication from "../Layouts/ChatApplication";
// import OnlineUsers from "../Components/Chat/OnlineUsers";
// import { useChat } from "../Components/Chat/ChatContext";
// import ChatLayout from "../Components/Chat/ChatLayout";

// const ChatPage: React.FC = () => {
//   const [toRole, setToRole] = useState<"admin" | "user">("user");

//   const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const { socket } = useChat();

//   return (
//     <div style={{ height: "100vh", width: "100vw" }}>
//       <ChatLayout>
//         {/* Admin-only role selector */}
//         {user.role === "admin" && (
//           <select
//             value={toRole}
//             onChange={(e) => setToRole(e.target.value as "admin" | "user")}
//             style={{ marginBottom: "10px" }}
//           >
//             <option value="user">Users</option>
//             <option value="admin">Admins</option>
//           </select>
//         )}

//         {/* Online users list */}
//         <OnlineUsers
//           socket={socket}
//           currentUserRole={user.role}
//         />

//         {/* Chat window */}
//         <ChatApplication isFullPage toRole={toRole} />
//       </ChatLayout>
//     </div>
//   );
// };

// export default ChatPage;

// import React from "react";
// import ChatSidebar from "../Components/Chat/ChatSidebar";
// import ChatWindow from "../Components/Chat/ChatWindow";
// import "../styles/chat.scss";
// import MessageInput from "../Components/Chat/MessageInput";

// const ChatPage: React.FC = () => {
//   return (
//     <div className="chat-layout">
//       <ChatSidebar />
//       <ChatWindow />
//       <MessageInput />
//     </div>
//   );
// };

// export default ChatPage;

// import React from "react";
// import ChatSidebar from "../Components/Chat/ChatSidebar";
// import ChatWindow from "../Components/Chat/ChatWindow";
// import "../styles/chat.scss";
// import MessageInput from "../Components/Chat/MessageInput";


// const ChatPage = () => {
//   return (
//     <div className="chat-layout">
//       <ChatSidebar />

//       <div className="chat-main">
//         <div className="chat-header">General</div>

//         <ChatWindow />

//         <MessageInput />
//       </div>
//     </div>
//   );
// };

// export default ChatPage;


import ChatSidebar from "../Components/Chat/ChatSidebar";
import ChatWindow from "../Components/Chat/ChatWindow";
import "../Components/Chat/chat.scss";

const ChatPage = () => {
  
  return (
    <div className="chat-page">
      <ChatSidebar />
      <ChatWindow />
    </div>
  );
};

export default ChatPage;

// import ChatSidebar from "../Components/Chat/ChatSidebar";
// import ChatWindow from "../Components/Chat/ChatWindow";
// import { useAuth } from "../Context/AuthContext";
// import "../Components/Chat/chat.scss";

// const ChatPage = () => {
//   const { user } = useAuth();

//   if (!user) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="chat-page">
//       <ChatSidebar />
//       <ChatWindow />
//     </div>
//   );
// };

// export default ChatPage;
