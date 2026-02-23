// import { useState, useRef } from "react";
// import { useAuth } from "../../Context/AuthContext";
// import { useChat } from "./ChatContext";
// import { FaTrash, FaPaperclip } from "react-icons/fa";

// const ChatWindow = () => {
//   const { user } = useAuth();
// const { selectedChat, sendMessage, messages, deleteMessage, onlineUsers } = useChat();

// if (!selectedChat || !user) {
//   return <div>Select a chat</div>;
// }

// const isOnline = onlineUsers.includes(selectedChat.id);
// const isAdmin = user.role === "ADMIN";

//   const [text, setText] = useState("");
//   const [file, setFile] = useState<File | null>(null);
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null);
//   const [deleteIndex, setDeleteIndex] = useState<number | null>(null);

//   const fileInputRef = useRef<HTMLInputElement | null>(null);

//   if (!selectedChat || !user) {
//     return <div>Select a chat</div>;
//   }

//   const chatMessages = messages[selectedChat.id] || [];

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selected = e.target.files?.[0];
//     if (!selected) return;

//     setFile(selected);

//     if (selected.type.startsWith("image/")) {
//       const url = URL.createObjectURL(selected);
//       setPreviewUrl(url);
//     } else {
//       setPreviewUrl(null);
//     }
//   };

//   const handleRemoveFile = () => {
//     setFile(null);
//     setPreviewUrl(null);
//     if (fileInputRef.current) fileInputRef.current.value = "";
//   };

//   const handleSend = () => {
//     if (!text.trim() && !file) return;

//     sendMessage({ text, file });
//     setText("");
//     setFile(null);
//     setPreviewUrl(null);
//     if (fileInputRef.current) fileInputRef.current.value = "";
//   };

//   const handleDeleteClick = (index: number) => {
//     setDeleteIndex(index);
//   };

//   const confirmDelete = () => {
//     if (deleteIndex === null) return;
//     deleteMessage(selectedChat.id, deleteIndex);
//     setDeleteIndex(null);
//   };

//   const cancelDelete = () => {
//     setDeleteIndex(null);
//   };

//   return (
//     <div
//       className="chat-window"
//       style={{
//         height: "100%",
//         display: "flex",
//         flexDirection: "column",
//         minHeight: 0,
//       }}
//     >
//       <div className="chat-header">
//         <strong>{selectedChat.name}</strong>
//       </div>

//       {/* ================= MESSAGES ================= */}
//       <div className="chat-messages">
//         {chatMessages.map((msg, index) => (
//           <div
//             key={index}
//             className={
//               msg.senderId === user.userId
//                 ? "chat-message me"
//                 : "chat-message other"
//             }
//           >
//             {msg.senderId === user.userId && (
//               <div className="delete-wrapper">
//                 <button
//                   className="delete-btn"
//                   onClick={() => handleDeleteClick(index)}
//                 >
//                   <FaTrash size={14} />
//                 </button>

//                 {deleteIndex === index && (
//                   <div className="delete-popup">
                  
//                     <button onClick={confirmDelete}>Delete</button>
//                     <button onClick={cancelDelete}>Cancel</button>
//                   </div>
//                 )}
//               </div>
//             )}

//             <div className="bubble">
//               {msg.message && <div>{msg.message}</div>}

//               {msg.fileUrl && (
//                 <div style={{ marginTop: "5px" }}>
//                   {msg.fileType?.startsWith("image") ? (
//                     <img
//                       src={msg.fileUrl}
//                       alt="attachment"
//                       style={{
//                         maxWidth: "200px",
//                         borderRadius: "8px",
//                       }}
//                     />
//                   ) : (
//                     <a href={msg.fileUrl} target="_blank" rel="noreferrer">
//                       📄 {msg.fileName}
//                     </a>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* ================= FILE PREVIEW ================= */}
//       {file && (
//         <div className="file-preview">
//           {previewUrl ? (
//             <img src={previewUrl} alt="preview" />
//           ) : (
//             <span>📄 {file.name}</span>
//           )}

//           <button onClick={handleRemoveFile}>Remove</button>
//         </div>
//       )}

//       {/* ================= INPUT ================= */}
//       <div className="chat-input">
//         <label className="attachment-btn">
//           <input
//             ref={fileInputRef}
//             type="file"
//             style={{ display: "none" }}
//             onChange={handleFileChange}
//           />
//           <FaPaperclip size={18} />
//         </label>

//       <input
//   value={text}
//   onChange={(e) => setText(e.target.value)}
//   placeholder="Type message..."
// // disabled={isAdmin && !isOnline}

// />

//      <button
//   className="send-btn"
//   onClick={handleSend}
// // disabled={isAdmin && !isOnline}

// >
//   &gt;
// </button>

// {isAdmin && !isOnline && (
//   <div style={{ color: "red", fontSize: "12px" }}>
//     User is offline
//   </div>
// )}
//       </div>
//     </div>
//   );
// };

// export default ChatWindow;


import { useState, useRef } from "react";
import { useAuth } from "../../Context/AuthContext";
import { useChat } from "./ChatContext";
import { FaTrash, FaPaperclip } from "react-icons/fa";

const ChatWindow = () => {
  const { user } = useAuth();
  const {
    selectedChat,
    sendMessage,
    messages,
    deleteMessage,
    onlineUsers,
  } = useChat();

  if (!selectedChat || !user) {
    return <div>Select a chat</div>;
  }

  const isOnline = onlineUsers.includes(Number(selectedChat.id));
const isAdmin = user.role?.toLowerCase() === "admin";
console.log("Selected Chat ID:", selectedChat.id);
console.log("Online Users:", onlineUsers);
console.log("Is Online:", isOnline);
console.log("User Role:", user.role);
console.log("Is Admin:", isAdmin);
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const chatMessages = messages[selectedChat.id] || [];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isAdmin && !isOnline) return;

    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);

    if (selected.type.startsWith("image/")) {
      const url = URL.createObjectURL(selected);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
  };
console.log("Selected:", selectedChat.id);
console.log("Online Users:", onlineUsers);
console.log("Is Online:", isOnline);

  const handleRemoveFile = () => {
    setFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSend = () => {
    if (isAdmin && !isOnline) return; // extra safety

    if (!text.trim() && !file) return;

    sendMessage({ text, file });
    setText("");
    setFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDeleteClick = (index: number) => {
    setDeleteIndex(index);
  };

  const confirmDelete = () => {
    if (deleteIndex === null) return;
    deleteMessage(selectedChat.id, deleteIndex);
    setDeleteIndex(null);
  };

  const cancelDelete = () => {
    setDeleteIndex(null);
  };

  return (
    <div
      className="chat-window"
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
      }}
    >
      <div className="chat-header">
        <strong>{selectedChat.name}</strong>
      </div>

      {/* ================= MESSAGES ================= */}
      <div className="chat-messages">
        {chatMessages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.senderId === user.userId
                ? "chat-message me"
                : "chat-message other"
            }
          >
            {msg.senderId === user.userId && (
              <div className="delete-wrapper">
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteClick(index)}
                >
                  <FaTrash size={14} />
                </button>

                {deleteIndex === index && (
                  <div className="delete-popup">
                    <button onClick={confirmDelete}>Delete</button>
                    <button onClick={cancelDelete}>Cancel</button>
                  </div>
                )}
              </div>
            )}

            <div className="bubble">
              {msg.message && <div>{msg.message}</div>}

              {msg.fileUrl && (
                <div style={{ marginTop: "5px" }}>
                  {msg.fileType?.startsWith("image") ? (
                    <img
                      src={msg.fileUrl}
                      alt="attachment"
                      style={{
                        maxWidth: "200px",
                        borderRadius: "8px",
                      }}
                    />
                  ) : (
                    <a href={msg.fileUrl} target="_blank" rel="noreferrer">
                      📄 {msg.fileName}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ================= FILE PREVIEW ================= */}
      {file && (
        <div className="file-preview">
          {previewUrl ? (
            <img src={previewUrl} alt="preview" />
          ) : (
            <span>📄 {file.name}</span>
          )}

          <button onClick={handleRemoveFile}>Remove</button>
        </div>
      )}

      {/* ================= INPUT ================= */}
      <div className="chat-input" style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        
        {/* File Upload */}
        <label className="attachment-btn" style={{ cursor: isAdmin && !isOnline ? "not-allowed" : "pointer" }}>
          <input
            ref={fileInputRef}
            type="file"
            style={{ display: "none" }}
            onChange={handleFileChange}
            disabled={isAdmin && !isOnline}
          />
          <FaPaperclip size={18} />
        </label>

        {/* Text Input */}
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
          disabled={isAdmin && !isOnline}
          style={{ flex: 1 }}
        />

        {/* Send Button */}
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={isAdmin && !isOnline}
        >
          &gt;
        </button>
      </div>

      {/* Offline Notice */}
      {isAdmin && !isOnline && (
        <div style={{ color: "red", fontSize: "12px", padding: "4px 8px" }}>
          User is offline
        </div>
      )}
    </div>
  );
};

export default ChatWindow;
