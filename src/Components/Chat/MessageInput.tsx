// const MessageInput = () => {
//   return (
//     <div
//       style={{
//         padding: "12px",
//         borderTop: "1px solid #ddd",
//         display: "flex",
//         gap: "8px",
//       }}
//     >
//       <input
//         placeholder="Type a message..."
//         style={{ flex: 1, padding: "10px" }}
//       />
//       <button>Send</button>
//     </div>
//   );
// };

// export default MessageInput;

// const MessageInput = () => {
//   return (
//     <div
//       style={{
//         display: "flex",
//         padding: "12px",
//         borderTop: "1px solid #ddd",
//         background: "#fff",
//       }}
//     >
//       <input
//         placeholder="Type a message..."
//         style={{
//           flex: 1,
//           padding: "10px",
//           borderRadius: "20px",
//           border: "1px solid #ccc",
//         }}
//       />
//       <button style={{ marginLeft: "10px" }}>Send</button>
//     </div>
//   );
// };

// export default MessageInput;

// import { useState } from "react";
// import { useChat } from "./ChatContext";

// const MessageInput = () => {
//   const [text, setText] = useState("");
//   const { sendMessage } = useChat();

//   const handleSend = () => {
//     if (!text.trim()) return;
//     sendMessage(text);
//     setText("");
//   };

//   return (
//     <div className="input-box">
//       <input
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Type a message..."
//       />
//       <button onClick={handleSend}>Send</button>
//     </div>
//   );
// };

// export default MessageInput;


const MessageInput = () => {
  return (
    <div className="input-box">
      <input type="text" placeholder="Type a message…" />
      <button>Send</button>
    </div>
  );
};

export default MessageInput;
