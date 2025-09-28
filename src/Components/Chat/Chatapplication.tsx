import React, { useEffect, useRef, useState } from "react";
import "./ChatLauncher.scss";
import { chatService } from "./chatService";


export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp?: number;
};

export default function ChatLauncher() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  

  const uid = () => Math.random().toString(36).slice(2);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    const newMsg: ChatMessage = {
      id: uid(),
      role: "user",
      text: text.trim(),
      timestamp: Date.now(),
    };
    setMessages((m) => [...m, newMsg]);
    setInput("");
    setSending(true);

    try {
      const response = await chatService.ask(newMsg.text);

   
      let reply = "";
      if (typeof response === "string") {
        reply = response;
      } else if (response.summary) {
        reply = response.summary;
      } else if (response.error) {
        reply = `⚠️ ${response.error}`;
      } else {
        reply = JSON.stringify(response, null, 2);
      }

      setMessages((m) => [
        ...m,
        {
          id: uid(),
          role: "assistant",
          text: reply,
          timestamp: Date.now(),
        },
      ]);
    } catch (err: any) {
      setMessages((m) => [
        ...m,
        {
          id: uid(),
          role: "assistant",
          text: `⚠️ Error: ${err.message}`,
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="chat-container">
      <header className="chat-header">
        <h2>Support Chat</h2>
        <p>We're here to help</p>
      </header>

      <div ref={listRef} className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-empty">Start a conversation...</div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`chat-bubble ${m.role}`}>
            <p>{m.text}</p>
            <span className="time">
              {new Date(m.timestamp ?? Date.now()).toLocaleTimeString()}
            </span>
          </div>
        ))}
      </div>

      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message…"
        />
        <button type="submit" disabled={sending || !input.trim()}>
          {sending ? "..." : "Send"}
        </button>
      </form>
    </div>
  );
}
