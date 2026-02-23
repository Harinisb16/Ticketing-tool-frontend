// import { createRoot } from "react-dom/client";
// import FloatingChat from "./src/Components/Chat/FloatingChat";
// import { AuthProvider } from "./src/Context/AuthContext";

// const container = document.getElementById("chat-widget-root");

// if (container) {
//   createRoot(container).render(
//     <AuthProvider>
//       <FloatingChat />
//     </AuthProvider>
//   );
// }

// import { createRoot } from "react-dom/client";
// import FloatingChat from "./src/Components/Chat/FloatingChat";
// import { AuthProvider } from "./src/Context/AuthContext";
// import { ChatProvider } from "./src/Components/Chat/ChatContext";
// import React from "react";

// //  AUTO CREATE ROOT
// const ROOT_ID = "my-chat-widget-root";

// let container = document.getElementById(ROOT_ID);

// if (!container) {
//   container = document.createElement("div");
//   container.id = ROOT_ID;

//   container.style.position = "fixed";
//   container.style.bottom = "20px";
//   container.style.right = "20px";
//   container.style.zIndex = "999999";

//   document.body.appendChild(container);
// }

// //  MOUNT
// createRoot(container).render(
//   <React.StrictMode>
//     <AuthProvider>
//       <ChatProvider>
//         <FloatingChat />
//       </ChatProvider>
//     </AuthProvider>
//   </React.StrictMode>
// );

import { createRoot } from "react-dom/client";
import React from "react";
import FloatingChat from "./src/Components/Chat/FloatingChat";

declare global {
  interface Window {
    MyChatWidget: any;
  }
}

window.MyChatWidget = {
  init: (config: any) => {
    const ROOT_ID = "my-chat-widget-root";

    let container = document.getElementById(ROOT_ID);

    if (!container) {
      container = document.createElement("div");
      container.id = ROOT_ID;
      document.body.appendChild(container);
    }

    const root = createRoot(container);
    root.render(<FloatingChat />);
  },
};
