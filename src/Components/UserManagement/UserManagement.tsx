import React, { useEffect, useState } from 'react';
import './UserManagement.scss';

import { FaSearch, FaPlus, FaTrash, FaPen, FaCheck, FaTimes } from 'react-icons/fa';
import { deleteUser, fetchUsers, updateUser } from './UserMangement.service';
import type { User } from '../../Model/user.model';
import { useNavigate } from 'react-router-dom';

const ROWS_PER_PAGE = 10;

const UserManagement = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<User>>({});
  const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (error) {
        console.error("Failed to load users", error);
      }
    };

    loadUsers();
  }, []);

  const handleEditClick = (user: User) => {
    setEditingId(user.userId);
    setEditData({
      username: user.username,
      role: typeof user.role === 'string' ? user.role : user.role?.role,
      reportingManager: user.reportingManager,
      project: user.project
    });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (userId: number) => {
    try {
      const updated = await updateUser(userId, editData);
      setUsers(prev =>
        prev.map(user => (user.userId === userId ? { ...user, ...updated } : user))
      );
      setEditingId(null);
    } catch (error) {
      console.error("Failed to update user", error);
      alert("Update failed");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Delete this user?")) {
      try {
        await deleteUser(id);
        setUsers(users.filter(u => u.userId !== id));
        setSelectedUserIds(selectedUserIds.filter(uid => uid !== id));
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const allVisibleIds = paginatedUsers.map(user => user.userId);
      setSelectedUserIds(allVisibleIds);
    } else {
      setSelectedUserIds([]);
    }
  };

  const handleSelectOne = (userId: number) => {
    if (selectedUserIds.includes(userId)) {
      setSelectedUserIds(selectedUserIds.filter(id => id !== userId));
    } else {
      setSelectedUserIds([...selectedUserIds, userId]);
    }
  };

  const sortedUsers = [...users].sort((a, b) => a.userId - b.userId);
  const filteredUsers = sortedUsers.filter(user =>
    user.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ROWS_PER_PAGE,
    currentPage * ROWS_PER_PAGE
  );
  const totalPages = Math.ceil(filteredUsers.length / ROWS_PER_PAGE);

  const allChecked = paginatedUsers.every(user => selectedUserIds.includes(user.userId));

  return (
    <div className="user-management">
      <div className="topbar">
        <h2>User Management</h2>
        <div className="topbar-right">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search here..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="add-user-btn" onClick={() => navigate('/users/add')}>
            <FaPlus /> Add User
          </button>
        </div>
      </div>

      <table className="user-table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                checked={allChecked}
                onChange={handleSelectAll}
              />
            </th>
            <th>User ID</th>
            <th>Username</th>
            <th>Role</th>
            <th>Project</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedUsers.map(user => (
            <tr key={user.userId}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedUserIds.includes(user.userId)}
                  onChange={() => handleSelectOne(user.userId)}
                />
              </td>
              <td>{user.userId}</td>
              <td>
                {editingId === user.userId ? (
                  <input
                    name="username"
                    value={editData.username || ''}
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
                    value={typeof editData.role === 'string' ? editData.role : editData.role?.role || ''}
                    onChange={handleEditChange}
                  />
                ) : (
                  typeof user.role === 'string' ? user.role : user.role?.role
                )}
              </td>
              <td>
                {editingId === user.userId ? (
                  <input
                    name="project"
                    value={editData.project || ''}
                    onChange={handleEditChange}
                  />
                ) : (
                  user.project
                )}
              </td>
              <td className="action-buttons">
                {editingId === user.userId ? (
                  <>
                    <button className="btn-icon save-btn" onClick={() => handleSave(user.userId)}>
                      <FaCheck />
                    </button>
                    <button className="btn-icon cancel-btn" onClick={handleCancel}>
                      <FaTimes />
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btn-icon icon-edit" onClick={() => handleEditClick(user)}>
                      <FaPen />
                    </button>
                    <button className="btn-icon icon-delete" onClick={() => handleDelete(user.userId)}>
                      <FaTrash />
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>{'<<'}</button>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>{'<'}</button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            className={currentPage === i + 1 ? 'active' : ''}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>{'>'}</button>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(totalPages)}>{'>>'}</button>
      </div>
    </div>
  );
};

export default UserManagement;
