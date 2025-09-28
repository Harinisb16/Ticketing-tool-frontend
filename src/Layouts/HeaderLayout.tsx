import { useState, useRef, useEffect } from "react";
import "./HeaderLayout.scss";
import { FaBell, FaEnvelope, FaBars } from "react-icons/fa";
import { useNotification } from "../Context/NotificationContext";
import { Link, useNavigate } from "react-router-dom";
import { clearUserInfo, getUserInfo } from "../Pages/LoginPage/login.service";
import type { LoginResponse } from "../Model/logn.model";

const HeaderLayout = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const { notifications } = useNotification();
  const navigate = useNavigate();

  // ✅ use LoginResponse directly (no LoggedInUser needed)
  const [currentUser, setCurrentUser] = useState<LoginResponse | null>(null);

  // ✅ Convert Windows path into valid URL
  const getPhotoUrl = (photo: string | null | undefined) => {
    if (!photo) return "/default-avatar.png";
    const filename = photo.split("\\").pop();
    return `http://localhost:5000/uploads/${filename}`;
  };

  // ✅ Load user from localStorage once
  useEffect(() => {
    const storedUser = getUserInfo();
    if (storedUser) {
      setCurrentUser(storedUser);
    }
  }, []);

  // ✅ Close notifications & popup on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setShowPopup(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const togglePopup = () => setShowPopup((prev) => !prev);

  return (
    <header className="header">
      <button className="menu-icon" onClick={toggleSidebar}>
        <FaBars />
      </button>

      <div className="icons">
        {/* 🔔 Notifications */}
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
                        {notif.name === "System" && (
                          <Link to="/user/list" className="view-link">
                            View
                          </Link>
                        )}
                        {notif.name === "Team" && (
                          <Link to="/team/list" className="view-link">
                            View
                          </Link>
                        )}
                        {notif.name === "Ticket" && (
                          <Link to="/ticket/list" className="view-link">
                            View
                          </Link>
                        )}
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

        {/* 📩 Mail */}
        <FaEnvelope className="icon-button" />

        {/* 👤 User Avatar */}
        {currentUser && (
          <img
            src={getPhotoUrl(currentUser.photo)}
            alt={currentUser.username}
            className="avatar"
            onClick={togglePopup}
          />
        )}

        {/* Popup */}
        {showPopup && currentUser && (
          <div className="popup" ref={popupRef}>
            <div className="popup-header">
              <img
                src={getPhotoUrl(currentUser.photo)}
                alt={currentUser.username}
                className="avatar"
              />
              <div>
                <p>
                  <strong>Name:</strong> {currentUser.username}
                </p>
                <p>
                  <strong>User ID:</strong> M000{currentUser.userId}
                </p>
                <p>
                  <strong>Email:</strong> {currentUser.email}
                </p>
                {/* <p>
                  <strong>Role:</strong> {currentUser.role}
                </p> */}
              </div>
            </div>
            <hr />
            <ul>
              <li onClick={() => navigate("/profile")}>Profile</li>
              <li onClick={() => navigate("/settings")}>Settings</li>
              <li
                onClick={() => {
                  clearUserInfo();
                  setCurrentUser(null);
                  navigate("/");
                }}
              >
                Log Out
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default HeaderLayout;
