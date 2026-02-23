// import React, {
//   createContext,
//   useContext,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { io, Socket } from "socket.io-client";
// import { useAuth } from "../../Context/AuthContext";

// export type ChatUser = {
//   id: number;
//   name: string;
// };

// export type Message = {
//   senderId: number;
//   receiverId: number;
//   message: string;
//   fileUrl?: string;
//   fileName?: string;
//   fileType?: string;
// };

// export interface SendMessagePayload {
//   text: string;
//   file?: File | null;
// }

// type ChatContextType = {
//   chats: ChatUser[];
//   selectedChat?: ChatUser;
//   selectChat: (chat: ChatUser) => void;
//   socket: Socket | null;
//   unreadChats: Set<number>;
//   markChatAsRead: (chatId: number) => void;
//   sendMessage: (payload: SendMessagePayload) => void;
//   deleteMessage: (chatId: number, index: number) => void; // ADDED
//   messages: Record<number, Message[]>;
//   onlineUsers: number[];
// };

// const ChatContext = createContext<ChatContextType | null>(null);

// export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
//   const auth = useAuth();
//   const user = auth?.user;

//   const socketRef = useRef<Socket | null>(null);
//   const selectedChatRef = useRef<ChatUser | undefined>(undefined);

//   const [selectedChat, setSelectedChat] = useState<ChatUser>();
//   const [chats, setChats] = useState<ChatUser[]>([]);
//   const [unreadChats, setUnreadChats] = useState<Set<number>>(new Set());
//   const [messages, setMessages] = useState<Record<number, Message[]>>({});
//   const [onlineUsers, setOnlineUsers] = useState<number[]>([]);

//   /* ================= FETCH CHAT LIST ================= */
//   useEffect(() => {
//     if (!user) return;

//     const loadChats = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:5000/api/chat?userId=${user.userId}`,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//           }
//         );

//         if (!res.ok) throw new Error("Failed to fetch chats");

//         const data = await res.json();
//         setChats(data.chats || []);
//       } catch (error) {
//         console.error("Chat list fetch error:", error);
//       }
//     };

//     loadChats();
//   }, [user]);

//   /* ================= LOAD MESSAGES ================= */
//   const loadMessages = async (chatId: number) => {
//     if (!user) return;

//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/chat/${user.userId}/${chatId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       );

//       if (!res.ok) return;

//       const data = await res.json();

//       setMessages((prev) => ({
//         ...prev,
//         [chatId]: data || [],
//       }));
//     } catch (err) {
//       console.error("Failed to load messages:", err);
//     }
//   };

//   /* ================= SOCKET INIT ================= */
//   useEffect(() => {
//     if (!user) return;

// const socket = io("http://localhost:5000", {
//   auth: {
//     token: localStorage.getItem("token"),
//     userId: user.userId,
//   },
// });


//     socketRef.current = socket;

//     socket.on("getOnlineUsers", (users: string[]) => {
//       setOnlineUsers(users.map(Number));
//     });

//     socket.on("receiveMessage", (msg: Message) => {
//       const senderId = msg.senderId;
//       const receiverId = msg.receiverId;

//       const chatUserId =
//         senderId === Number(user.userId) ? receiverId : senderId;

//       setMessages((prev) => ({
//         ...prev,
//         [chatUserId]: [...(prev[chatUserId] || []), msg],
//       }));

//       if (selectedChatRef.current?.id !== chatUserId) {
//         setUnreadChats((prev) => new Set(prev).add(chatUserId));
//       }
//     });

//     return () => {
//       socket.disconnect();
//     };
//   }, [user]);

//   /* ================= SELECT CHAT ================= */
//   // const selectChat = (chat: ChatUser) => {
//   //   if (!socketRef.current || !user) return;

//   //   const socket = socketRef.current;

//   //   if (selectedChatRef.current) {
//   //     socket.emit("leaveRoom", {
//   //       user1: Number(user.userId),
//   //       user2: Number(selectedChatRef.current.id),
//   //     });
//   //   }

//   //   socket.emit("joinRoom", {
//   //     user1: Number(user.userId),
//   //     user2: Number(chat.id),
//   //   });

//   //   setSelectedChat(chat);
//   //   selectedChatRef.current = chat;

//   //   loadMessages(chat.id);

//   //   setUnreadChats((prev) => {
//   //     const updated = new Set(prev);
//   //     updated.delete(chat.id);
//   //     return updated;
//   //   });
//   // };
// const selectChat = (chat: ChatUser) => {
//   if (!socketRef.current || !user) return;

//   const socket = socketRef.current;

//   socket.emit("joinRoom", {
//     user1: Number(user.userId),
//     user2: Number(chat.id),
//   });
  

//   setSelectedChat(chat);
//   selectedChatRef.current = chat;

//   loadMessages(chat.id);

//   setUnreadChats((prev) => {
//     const updated = new Set(prev);
//     updated.delete(chat.id);
//     return updated;
//   });

//   // ================= AUTO OFFLINE MESSAGE =================
//   const isAdmin = user.role === "ADMIN";
//   const isOnline = onlineUsers.includes(chat.id);

//   if (isAdmin && !isOnline) {
//     socket.emit("sendMessage", {
//       senderId: Number(user.userId),
//       receiverId: Number(chat.id),
//       message: "", // empty message
//     });
//   }
// };

//   /* ================= SEND MESSAGE ================= */
//   // const sendMessage = async (payload: SendMessagePayload) => {
//   //   if (!socketRef.current || !selectedChatRef.current || !user) return;
//   //   if (!payload.text.trim() && !payload.file) return;

//   //   let fileUrl = "";
//   //   let fileName = "";
//   //   let fileType = "";

//   //   if (payload.file) {
//   //     const formData = new FormData();
//   //     formData.append("file", payload.file);

//   //     const res = await fetch("http://localhost:5000/api/upload", {
//   //       method: "POST",
//   //       headers: {
//   //         Authorization: `Bearer ${localStorage.getItem("token")}`,
//   //       },
//   //       body: formData,
//   //     });

//   //     const data = await res.json();

//   //     fileUrl = data.fileUrl;
//   //     fileName = payload.file.name;
//   //     fileType = payload.file.type;
//   //   }

//   //   const messagePayload: Message = {
//   //     senderId: Number(user.userId),
//   //     receiverId: Number(selectedChatRef.current.id),
//   //     message: payload.text,
//   //     fileUrl,
//   //     fileName,
//   //     fileType,
//   //   };

//   //   socketRef.current.emit("sendMessage", messagePayload);

//   //   setMessages((prev) => ({
//   //     ...prev,
//   //     [selectedChatRef.current!.id]: [
//   //       ...(prev[selectedChatRef.current!.id] || []),
//   //       messagePayload,
//   //     ],
//   //   }));
//   // };

//   const sendMessage = async (payload: SendMessagePayload) => {
//   if (!socketRef.current || !selectedChatRef.current || !user) return;
//   if (!payload.text.trim() && !payload.file) return;

//   let fileUrl = "";
//   let fileName = "";
//   let fileType = "";

//   if (payload.file) {
//     const formData = new FormData();
//     formData.append("file", payload.file);

//     const res = await fetch("http://localhost:5000/api/upload", {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//       body: formData,
//     });

//     const data = await res.json();

//     fileUrl = data.fileUrl;
//     fileName = payload.file.name;
//     fileType = payload.file.type;
//   }

//   const messagePayload: Message = {
//     senderId: Number(user.userId),
//     receiverId: Number(selectedChatRef.current.id),
//     message: payload.text,
//     fileUrl,
//     fileName,
//     fileType,
//   };

//   //  ONLY EMIT — DO NOT manually setMessages
//   socketRef.current.emit("sendMessage", messagePayload);
// };

//   /* ================= DELETE MESSAGE ================= */
//   const deleteMessage = (chatId: number, index: number): void => {
//     setMessages((prev) => {
//       const updated = { ...prev };

//       if (!updated[chatId]) return prev;

//       updated[chatId] = updated[chatId].filter(
//         (_msg: Message, i: number) => i !== index
//       );

//       return updated;
//     });
//   };

//   /* ================= MARK READ ================= */
//   const markChatAsRead = (chatId: number) => {
//     setUnreadChats((prev) => {
//       const updated = new Set(prev);
//       updated.delete(chatId);
//       return updated;
//     });
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         chats,
//         selectedChat,
//         selectChat,
//         socket: socketRef.current,
//         unreadChats,
//         markChatAsRead,
//         sendMessage,
//         deleteMessage, // INCLUDED
//         messages,
//         onlineUsers,
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };

// export const useChat = () => {
//   const ctx = useContext(ChatContext);
//   if (!ctx) throw new Error("useChat must be used inside ChatProvider");
//   return ctx;
// };


// import React, {
//   createContext,
//   useContext,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { io, Socket } from "socket.io-client";
// import { useAuth } from "../../Context/AuthContext";

// export type ChatUser = {
//   id: number;
//   name: string;
// };

// export type Message = {
//   senderId: number;
//   receiverId: number;
//   message: string;
//   fileUrl?: string;
//   fileName?: string;
//   fileType?: string;
// };

// export interface SendMessagePayload {
//   text: string;
//   file?: File | null;
// }

// type ChatContextType = {
//   chats: ChatUser[];
//   selectedChat?: ChatUser;
//   selectChat: (chat: ChatUser) => void;
//   socket: Socket | null;
//   unreadChats: Set<number>;
//   markChatAsRead: (chatId: number) => void;
//   sendMessage: (payload: SendMessagePayload) => void;
//   deleteMessage: (chatId: number, index: number) => void;
//   messages: Record<number, Message[]>;
//   onlineUsers: number[];
// };

// const ChatContext = createContext<ChatContextType | null>(null);

// export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
//   const auth = useAuth();
//   const user = auth?.user;

//   const socketRef = useRef<Socket | null>(null);
//   const selectedChatRef = useRef<ChatUser | undefined>(undefined);

//   const [selectedChat, setSelectedChat] = useState<ChatUser>();
//   const [chats, setChats] = useState<ChatUser[]>([]);
//   const [unreadChats, setUnreadChats] = useState<Set<number>>(new Set());
//   const [messages, setMessages] = useState<Record<number, Message[]>>({});
//   const [onlineUsers, setOnlineUsers] = useState<number[]>([]);

//   const DEFAULT_OFFLINE_MESSAGE =
//     "User is currently offline. We will respond to you shortly.";

//   /* ================= FETCH CHAT LIST ================= */
//   useEffect(() => {
//     if (!user) return;

//     const loadChats = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:5000/api/chat?userId=${user.userId}`,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//           }
//         );

//         if (!res.ok) throw new Error("Failed to fetch chats");

//         const data = await res.json();
//         setChats(data.chats || []);
//       } catch (error) {
//         console.error("Chat list fetch error:", error);
//       }
//     };

//     loadChats();
//   }, [user]);

//   /* ================= LOAD MESSAGES ================= */
//   const loadMessages = async (chatId: number) => {
//     if (!user) return;

//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/chat/${user.userId}/${chatId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       );

//       if (!res.ok) return;

//       const data = await res.json();

//       setMessages((prev) => ({
//         ...prev,
//         [chatId]: data || [],
//       }));
//     } catch (err) {
//       console.error("Failed to load messages:", err);
//     }
//   };

//   /* ================= SOCKET INIT ================= */
//   useEffect(() => {
//     if (!user) return;

//     const socket = io("http://localhost:5000", {
//       auth: {
//         token: localStorage.getItem("token"),
//         userId: user.userId,
//       },
//     });

//     socketRef.current = socket;

//     socket.on("getOnlineUsers", (users: string[]) => {
//       setOnlineUsers(users.map(Number));
//     });

//     socket.on("receiveMessage", (msg: Message) => {
//       const chatUserId =
//         msg.senderId === Number(user.userId)
//           ? msg.receiverId
//           : msg.senderId;

//       setMessages((prev) => ({
//         ...prev,
//         [chatUserId]: [...(prev[chatUserId] || []), msg],
//       }));

//       if (selectedChatRef.current?.id !== chatUserId) {
//         setUnreadChats((prev) => new Set(prev).add(chatUserId));
//       }
//     });

//     return () => {
//       socket.disconnect();
//     };
//   }, [user]);

//   /* ================= SELECT CHAT ================= */
//   const selectChat = async (chat: ChatUser) => {
//     if (!socketRef.current || !user) return;

//     const socket = socketRef.current;

//     socket.emit("joinRoom", {
//       user1: Number(user.userId),
//       user2: Number(chat.id),
//     });

//     setSelectedChat(chat);
//     selectedChatRef.current = chat;

//     await loadMessages(chat.id);

//     setUnreadChats((prev) => {
//       const updated = new Set(prev);
//       updated.delete(chat.id);
//       return updated;
//     });

//     /* ================= AUTO OFFLINE MESSAGE ================= */
//     const isAdmin = user.role === "ADMIN";
//     const isOnline = onlineUsers.includes(chat.id);

//     const chatMessages = messages[chat.id] || [];

//     const hasSentBefore = chatMessages.some(
//       (msg) =>
//         msg.senderId === Number(user.userId) &&
//         msg.message === DEFAULT_OFFLINE_MESSAGE
//     );

//     if (isAdmin && !isOnline && !hasSentBefore) {
//       const defaultMessage: Message = {
//         senderId: Number(user.userId),
//         receiverId: Number(chat.id),
//         message: DEFAULT_OFFLINE_MESSAGE,
//       };

//       socket.emit("sendMessage", defaultMessage);
//     }
//   };

//   /* ================= SEND MESSAGE ================= */
//   const sendMessage = async (payload: SendMessagePayload) => {
//     if (!socketRef.current || !selectedChatRef.current || !user) return;
//     if (!payload.text.trim() && !payload.file) return;

//     let fileUrl = "";
//     let fileName = "";
//     let fileType = "";

//     if (payload.file) {
//       const formData = new FormData();
//       formData.append("file", payload.file);

//       const res = await fetch("http://localhost:5000/api/upload", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//         body: formData,
//       });

//       const data = await res.json();
//       fileUrl = data.fileUrl;
//       fileName = payload.file.name;
//       fileType = payload.file.type;
//     }

//     const messagePayload: Message = {
//       senderId: Number(user.userId),
//       receiverId: Number(selectedChatRef.current.id),
//       message: payload.text,
//       fileUrl,
//       fileName,
//       fileType,
//     };

//     socketRef.current.emit("sendMessage", messagePayload);
//   };

//   /* ================= DELETE MESSAGE ================= */
//   const deleteMessage = (chatId: number, index: number): void => {
//     setMessages((prev) => {
//       const updated = { ...prev };
//       if (!updated[chatId]) return prev;

//       updated[chatId] = updated[chatId].filter(
//         (_msg: Message, i: number) => i !== index
//       );

//       return updated;
//     });
//   };

//   /* ================= MARK READ ================= */
//   const markChatAsRead = (chatId: number) => {
//     setUnreadChats((prev) => {
//       const updated = new Set(prev);
//       updated.delete(chatId);
//       return updated;
//     });
//   };

//   return (
//     <ChatContext.Provider
//       value={{
//         chats,
//         selectedChat,
//         selectChat,
//         socket: socketRef.current,
//         unreadChats,
//         markChatAsRead,
//         sendMessage,
//         deleteMessage,
//         messages,
//         onlineUsers,
//       }}
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };

// export const useChat = () => {
//   const ctx = useContext(ChatContext);
//   if (!ctx) throw new Error("useChat must be used inside ChatProvider");
//   return ctx;
// };


import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { io, Socket } from "socket.io-client";
import { useAuth } from "../../Context/AuthContext";

export type ChatUser = {
  id: number;
  name: string;
};

export type Message = {
  senderId: number;
  receiverId: number;
  message: string;
  fileUrl?: string;
  fileName?: string;
  fileType?: string;
};

export interface SendMessagePayload {
  text: string;
  file?: File | null;
}

type ChatContextType = {
  chats: ChatUser[];
  selectedChat?: ChatUser;
  selectChat: (chat: ChatUser) => void;
  socket: Socket | null;
  unreadChats: Set<number>;
  markChatAsRead: (chatId: number) => void;
  sendMessage: (payload: SendMessagePayload) => void;
  deleteMessage: (chatId: number, index: number) => void;
  messages: Record<number, Message[]>;
  onlineUsers: number[];
};

const ChatContext = createContext<ChatContextType | null>(null);

export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuth();
  const user = auth?.user;

  const socketRef = useRef<Socket | null>(null);
  const selectedChatRef = useRef<ChatUser | undefined>(undefined);

  const [selectedChat, setSelectedChat] = useState<ChatUser>();
  const [chats, setChats] = useState<ChatUser[]>([]);
  const [unreadChats, setUnreadChats] = useState<Set<number>>(new Set());
  const [messages, setMessages] = useState<Record<number, Message[]>>({});
  const [onlineUsers, setOnlineUsers] = useState<number[]>([]);

  /* ================= FETCH CHAT LIST ================= */
  useEffect(() => {
    if (!user) return;

    const loadChats = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/chat?userId=${user.userId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch chats");

        const data = await res.json();
        setChats(data.chats || []);
      } catch (error) {
        console.error("Chat list fetch error:", error);
      }
    };

    loadChats();
  }, [user]);

  /* ================= LOAD MESSAGES ================= */
  const loadMessages = async (chatId: number) => {
    if (!user) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/chat/${user.userId}/${chatId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!res.ok) return;

      const data = await res.json();

      setMessages((prev) => ({
        ...prev,
        [chatId]: data || [],
      }));
    } catch (err) {
      console.error("Failed to load messages:", err);
    }
  };

  /* ================= SOCKET INIT ================= */
  useEffect(() => {
    if (!user) return;

    const socket = io("http://localhost:5000", {
      auth: {
        token: localStorage.getItem("token"),
        userId: user.userId,
      },
    });

    socketRef.current = socket;

    socket.on("getOnlineUsers", (users: number[]) => {
      setOnlineUsers(users.map(Number));
    });

    socket.on("receiveMessage", (msg: Message) => {
      const chatUserId =
        msg.senderId === Number(user.userId)
          ? msg.receiverId
          : msg.senderId;

      setMessages((prev) => ({
        ...prev,
        [chatUserId]: [...(prev[chatUserId] || []), msg],
      }));

      if (selectedChatRef.current?.id !== chatUserId) {
        setUnreadChats((prev) => new Set(prev).add(chatUserId));
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [user]);

  /* ================= SELECT CHAT ================= */
  const selectChat = async (chat: ChatUser) => {
    if (!socketRef.current || !user) return;

    const socket = socketRef.current;

    socket.emit("joinRoom", {
      user1: Number(user.userId),
      user2: Number(chat.id),
    });

    setSelectedChat(chat);
    selectedChatRef.current = chat;

    await loadMessages(chat.id);

    setUnreadChats((prev) => {
      const updated = new Set(prev);
      updated.delete(chat.id);
      return updated;
    });
  };

  /* ================= SEND MESSAGE ================= */
  const sendMessage = async (payload: SendMessagePayload) => {
    if (!socketRef.current || !selectedChatRef.current || !user) return;
    if (!payload.text.trim() && !payload.file) return;

    let fileUrl = "";
    let fileName = "";
    let fileType = "";

    if (payload.file) {
      const formData = new FormData();
      formData.append("file", payload.file);

      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const data = await res.json();
      fileUrl = data.fileUrl;
      fileName = payload.file.name;
      fileType = payload.file.type;
    }

    const messagePayload: Message = {
      senderId: Number(user.userId),
      receiverId: Number(selectedChatRef.current.id),
      message: payload.text,
      fileUrl,
      fileName,
      fileType,
    };

    socketRef.current.emit("sendMessage", messagePayload);
  };

  /* ================= DELETE MESSAGE ================= */
  const deleteMessage = (chatId: number, index: number): void => {
    setMessages((prev) => {
      const updated = { ...prev };
      if (!updated[chatId]) return prev;

      updated[chatId] = updated[chatId].filter(
        (_msg: Message, i: number) => i !== index
      );

      return updated;
    });
  };

  /* ================= MARK READ ================= */
  const markChatAsRead = (chatId: number) => {
    setUnreadChats((prev) => {
      const updated = new Set(prev);
      updated.delete(chatId);
      return updated;
    });
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        selectedChat,
        selectChat,
        socket: socketRef.current,
        unreadChats,
        markChatAsRead,
        sendMessage,
        deleteMessage,
        messages,
        onlineUsers,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside ChatProvider");
  return ctx;
};
