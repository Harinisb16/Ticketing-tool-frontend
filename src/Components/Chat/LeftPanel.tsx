// import { useChat } from "./ChatContext";

// const LeftPanel = () => {
//   const { currentUser, setSelectedUser } = useChat();

//   return (
//     <div className="left-panel">
//       <div className="profile-section">
//         <img src={currentUser?.avatar} alt="user" />
//         <h3>{currentUser?.name}</h3>
//       </div>

//       <div className="chat-list">
//         <h4>Chats</h4>

//         {/* Example dynamic chat */}
//         <div
//           className="chat-item"
//           onClick={() =>
//             setSelectedUser({
//               id: "u2",
//               name: "Dina Harrison",
//               avatar: "https://i.pravatar.cc/80?img=8",
//             })
//           }
//         >
//           Harrison
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LeftPanel;
