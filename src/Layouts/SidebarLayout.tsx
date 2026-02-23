import { useState, useEffect } from 'react';
import './SidebarLayout.scss';
import { NavLink } from 'react-router-dom';
import {
  BsGrid1X2Fill, BsPeopleFill, 
  BsClipboardData, BsListUl, BsCardChecklist, BsKanban,
  BsBoxArrowInRight, BsPersonPlus, BsKey, BsQrCode, BsGearFill,
  BsChevronDown, BsChevronUp
} from 'react-icons/bs';
import titleLogo from '../assets/titlelogo.png';

const SidebarLayout = () => {
  const [showUserSubMenu, setShowUserSubMenu] = useState(false);
  const [showTeamSubMenu, setShowTeamSubMenu] = useState(false);
  const [showSprintSubMenu, setShowSprintSubMenu] = useState(false);
  const [showticketSubMenu, setShowticketSubMenu] = useState(false);
  const [showProjectSubMenu, setShowProjectSubMenu] = useState(false);
  const [
    searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const hasSearch = searchTerm.length > 0;
    setShowUserSubMenu(hasSearch);
    setShowTeamSubMenu(hasSearch);
    setShowSprintSubMenu(hasSearch);
    setShowticketSubMenu(hasSearch);
    setShowProjectSubMenu(hasSearch);
  }, [searchTerm]);

  return (
    <aside className="sidebar">
      <div className="logo">
        <img src={titleLogo} alt="Logo" />
      </div>

      <nav>
        <p>Main</p>
        <input
          className="search-input"
          type="text"
          placeholder="Search here..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
        />

        <ul>
          {"dashboard".includes(searchTerm) && (
            <li>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
                <BsGrid1X2Fill /> Dashboard
              </NavLink>
            </li>
          )}

          {/* User Management */}
          {(searchTerm === '' || searchTerm.includes('user')) && (
            <>
            <li className="submenu-toggle">
  <NavLink
    to="/user/list"
    className={({ isActive }) => (isActive ? "active" : "")}
    onClick={() => setShowUserSubMenu(true)}
  >
    <BsPeopleFill /> User Management
  </NavLink>
</li>


              {showUserSubMenu && (
                <ul className="submenu">
                  {"user list".includes(searchTerm) && (
                    <li>
                      <NavLink to="/user/list" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsListUl /> User List
                      </NavLink>
                    </li>
                  )}
                  {/* {"user details".includes(searchTerm) && (
                    <li>
                      <NavLink to="/user/details" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsPersonLinesFill /> User Details
                      </NavLink>
                    </li>
                  )}
                  {"user upload".includes(searchTerm) && (
                    <li>
                      <NavLink to="/user/upload" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsCloudUpload /> User Upload
                      </NavLink>
                    </li>
                  )} */}
                </ul>
              )}
            </>
          )}

          {/* Team Management */}
          {(searchTerm === '' || searchTerm.includes('team')) && (
            <>
            <li className="submenu-toggle">
  <NavLink
    to="/team/list"
    className={({ isActive }) => (isActive ? "active" : "")}
    onClick={() => setShowTeamSubMenu(true)}
  >
    <BsPeopleFill /> Team Management
  </NavLink>
</li>

              {showTeamSubMenu && (
                <ul className="submenu">
                  {"team list".includes(searchTerm) && (
                    <li>
                      <NavLink to="/team/list" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsPeopleFill /> Team List
                      </NavLink>
                    </li>
                  )}

                     {"team dashboard".includes(searchTerm) && (
                    <li>
                      <NavLink to="/teamdashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsCardChecklist /> Team Dashboard
                      </NavLink>
                    </li>
                  )}
                  {/* {"team details".includes(searchTerm) && (
                    <li>
                      <NavLink to="/team/details" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsPersonGear /> Team Details
                      </NavLink>
                    </li>
                  )} */}
                </ul>
              )}
            </>
          )}

          {/* Sprint Management */}
          {(searchTerm === '' || searchTerm.includes('sprint')) && (
            <>
              <li onClick={() => setShowSprintSubMenu(!showSprintSubMenu)} className="submenu-toggle">
                <span>
                  <BsKanban /> Sprint Management {showSprintSubMenu ? <BsChevronUp /> : <BsChevronDown />}
                </span>
              </li>
              {showSprintSubMenu && (
                <ul className="submenu">
                  {"sprint details".includes(searchTerm) && (
                    <li>
                      <NavLink to="/sprint/details" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsKanban /> Sprint Details
                      </NavLink>
                    </li>
                    
                  )}
                  {/* {"sprint board".includes(searchTerm) && (
                    <li>
                      <NavLink to="/sprint" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsBellFill /> Sprint Board
                      </NavLink>
                    </li>
                  )} */}
                </ul>
              )}
            </>
          )}

          {/* Ticket Management */}
          {(searchTerm === '' || searchTerm.includes('ticket')) && (
            <>
              <li onClick={() => setShowticketSubMenu(!showticketSubMenu)} className="submenu-toggle">
                <span>
                  <BsKanban /> Ticket Management {showticketSubMenu ? <BsChevronUp /> : <BsChevronDown />}
                </span>
              </li>
              {showticketSubMenu && (
                <ul className="submenu">
                  {"ticket list".includes(searchTerm) && (
                    <li>
                      <NavLink to="/ticket/list" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsCardChecklist /> Ticket List
                      </NavLink>
                    </li>
                  )}
                  {"ticket management".includes(searchTerm) && (
                    <li>
                      <NavLink to="/ticket" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsCardChecklist /> Ticket Management
                      </NavLink>
                    </li>
                  )}
                </ul>
              )}
            </>
          )}

          {/* Project Management */}
          {(searchTerm === '' || searchTerm.includes('project')) && (
            <>
              <li className="submenu-toggle">
  <NavLink
    to="/project"
    className={({ isActive }) => (isActive ? "active" : "")}
    onClick={() => setShowProjectSubMenu(true)}
  >
    <BsClipboardData /> Project Management
  </NavLink>
</li>

              {showProjectSubMenu && (
                <ul className="submenu">
                  {"project list".includes(searchTerm) && (
                    <li>
                      <NavLink to="/project" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsClipboardData /> Project List
                      </NavLink>
                    </li>
                  )}
                  {/* {"project board".includes(searchTerm) && (
                    <li>
                      <NavLink to="/project" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <BsClipboardData /> Project Board
                      </NavLink>
                    </li>
                  )} */}
                </ul>
              )}
            </>
          )}
        </ul>

        {/* Authentication */}
        <p>Apps</p>
        <ul>
          {"login".includes(searchTerm) && (
            <li>
            <NavLink to="/dashboard/chat" className={({ isActive }) => (isActive ? 'active' : '')}>
  <BsBoxArrowInRight /> Chat Application
</NavLink>

          </li>
          )}
          {"sign up".includes(searchTerm) && (
            <li>
              <NavLink to="/chatapp" className={({ isActive }) => (isActive ? 'active' : '')}>
                <BsPersonPlus /> chat
              </NavLink>
            </li>
          )}
          {"forgot password".includes(searchTerm) && (
            <li>
              <NavLink to="/forgot-password" className={({ isActive }) => (isActive ? 'active' : '')}>
                <BsKey /> Forgot Password
              </NavLink>
            </li>
          )}
          {"otp".includes(searchTerm) && (
            <li>
              <NavLink to="/otp" className={({ isActive }) => (isActive ? 'active' : '')}>
                <BsQrCode /> OTP Page
              </NavLink>
            </li>
          )}
        </ul>

        {/* Settings */}
        <p>Settings</p>
        <ul>
          {"settings".includes(searchTerm) && (
            <li>
              <NavLink to="/settings" className={({ isActive }) => (isActive ? 'active' : '')}>
                <BsGearFill /> Settings
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
    </aside>
  );
};

export default SidebarLayout;
