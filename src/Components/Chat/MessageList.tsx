const messages = [
  { id: 1, text: "Hello!", sender: "other" },
  { id: 2, text: "Hi, how are you?", sender: "me" },
  { id: 3, text: "I need help with React", sender: "other" },
];

const MessageList = () => {
  return (
    <div
      style={{
        flex: 1,
        padding: "16px",
        overflowY: "auto",
        background: "#f4f6f8",
      }}
    >
      {messages.map((msg) => (
        <div
          key={msg.id}
          style={{
            display: "flex",
            justifyContent: msg.sender === "me" ? "flex-end" : "flex-start",
            marginBottom: "8px",
          }}
        >
          <div
            style={{
              padding: "10px",
              borderRadius: "10px",
              background: msg.sender === "me" ? "#d1e7ff" : "#fff",
              maxWidth: "60%",
            }}
          >
            {msg.text}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageList;
