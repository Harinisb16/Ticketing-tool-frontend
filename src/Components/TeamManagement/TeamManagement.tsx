import React, { useEffect, useState } from 'react';
import './TeamManagement.scss';
import { FaTrash, FaEdit, FaPlus, FaCheck, FaTimes, FaSearch } from 'react-icons/fa';
import { teamService } from './TeamManagement.service';
import type { TeamFormInputs } from '../../Model/team.model';
import { useNavigate } from 'react-router-dom';
import { fetchUsers } from '../UserManagement/UserMangement.service';

const TeamManagement = () => {
  const [teams, setTeams] = useState<TeamFormInputs[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<TeamFormInputs>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const itemsPerPage = 10;

  const navigate = useNavigate();

  // Filter teams by search term
  const filteredTeams: TeamFormInputs[] = teams.filter((team) =>
    team.teamName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTeams = filteredTeams.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredTeams.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1); // Reset page on search
  }, [searchTerm]);

  useEffect(() => {
    const loadTeams = async () => {
      try {
        const data = await teamService.getAllTeams();
        setTeams(data);
      } catch (error) {
        console.error('Failed to load teams:', error);
      }
    };
    loadTeams();
  }, []);

  const handleEditClick = (team: TeamFormInputs) => {
    setEditingId(team.id);
    setEditData({
      teamName: team.teamName,
      projectId: team.projectId,
      project: team.project,
      description: team.project?.description || '',
      users: team.users || [],
    });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (id: number) => {
    try {
      const allUsers = await fetchUsers();
      const userIds = (editData.users || [])
        .map(user => allUsers.find(u => u.username === user.username)?.userId)
        .filter(Boolean) as number[];

      const payload = {
        teamName: editData.teamName,
        projectId: Number(editData.projectId),
        userIds,
        description: editData.description,
      };

      const updated = await teamService.updateTeam(id, payload);
      setTeams((prev) =>
        prev.map((team) => (team.id === id ? { ...team, ...updated } : team))
      );
      setEditingId(null);
      setEditData({});
    } catch (error) {
      console.error("Failed to update team", error);
      alert("Update failed");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this team?')) {
      try {
        await teamService.deleteTeam(id);
        setTeams((prev) => prev.filter((team) => team.id !== id));
      } catch (error) {
        console.error('Failed to delete team:', error);
      }
    }
  };

  const handleAdd = () => {
    navigate('/teams/add');
  };

  return (
    <div className="team-management">
      <div className="topbar">
        <h2>Team Management</h2>
                <div className="search-box">
        <FaSearch />
        <input
          type="text"
          placeholder="Search team..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
        <button className="add-team-btn" onClick={handleAdd}>
          <FaPlus /> Add Team
        </button>
  
      </div>
      <div className="section-title"></div>

    <div></div>

      <div className="team-table-wrapper">
        <table className="team-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Team Name</th>
              <th>Project</th>
              <th>Description</th>
              <th>Users</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentTeams.map((team) => (
              <tr key={team.id}>
                <td>{team.id}</td>
                <td>
                  {editingId === team.id ? (
                    <input
                      name="teamName"
                      value={editData.teamName || ''}
                      onChange={handleEditChange}
                    />
                  ) : (
                    team.teamName
                  )}
                </td>
                <td>
                  {editingId === team.id ? (
                    <input
                      name="projectId"
                      value={editData.projectId || ''}
                      onChange={handleEditChange}
                    />
                  ) : (
                    team.project?.projectName || '-'
                  )}
                </td>
                <td>
                  {editingId === team.id ? (
                    <textarea
                      name="description"
                      value={editData.description || ''}
                      onChange={handleEditChange}
                    />
                  ) : (
                    team.project?.description || '-'
                  )}
                </td>
                <td>
                  {editingId === team.id ? (
                    <input
                      name="users"
                      value={editData.users?.map((u) => u.username).join(', ') || ''}
                      onChange={(e) =>
                        setEditData((prev) => ({
                          ...prev,
                          users: e.target.value
                            .split(',')
                            .map((name) => ({ username: name.trim() })) as any,
                        }))
                      }
                    />
                  ) : (
                    team.users?.map((u) => u.username).join(', ') || '-'
                  )}
                </td>
                <td className="action-buttons">
                  {editingId === team.id ? (
                    <>
                      <button className="btn-icon save-btn" onClick={() => handleSave(team.id)}>
                        <FaCheck />
                      </button>
                      <button className="btn-icon cancel-btn" onClick={handleCancel}>
                        <FaTimes />
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="btn-icon icon-edit" onClick={() => handleEditClick(team)}>
                        <FaEdit />
                      </button>
                      <button
                        className="btn-icon icon-delete"
                        onClick={() => handleDelete(team.id)}
                      >
                        <FaTrash />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {filteredTeams.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center' }}>
                  No teams found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          &lt;
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            className={currentPage === i + 1 ? 'active' : ''}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default TeamManagement;
