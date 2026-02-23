// // src/Components/UserManagement/UserManagement.tsx
// import React, { useEffect, useState } from "react";
// import "./UserManagement.scss";
// import {
//   FaSearch,
//   FaPlus,
//   FaTrash,
//   FaPen,
// } from "react-icons/fa";
// import {
//   deleteUser,
//   fetchUsers,
//   updateUser,
//   sendOfflineEmail,
// } from "./UserMangement.service";
// import type { NotifyOfflineResponse } from "./UserMangement.service";
// import type { User } from "../../Model/user.model";
// import { useNavigate } from "react-router-dom";
// import { teamService } from "../TeamManagement/TeamManagement.service";
// import type { TeamFormInputs } from "../../Model/team.model";
// import { useChat } from "../Chat/ChatContext";

// const ROWS_PER_PAGE = 5;

// const UserManagement = () => {
//   const navigate = useNavigate();
//   const { onlineUsers } = useChat(); // number[]

//   const [users, setUsers] = useState<User[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [editData, setEditData] = useState<Partial<User>>({});
//   const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);
//   const [teams, setTeams] = useState<TeamFormInputs[]>([]);

//   // Load Teams
//   useEffect(() => {
//     teamService
//       .getAllTeams()
//       .then(setTeams)
//       .catch((err) => console.error("Failed to load teams", err));
//   }, []);

//   // Load Users
//   useEffect(() => {
//     fetchUsers()
//       .then(setUsers)
//       .catch((err) => console.error("Failed to load users", err));
//   }, []);

//   const handleEditClick = (user: User) => {
//     setEditingId(user.userId);
//     setEditData({
//       username: user.username,
//       role: typeof user.role === "string" ? user.role : user.role?.role,
//       reportingManager: user.reportingManager,
//       project: user.project,
//     });
//   };

//   const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setEditData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSave = async (userId: number) => {
//     try {
//       const updated = await updateUser(userId, editData);
//       setUsers((prev) =>
//         prev.map((u) => (u.userId === userId ? { ...u, ...updated } : u))
//       );
//       setEditingId(null);
//     } catch {
//       alert("Update failed");
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if (!window.confirm("Delete this user?")) return;
//     await deleteUser(id);
//     setUsers((prev) => prev.filter((u) => u.userId !== id));
//     setSelectedUserIds((prev) => prev.filter((uid) => uid !== id));
//   };

//   const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.checked) {
//       setSelectedUserIds(paginatedUsers.map((u) => u.userId));
//     } else {
//       setSelectedUserIds([]);
//     }
//   };

//   const handleNotifyOffline = async () => {
//     if (!window.confirm("Send email to all offline users?")) return;
//     const res: NotifyOfflineResponse = await sendOfflineEmail();
//     alert(res.message);
//   };

//   const sortedUsers = [...users].sort((a, b) => a.userId - b.userId);
//   const filteredUsers = sortedUsers.filter((u) =>
//     u.username?.toLowerCase().includes(searchTerm.toLowerCase())
//   );
//   const paginatedUsers = filteredUsers.slice(
//     (currentPage - 1) * ROWS_PER_PAGE,
//     currentPage * ROWS_PER_PAGE
//   );

//   const allChecked =
//     paginatedUsers.length > 0 &&
//     paginatedUsers.every((u) => selectedUserIds.includes(u.userId));

//   return (
//     <div className="user-management">
//       <div className="topbar">
//         <h2>User Management</h2>

//         <div className="topbar-right">
//           <div className="search-box">
//             <FaSearch />
//             <input
//               placeholder="Search here..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>

//           <button onClick={() => navigate("/users/add")}>
//             <FaPlus /> Add User
//           </button>

//           <button onClick={handleNotifyOffline}>Notify Offline</button>
//         </div>
//       </div>

//       <table className="user-table">
//         <thead>
//           <tr>
//             <th>
//               <input type="checkbox" checked={allChecked} onChange={handleSelectAll} />
//             </th>
//             <th>User ID</th>
//             <th>Username</th>
//             <th>Role</th>
//             <th>Project</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {paginatedUsers.map((user) => (
//             <tr key={user.userId}>
//               <td>
//                 <input
//                   type="checkbox"
//                   checked={selectedUserIds.includes(user.userId)}
//                   onChange={() =>
//                     setSelectedUserIds((prev) =>
//                       prev.includes(user.userId)
//                         ? prev.filter((id) => id !== user.userId)
//                         : [...prev, user.userId]
//                     )
//                   }
//                 />
//               </td>

//               <td>{user.userId}</td>

//               <td>
//                 <span
//                   style={{
//                     color: onlineUsers.includes(user.userId)
//   ? "green"
//   : "gray",

//                     marginRight: 8,
//                   }}
//                 >
//                   ●
//                 </span>
//                 {user.username}
//               </td>

//               <td>{typeof user.role === "string" ? user.role : user.role?.role}</td>

//               <td>
//                 {teams.find((t) => t.id === Number(user.project))?.teamName ||
//                   user.project}
//               </td>

//               <td>
//                 <button onClick={() => handleEditClick(user)}>
//                   <FaPen />
//                 </button>
//                 <button onClick={() => handleDelete(user.userId)}>
//                   <FaTrash />
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default UserManagement;


// src/Components/UserManagement/UserManagement.tsx
import React, { useEffect, useState } from "react";
import "./UserManagement.scss";
import { FaSearch, FaPlus, FaTrash, FaPen } from "react-icons/fa";
import {
  deleteUser,
  fetchUsers,
  updateUser,
  sendOfflineEmail,
} from "./UserMangement.service";
import type { NotifyOfflineResponse } from "./UserMangement.service";
import type { User } from "../../Model/user.model";
import { useNavigate } from "react-router-dom";
import { teamService } from "../TeamManagement/TeamManagement.service";
import type { TeamFormInputs } from "../../Model/team.model";
import { useChat } from "../Chat/ChatContext";

const ROWS_PER_PAGE = 5;

const UserManagement: React.FC = () => {
  const navigate = useNavigate();
  const { onlineUsers } = useChat();

  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<User>>({});
  // const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);
  const [teams, setTeams] = useState<TeamFormInputs[]>([]);

  // Load Teams
  useEffect(() => {
    teamService.getAllTeams().then(setTeams).catch(console.error);
  }, []);

  // Load Users
  useEffect(() => {
    fetchUsers().then(setUsers).catch(console.error);
  }, []);

  const handleEditClick = (user: User) => {
    setEditingId(user.userId);
    setEditData({
      username: user.username,
      role: typeof user.role === "string" ? user.role : user.role?.role,
      project: user.project,
    });
  };

  const handleEditChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (userId: number) => {
    try {
      const updated = await updateUser(userId, editData);

      setUsers((prev) =>
        prev.map((u) =>
          u.userId === userId ? { ...u, ...updated } : u
        )
      );

      setEditingId(null);
    } catch {
      alert("Update failed");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this user?")) return;
    await deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.userId !== id));
  };

  const handleNotifyOffline = async () => {
    if (!window.confirm("Send email to all offline users?")) return;
    const res: NotifyOfflineResponse = await sendOfflineEmail();
    alert(res.message);
  };

  const sortedUsers = [...users].sort((a, b) => a.userId - b.userId);

  const filteredUsers = sortedUsers.filter((u) =>
    u.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ROWS_PER_PAGE,
    currentPage * ROWS_PER_PAGE
  );

  // const allChecked =
  //   paginatedUsers.length > 0 &&
  //   paginatedUsers.every((u) =>
  //     selectedUserIds.includes(u.userId)
  //   );

  return (
    <div className="user-management">
      <div className="topbar">
        <h2>User Management</h2>

        <div className="topbar-right">
          <div className="search-box">
            <FaSearch />
            <input
              placeholder="Search here..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button onClick={() => navigate("/users/add")}>
            <FaPlus /> Add User
          </button>

          <button onClick={handleNotifyOffline}>
            Notify Offline
          </button>
        </div>
      </div>

      <table className="user-table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Username</th>
            <th>Role</th>
            <th>Project</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {paginatedUsers.map((user) => (
            <tr key={user.userId}>
              <td>{user.userId}</td>

              <td>
                <span
                  style={{
                    color: onlineUsers.includes(user.userId)
                      ? "green"
                      : "gray",
                    marginRight: 8,
                  }}
                >
                  ●
                </span>

                {editingId === user.userId ? (
                  <input
                    name="username"
                    value={editData.username || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  user.username
                )}
              </td>

              <td>
                {editingId === user.userId ? (
                  <input
                    name="role"
                   value={
  typeof editData.role === "string"
    ? editData.role
    : editData.role?.role || ""
}

                    onChange={handleEditChange}
                  />
                ) : typeof user.role === "string" ? (
                  user.role
                ) : (
                  user.role?.role
                )}
              </td>

              <td>
                {teams.find(
                  (t) => t.id === Number(user.project)
                )?.teamName || user.project}
              </td>

              <td>
                {editingId === user.userId ? (
                  <button
                    onClick={() =>
                      handleSave(user.userId)
                    }
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      handleEditClick(user)
                    }
                  >
                    <FaPen />
                  </button>
                )}

                <button
                  onClick={() =>
                    handleDelete(user.userId)
                  }
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Simple Pagination */}
      <div style={{ marginTop: 20 }}>
        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage((p) => p - 1)
          }
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {currentPage}
        </span>

        <button
          disabled={
            currentPage * ROWS_PER_PAGE >=
            filteredUsers.length
          }
          onClick={() =>
            setCurrentPage((p) => p + 1)
          }
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default UserManagement;
