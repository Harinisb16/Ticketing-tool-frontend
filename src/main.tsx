// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import App from "./App";
// import "./index.css";
// import "bootstrap/dist/css/bootstrap.min.css";

// const rootElement = document.getElementById("root");

// if (!rootElement) {
//   throw new Error("Root element not found");
// }

// createRoot(rootElement).render(
//   <StrictMode>
//     <App />
//   </StrictMode>
// );

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

import { AuthProvider } from "./Context/AuthContext";
import { ChatProvider } from "./Components/Chat/ChatContext";
import { NotificationProvider } from "./Context/NotificationContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <ChatProvider>
            <App />
          </ChatProvider>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
