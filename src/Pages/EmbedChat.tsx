import FloatingChat from "../Components/Chat/FloatingChat";

const EmbedChat = () => {
  return (
    <div
      style={{
        height: "80vh",
        width: "90vw",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}
    >
      <FloatingChat />
    </div>
  );
};

export default EmbedChat;