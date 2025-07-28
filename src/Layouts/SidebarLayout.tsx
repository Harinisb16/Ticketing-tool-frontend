// SidebarLayout.tsx
import React, { useState } from 'react';
import './SidebarLayout.scss';
import { NavLink } from 'react-router-dom';
import {
  BsGrid1X2Fill, BsPeopleFill, BsPersonLinesFill, BsCloudUpload,
  BsClipboardData, BsListUl, BsPersonGear, BsCardChecklist, BsKanban,
  BsBellFill, BsBoxArrowInRight, BsPersonPlus, BsKey, BsQrCode, BsGearFill,
  BsChevronDown, BsChevronUp
} from 'react-icons/bs';
import titleLogo from '../assets/titlelogo.png';

const SidebarLayout = () => {
  const [showUserSubMenu, setShowUserSubMenu] = useState(false);
  const [showTeamSubMenu, setShowTeamSubMenu] = useState(false);
  const [showSprintSubMenu, setShowSprintSubMenu] = useState(false);
  const [showProjectSubMenu, setShowProjectSubMenu] = useState(false);

  return (
    <aside className="sidebar">
      <div className="logo">
        <img src={titleLogo} alt="Logo" />
      </div>

      <nav>
        <p>Main</p>
        <ul>
          <li>
            <NavLink to="/"><BsGrid1X2Fill /> Dashboard</NavLink>
          </li>

          {/* User Management */}
          <li onClick={() => setShowUserSubMenu(!showUserSubMenu)} className="submenu-toggle">
            <span>
              <BsPeopleFill /> User Management {showUserSubMenu ? <BsChevronUp /> : <BsChevronDown />}
            </span>
          </li>
          {showUserSubMenu && (
            <ul className="submenu">
              <li><NavLink to="/user/list"><BsListUl /> User List</NavLink></li>
              <li><NavLink to="/user/details"><BsPersonLinesFill /> User Details</NavLink></li>
              <li><NavLink to="/user/upload"><BsCloudUpload /> User Upload</NavLink></li>
            </ul>
          )}

          {/* Team Management */}
          <li onClick={() => setShowTeamSubMenu(!showTeamSubMenu)} className="submenu-toggle">
            <span>
              <BsPeopleFill /> Team Management {showTeamSubMenu ? <BsChevronUp /> : <BsChevronDown />}
            </span>
          </li>
          {showTeamSubMenu && (
            <ul className="submenu">
              <li><NavLink to="/team/list"><BsPeopleFill /> Team List</NavLink></li>
              <li><NavLink to="/team/details"><BsPersonGear /> Team Details</NavLink></li>
            </ul>
          )}

          {/* Sprint Management */}
          <li onClick={() => setShowSprintSubMenu(!showSprintSubMenu)} className="submenu-toggle">
            <span>
              <BsKanban /> Sprint Management {showSprintSubMenu ? <BsChevronUp /> : <BsChevronDown />}
            </span>
          </li>
          {showSprintSubMenu && (
            <ul className="submenu">
              <li><NavLink to="/sprint/details"><BsKanban /> Sprint Details</NavLink></li>
              <li><NavLink to="/sprint"><BsBellFill /> Sprint Board</NavLink></li>
            </ul>
          )}

          {/* Project Management */}
          <li onClick={() => setShowProjectSubMenu(!showProjectSubMenu)} className="submenu-toggle">
            <span>
              <BsClipboardData /> Project Management {showProjectSubMenu ? <BsChevronUp /> : <BsChevronDown />}
            </span>
          </li>
          {showProjectSubMenu && (
            <ul className="submenu">
              <li><NavLink to="/project/list"><BsClipboardData /> Project List</NavLink></li>
              <li><NavLink to="/project"><BsClipboardData /> Project Board</NavLink></li>
            </ul>
          )}

          {/* Ticket Section (no submenu needed) */}
          <li><NavLink to="/ticket/list"><BsCardChecklist /> Ticket List</NavLink></li>
          <li><NavLink to="/ticket"><BsCardChecklist /> Ticket Management</NavLink></li>
        </ul>

        <p>Authentication</p>
        <ul>
          <li><NavLink to="/login"><BsBoxArrowInRight /> Login</NavLink></li>
          <li><NavLink to="/signup"><BsPersonPlus /> Sign Up</NavLink></li>
          <li><NavLink to="/forgot-password"><BsKey /> Forgot Password</NavLink></li>
          <li><NavLink to="/otp"><BsQrCode /> OTP Page</NavLink></li>
        </ul>

        <p>Settings</p>
        <ul>
          <li><NavLink to="/settings"><BsGearFill /> Settings</NavLink></li>
        </ul>
      </nav>
    </aside>
  );
};

export default SidebarLayout;
