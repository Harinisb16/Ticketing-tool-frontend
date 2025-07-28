import React from 'react';
import './HeaderLayout.scss';
import { FaBell, FaEnvelope, FaBars } from 'react-icons/fa';

const HeaderLayout = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <header className="header">
      <button className="menu-icon" onClick={toggleSidebar}>
        <FaBars />
      </button>
      <input className="search-input" type="text" placeholder="Search here..." />
      <div className="icons">
        <FaBell />
        <FaEnvelope />
        <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="user" />
      </div>
    </header>
  );
};

export default HeaderLayout;
