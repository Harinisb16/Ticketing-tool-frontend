// import LeftPanel from "./LeftPanel";
// import ChatWindow from "./ChatWindow";
// import RightPanel from "./RightPanel";
// import "./chat.scss";

// const ChatLayout = () => {
//   return (
//     <div className="chat-container">
//       <LeftPanel />
//       <ChatWindow />
//       <RightPanel />
//     </div>
//   );
// };

// export default ChatLayout;

// import React from "react";

// interface ChatLayoutProps {
//   children: React.ReactNode;
// }

// const ChatLayout: React.FC = () => {
//   return (
//    <div
//   style={{
//     height: "100%",
//     display: "flex",
//     flexDirection: "column",
//   }}
// >

//       <h3>Chat Layout</h3>
//       <p>Chat UI will be rendered here</p>
//     </div>
//   );
// };

// export default ChatLayout;

// import React from "react";

// interface ChatLayoutProps {
//   children: React.ReactNode;
// }

// const ChatLayout: React.FC<ChatLayoutProps> = ({ children }) => {
//   return (
//     <div className="chat-layout">
//       <h3>Chat Layout</h3>
//       <p>Chat UI will be rendered here</p>

//       {/* Render nested content */}
//       {children}
//     </div>
//   );
// };

// export default ChatLayout;

// import UsersList from "./UsersList";

// import ChatWindow from "./ChatWindow";

// const ChatLayout = () => {
//   return (
//     <div style={{ display: "flex", height: "100vh" }}>
//       {/* LEFT SIDEBAR */}
//       <div style={{ width: "280px", borderRight: "1px solid #ddd" }}>
//         <UsersList />
//       </div>

//       {/* RIGHT CHAT */}
//       <div style={{ flex: 1 }}>
//         <ChatWindow />
//       </div>
//     </div>
//   );
// };

// export default ChatLayout;

// import React from "react";
// import UsersList from "./UsersList";
// import ChatWindow from "./ChatWindow";

// const ChatLayout = () => {
//   return (
//     <div
//       style={{
//         display: "flex",
//         height: "100%",
//         width: "100%",
//         background: "#f5f6f8",
//       }}
//     >
//       {/* LEFT – USERS */}
//       <div style={{ width: "280px", background: "#fff", borderRight: "1px solid #ddd" }}>
//         <UsersList />
//       </div>

//       {/* CENTER – CHAT */}
//       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//         <ChatWindow />
//       </div>
//     </div>
//   );
// };

// export default ChatLayout;

// import React from "react";
// import UsersList from "./UsersList";
// import ChatWindow from "./ChatWindow";
// // import UserProfile from "./UserProfile"; // make sure this exists

// interface ChatLayoutProps {
//   children?: React.ReactNode;
// }

// // const ChatLayout: React.FC<ChatLayoutProps> = ({ children }) => {
// //   return (
// //     <div
// //       style={{
// //         display: "flex",
// //         height: "100%",
// //         width: "100%",
// //         background: "#f5f6f8",
// //       }}
// //     >
// //       {/* LEFT – USERS */}
// //       <div style={{ width: "280px", background: "#fff", borderRight: "1px solid #ddd" }}>
// //         <UsersList />
// //       </div>

// //       {/* CENTER – CHAT */}
// //       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
// //         {children ?? <ChatWindow />}
// //       </div>

// //       {/* RIGHT – PROFILE */}
// //       <div style={{ width: "300px", background: "#fff", borderLeft: "1px solid #ddd" }}>
// //         {/* <UserProfile /> */}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ChatLayout;

// const ChatLayout = () => {
//   return (
//     <div
//       style={{
//         display: "flex",
//         height: "100%",
//         width: "100%",
//         background: "#f5f6f8",
//       }}
//     >
//       {/* LEFT – USERS */}
//       <div style={{ width: "280px", background: "#fff", borderRight: "1px solid #ddd" }}>
//         <UsersList />
//       </div>

//       {/* CENTER – CHAT */}
//       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//         <ChatWindow />
//       </div>

//       {/* RIGHT – PROFILE */}
//       {/* <div style={{ width: "300px", background: "#fff", borderLeft: "1px solid #ddd" }}>
//         <UserProfile />
//       </div> */}
//     </div>
//   );
// };

// export default ChatLayout;

// import React from "react";
// import UsersList from "./UsersList";
// import ChatWindow from "./ChatWindow";

// interface ChatLayoutProps {
//   children?:React.ReactNode;
// }

// const ChatLayout: React.FC<ChatLayoutProps> = ({ children }) => {
//   return (
//     <div
//       style={{
//         display: "flex",
//         height:"100%",
//         width:"100%",
//         background: "#f5f6f8",
//       }}
//       >
//         <div style={{ width: "280px", background: "fff", borderRight: "1px solid #ddd" }}>
//           <UsersList />
//         </div>

//         <div style={{ flex:1, display: "flex", flexDirection: "column" }}>
//           {children}
//         </div>
//       </div>
//   );
// };

import { Outlet } from "react-router-dom";
import ChatSidebar from "./ChatSidebar";
import { useChat } from "./ChatContext";

const ChatLayout: React.FC = () => {
  // ✅ Just call the hook to ensure context is available
  useChat();

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <ChatSidebar />
      <Outlet />
    </div>
  );
};

export default ChatLayout;
