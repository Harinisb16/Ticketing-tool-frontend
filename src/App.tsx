
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import SidebarLayout from './Layouts/SidebarLayout';
import HeaderLayout from './Layouts/HeaderLayout';

import AddUserForm from './Components/UserManagement/AddUserForm';
import UserManagement from './Components/UserManagement/UserManagement';
import TeamManagement from './Components/TeamManagement/TeamManagement';
import TeamCreationForm from './Components/TeamManagement/AddTeamForm';
import SprintManagement from './Components/SprintManagement/SprintManagement';
import AddSprintForm from './Components/SprintManagement/AddSprintForm';
import TicketDashboard from './Components/TicketManagement/TicketManagement';
import AddTicketForm from './Components/TicketManagement/AddTicketForm';
import AddChildTicketForm from './Components/TicketManagement/ChildTicketForm';
import TaskBoard from './Components/TicketManagementdashboard.tsx/Ticketdashboard';
import UserDashboard from './Components/Common/Dashboard';
import TicketEditModel from './Components/TicketManagement/AddTicketeditform';
import LoginPage from './Pages/LoginPage/Login';

import { NotificationProvider } from './Context/NotificationContext';

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import TeamDashboard from './Components/TeamManagement/TeamDashboard/Teamdashboard';
import { ProjectManagement } from './Components/ProjectManagement/ProjectManagement';
import ProjectDetail from './Components/ProjectManagement/Projectdetails';
import Demo from './Layouts/ChatApplication';
import { useState } from 'react';


import AuthPage from './Pages/AuthPage/AuthPage';
import UserDetail from './Components/UserManagement/UserDataManagement/Userdata';
import TicketDetail from './Components/TicketManagement/TicketDetail/Ticketdetail';



function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <NotificationProvider>
      <Router>
        <Routes>
          {/* Default route - show login page */}
          <Route path="/" element={<AuthPage />} />


          {/* Protected routes with sidebar + header layout */}
          {isAuthenticated && (
            <Route
              path="/*"
              element={
                <div className={`app-container ${isSidebarOpen ? 'sidebar-open' : ''}`}>
                  {isSidebarOpen && <SidebarLayout />}
                  <div className="main-content">
                    <HeaderLayout toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
                    <div className="p-4">
                      <Routes>
                        <Route path="/dashboard" element={<UserDashboard />} />
                        <Route path="/" element={<AuthPage />} />

                        <Route path="/profile" element={<UserDetail />} />
                        <Route path="/user/list" element={<UserManagement />} />
                        <Route path="/users/add" element={<AddUserForm />} />
                        <Route path="/chat" element={<Demo />} />
                        <Route path="/team/list" element={<TeamManagement />} />
                        <Route path="/teamdashboard" element={<TeamDashboard />} />
                        <Route path="/projectdetail/:id" element={<ProjectDetail />} />
                        <Route path="/project" element={<ProjectManagement />} />
                        <Route path="/teams/add" element={<TeamCreationForm />} />
                        <Route path="/sprint/details" element={<SprintManagement />} />
                        <Route path="/sprint/add" element={<AddSprintForm />} />
                        <Route path="/ticket/list" element={<TicketDashboard />} />
                        <Route path="/ticket/:id" element={<TicketDetail />} />
                        <Route path="/ticket/add" element={<AddTicketForm />} />
                        <Route path="/childticket/add/:parentId" element={<AddChildTicketForm />} />
                        <Route path="/ticket" element={<TaskBoard />} />
                        <Route path="/sprint-page" element={<TicketEditModel />} />
                      </Routes>
                    </div>
                  </div>
                </div>
              }
            />
          )}

          {/* Redirect if unauthenticated */}
          {!isAuthenticated && (
            <Route path="*" element={<Navigate to="/" replace />} />
          )}
        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;
