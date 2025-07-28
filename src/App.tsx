// App.tsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SidebarLayout from './Layouts/SidebarLayout';
import HeaderLayout from './Layouts/HeaderLayout';

import './index.css'

import AddUserForm from './Components/UserManagement/AddUserForm';
import UserManagement from './Components/UserManagement/UserManagement';
import TeamManagement from './Components/TeamManagement/TeamManagement';
import TeamCreationForm from './Components/TeamManagement/AddTeamForm';
import SprintManagement from './Components/SprintManagement/SprintManagement';
import AddSprintForm from './Components/SprintManagement/AddSprintForm';
import TicketDashboard from './Components/TicketManagement/TicketManagement';
import AddTicketForm from './Components/TicketManagement/AddTicketForm';
// import ProductList from './Pages/ProductList';
// import ProductDetails from './Pages/ProductDetails';
// import Dashboard from './Pages/Dashboard';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <Router>
      <div className={`app-container ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        {isSidebarOpen && <SidebarLayout />}
        <div className="main-content">
          <HeaderLayout toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          <div className="p-4">
            <Routes>
               <Route path="/user/list" element={<UserManagement />} />
                <Route path="/team/list" element={<TeamManagement />} />
                 <Route path="/teams/add" element={<TeamCreationForm />} />
                <Route path="/users/add" element={<AddUserForm />} />
                  <Route path="/sprint/details" element={<SprintManagement />} />
                   <Route path="/sprint/add" element={<AddSprintForm />} />
                     <Route path="/ticket/list" element={<TicketDashboard />} />
                      <Route path="/ticket/add" element={<AddTicketForm />} />
              {/* <Route path="/" element={<Dashboard />} />
              <Route path="/products/list" element={<ProductList />} />
              <Route path="/products/details" element={<ProductDetails />} /> */}
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
