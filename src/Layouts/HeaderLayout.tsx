// import React from 'react';
// import './HeaderLayout.scss';
// import { FaBell, FaEnvelope, FaBars } from 'react-icons/fa';

// const HeaderLayout = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
//   return (
//     <header className="header">
//       <button className="menu-icon" onClick={toggleSidebar}>
//         <FaBars />
//       </button>
//       <input className="search-input" type="text" placeholder="Search here..." />
//       <div className="icons">
//         <FaBell />
//         <FaEnvelope />
//         <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="user" />
//       </div>
//     </header>
//   );
// };

// export default HeaderLayout;

import React, { useState, useRef, useEffect } from 'react';
import './HeaderLayout.scss';
import { FaBell, FaEnvelope, FaBars, FaUserCircle } from 'react-icons/fa';
import { useNotification } from '../Context/NotificationContext';
import { Link, useNavigate } from 'react-router-dom';
import { getUserInfo } from '../Pages/LoginPage/login.service';

const HeaderLayout = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const { notifications } = useNotification();
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | null>(null);
    // const [userEmail, setUserEmail] = useState<string | null>(null);
  const user = getUserInfo();




    if (!user) return null; // if no user is logged in
  useEffect(() => {
    const email = localStorage.getItem("email");
    setUserEmail(email);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setShowPopup(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const togglePopup = () => {
    setShowPopup((prev) => !prev);
  };

  return (
    <header className="header">
      <button className="menu-icon" onClick={toggleSidebar}>
        <FaBars />
      </button>

      <div className="icons">
        {/* Bell Notification */}
        <div className="notification-wrapper" ref={notificationRef}>
          <FaBell
            className="icon-button"
            onClick={() => setShowNotifications((prev) => !prev)}
          />
          {notifications.length > 0 && (
            <span className="notification-count">{notifications.length}</span>
          )}
          {showNotifications && (
            <div className="notification-dropdown fancy">
              <ul>
                {notifications.length === 0 ? (
                  <li className="no-notification">No new notifications</li>
                ) : (
                  notifications.map((notif) => (
                    <li key={notif.id}>
                      <img src={notif.avatar} alt={notif.name} />
                      <div className="details">
                        <strong>{notif.name}</strong>
                        <p>{notif.message}</p>
                        {notif.name === 'System' && <Link to="/user/list" className="view-link">View</Link>}
                        {notif.name === 'Team' && <Link to="/team/list" className="view-link">View</Link>}
                        {notif.name === 'Ticket' && <Link to="/ticket/list" className="view-link">View</Link>}
                      </div>
                      <span className="time">{notif.time}</span>
                    </li>
                  ))
                )}
              </ul>
              <div className="see-all">See all incoming activity</div>
            </div>
          )}
        </div>

        {/* Profile Popup */}
        <FaEnvelope className="icon-button" onClick={togglePopup} />
        <img
          src="https://randomuser.me/api/portraits/men/75.jpg"
          alt="User"
          className="profile-pic"
          onClick={togglePopup}
        />

        {showPopup && (
       <div className="popup" ref={popupRef}>
  <div className="popup-header">
    <FaUserCircle className="user-icon" />
    <div>
      <p><strong>Name:</strong>{user.username}</p>
      <p><strong>User ID:</strong> EMP{user.userId}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  </div>
  <hr />
  <ul>
    <li>Login</li>
    <li>Forgot Password</li>
    <li>Sign Up</li>
       <li>Setting</li>
    <li>Log Out</li>
  </ul>
</div>
        )}
      </div>
    </header>
  );
};

export default HeaderLayout;
