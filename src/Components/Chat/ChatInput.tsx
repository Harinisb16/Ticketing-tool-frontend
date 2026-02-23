// import { useState } from "react";
// import { useChat } from "./ChatContext";

// const ChatInput = () => {
//   const [text, setText] = useState("");
//   const { sendMessage } = useChat();

//   const handleSend = () => {
//     if (!text.trim()) return;
//     sendMessage(text);
//     setText("");
//   };

//   return (
//     <div style={{ display: "flex", gap: "8px" }}>
//       <input
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Type a message..."
//         style={{ flex: 1, padding: "8px" }}
//       />
//       <button onClick={handleSend}>Send</button>
//     </div>
//   );
// };

// export default ChatInput;

// import { useState } from "react";
// import { useChat } from "./ChatContext";

// const ChatInput = () => {
//   const [text, setText] = useState("");
//   const { sendMessage, selectedChat } = useChat();

//   const handleSend = () => {
//     if (!text.trim() || !selectedChat) return;
//     sendMessage(text);
//     setText("");
//   };

//   return (
//     <div style={{ display: "flex", gap: "8px" }}>
//       <input
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Type a message..."
//         style={{ flex: 1, padding: "8px" }}
//         onKeyDown={(e) => e.key === "Enter" && handleSend()}
//       />
//       <button onClick={handleSend} disabled={!selectedChat}>
//         Send
//       </button>
//     </div>
//   );
// };

// export default ChatInput;


import { useState } from "react";
import { useChat } from "./ChatContext";

const ChatInput = () => {
  const [text, setText] = useState("");
  const { sendMessage, selectedChat, onlineUsers } = useChat();

  const isUserOnline =
    !!selectedChat && onlineUsers.includes(selectedChat.id);
console.log("Selected:", selectedChat?.id);
console.log("Online:", onlineUsers);
console.log("IsOnline:", isUserOnline);

  const handleSend = () => {
    if (!text.trim() || !selectedChat || !isUserOnline) return;

    sendMessage({ text });
    setText("");
  };

  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={
          !selectedChat
            ? "Select a chat..."
            : !isUserOnline
            ? "User is offline"
            : "Type a message..."
        }
        style={{
          flex: 1,
          padding: "8px",
          backgroundColor: !isUserOnline ? "#f5f5f5" : "white",
        }}
        disabled={!selectedChat || !isUserOnline}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />

      <button
        onClick={handleSend}
        disabled={!selectedChat || !isUserOnline}
      >
        Send
      </button>
    </div>
  );
};

export default ChatInput;
