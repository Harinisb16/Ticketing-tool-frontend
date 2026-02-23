import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000"); // change to production later

const WidgetChatWindow = () => {
  const [visitorId] = useState("visitor_" + Date.now());
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    socket.emit("joinWidget", { visitorId });

    socket.on("widgetReceive", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("widgetReceive");
    };
  }, [visitorId]);

  const handleSend = () => {
    if (!message.trim()) return;

    socket.emit("widgetMessage", {
      visitorId,
      message,
    });

    setMessages((prev) => [
      ...prev,
      { visitorId, message },
    ]);

    setMessage("");
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, overflowY: "auto", padding: 10 }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign:
                msg.visitorId === visitorId ? "right" : "left",
              marginBottom: 8,
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: 15,
                background:
                  msg.visitorId === visitorId
                    ? "#2563eb"
                    : "#e5e7eb",
                color:
                  msg.visitorId === visitorId
                    ? "white"
                    : "black",
              }}
            >
              {msg.message}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", padding: 10 }}>
        <input
          style={{ flex: 1 }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && handleSend()
          }
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default WidgetChatWindow;
    