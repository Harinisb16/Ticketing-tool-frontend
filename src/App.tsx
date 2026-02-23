import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useState } from "react";

import SidebarLayout from "./Layouts/SidebarLayout";
import HeaderLayout from "./Layouts/HeaderLayout";
// import ChatApplication from "./Layouts/ChatApplication";

import AddUserForm from "./Components/UserManagement/AddUserForm";
import UserManagement from "./Components/UserManagement/UserManagement";
import TeamManagement from "./Components/TeamManagement/TeamManagement";
import TeamCreationForm from "./Components/TeamManagement/AddTeamForm";
import SprintManagement from "./Components/SprintManagement/SprintManagement";
import AddSprintForm from "./Components/SprintManagement/AddSprintForm";
import TicketDashboard from "./Components/TicketManagement/TicketManagement";
import AddTicketForm from "./Components/TicketManagement/AddTicketForm";
import AddChildTicketForm from "./Components/TicketManagement/ChildTicketForm";
import TaskBoard from "./Components/TicketManagementdashboard/Ticketdashboard";
import UserDashboard from "./Components/Common/Dashboard";
import TicketEditModel from "./Components/TicketManagement/AddTicketeditform";
import TeamDashboard from "./Components/TeamManagement/TeamDashboard/Teamdashboard";
import { ProjectManagement } from "./Components/ProjectManagement/ProjectManagement";
import ProjectDetail from "./Components/ProjectManagement/Projectdetails";
import TeamDetail from "./Components/TeamManagement/TeamDashboard/Teamdetail";
import AuthPage from "./Pages/AuthPage/AuthPage";
import UserDetail from "./Components/UserManagement/UserDataManagement/Userdata";
import TicketDetail from "./Components/TicketManagement/TicketDetail/Ticketdetail";
import UserTickets from "./Components/TicketManagement/UserTickets";
import RoleRoute from "./Utils/RoleRoute";
import ChatPage from "./Pages/ChatPage";
import FloatingChat from "./Components/Chat/FloatingChat";

import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import EmbedChat from "./Pages/EmbedChat";

/* =========================
   Protected Layout
========================= */
const ProtectedLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className={`app-container ${isSidebarOpen ? "sidebar-open" : ""}`}>
    {isSidebarOpen && <SidebarLayout />}

    <div className="main-content">
      <HeaderLayout toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="p-4 content-area">
        <Outlet />
      </div>

      {/* Floating Chat */}
      <FloatingChat />
    </div>
  </div>
  );
};

/* =========================
   App
========================= */
const App = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<AuthPage />} />
  <Route path="/embed-chat" element={<EmbedChat />} />
      {/* Protected */}
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/dashboard/chat" element={<ChatPage />} />
        <Route path="/profile" element={<UserDetail />} />
        <Route path="/my-tickets" element={<UserTickets />} />
        <Route path="/ticket/:id" element={<TicketDetail />} />

        {/* Admin + Manager */}
        <Route element={<RoleRoute allowedRoles={["Admin", "Manager"]} />}>
          <Route path="/team/list" element={<TeamManagement />} />
          <Route path="/teams/add" element={<TeamCreationForm />} />
          <Route path="/project" element={<ProjectManagement />} />
        </Route>

        {/* Admin only */}
        <Route element={<RoleRoute allowedRoles={["Admin"]} />}>
          <Route path="/user/list" element={<UserManagement />} />
          <Route path="/users/add" element={<AddUserForm />} />
        </Route>

        {/* Tickets */}
        <Route path="/ticket/list" element={<TicketDashboard />} />
        <Route path="/ticket/add" element={<AddTicketForm />} />
        <Route path="/childticket/add/:parentId" element={<AddChildTicketForm />} />
        <Route path="/ticket-board" element={<TaskBoard />} />
        <Route path="/sprint-page" element={<TicketEditModel />} />

        {/* Sprint */}
        <Route path="/sprint/details" element={<SprintManagement />} />
        <Route path="/sprint/add" element={<AddSprintForm />} />

        {/* Team */}
        <Route path="/teamdashboard" element={<TeamDashboard />} />
        <Route path="/teamdetail/:id" element={<TeamDetail />} />

        {/* Project */}
        <Route path="/projectdetail/:id" element={<ProjectDetail />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
