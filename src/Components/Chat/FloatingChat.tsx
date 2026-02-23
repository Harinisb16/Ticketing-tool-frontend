import { useState, useEffect } from "react";
import ChatSidebar from "./ChatSidebar";
import ChatWindow from "./ChatWindow";
import { useChat } from "./ChatContext";

const STORAGE_KEY = "floating_chat_open";

const FloatingChat = () => {
  const { selectedChat } = useChat();

  const [open, setOpen] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEY) === "true";
  });

  // view: "users" | "chat"
  const [view, setView] = useState<"users" | "chat">("users");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(open));
  }, [open]);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setOpen(e.newValue === "true");
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // When a chat is selected → switch to chat view
  useEffect(() => {
    if (selectedChat) {
      setView("chat");
    }
  }, [selectedChat]);

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} style={styles.floatingButton}>
          💬
        </button>
      )}

      {open && (
        <div style={styles.chatContainer}>
          {/* ================= HEADER ================= */}
          <div style={styles.header}>
            {view === "chat" && (
              <button
                style={styles.backButton}
                onClick={() => setView("users")}
              >
                &lt;
              </button>
            )}

            <span>
              {view === "chat" ? selectedChat?.name : "Users"}
            </span>

            <button
              style={styles.headerButton}
              onClick={() => setOpen(false)}
            >
              &minus;
            </button>
          </div>

          {/* ================= BODY ================= */}
          <div style={styles.body}>
            {view === "users" && (
              <div style={styles.sidebarFull}>
                <ChatSidebar />
              </div>
            )}

            {view === "chat" && (
              <div style={styles.windowFull}>
                <ChatWindow />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingChat;


const styles: any = {
  floatingButton: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    fontSize: "24px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg, #4f8cff, #2563eb)",
    color: "white",
    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.4)",
    zIndex: 999999,
  },

  chatContainer: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "380px",
    height: "550px",
    backgroundColor: "#f9fafb",
    borderRadius: "18px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.18)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: 999999,
  },

  header: {
    padding: "14px",
    background: "linear-gradient(135deg, #2563eb, #1e40af)",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontWeight: 600,
  },

  backButton: {
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
    marginRight: "8px",
  },

  headerButton: {
    background: "rgba(255,255,255,0.2)",
    border: "none",
    borderRadius: "6px",
    width: "30px",
    height: "20px",
    cursor: "pointer",
    color: "white",
  },

  body: {
    flex: 1,
    display: "flex",
    overflow: "hidden",
  },

  sidebarFull: {
    width: "100%",
    overflowY: "auto",
    padding: "12px",
    backgroundColor: "#ffffff",
  },

  windowFull: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f3f4f6",
  },
};
