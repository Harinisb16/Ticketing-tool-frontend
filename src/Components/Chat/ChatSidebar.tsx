import { useChat } from "./ChatContext";
// import { useAuth } from "../../Context/AuthContext";

const ChatSidebar = () => {
  // const { user } = useAuth();
  const { chats, selectChat, onlineUsers, unreadChats } = useChat();

  // If needed later
  // const isAdmin = user?.role?.toLowerCase() === "admin";

  //  userId must be number
  const isOnline = (userId: number) =>
    onlineUsers.includes(userId);

  return (
    <div className="chat-sidebar">
      {chats.map((u) => (
        <div
          key={u.id}
          className={`chat-user ${
            unreadChats.has(u.id) ? "unread" : ""
          }`}
          onClick={() => selectChat(u)}
        >
          <span
            className={`dot ${isOnline(u.id) ? "online" : ""}`}
          />

          <span className="chat-name">{u.name}</span>

          {unreadChats.has(u.id) && (
            <span className="unread-dot" />
          )}
        </div>
      ))}
    </div>
  );
};

export default ChatSidebar;
