// src/Layouts/ChatApplication.tsx

import React from "react";
import { App, FloatingChat, GuestChat } from "my-chat-app"; // ✅ From your plugin

function ChatApplication() {
  return (
    <div>
      {/* <App /> */}
      {/* Optional extras */}
      {/* <FloatingChat /> */}
      <GuestChat />
    </div>
  );
}

export default ChatApplication;
