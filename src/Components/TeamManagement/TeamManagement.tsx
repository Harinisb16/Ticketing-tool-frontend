import React, { useEffect, useState } from 'react';
import './TeamManagement.scss';
import { FaTrash, FaEdit, FaPlus, FaCheck, FaTimes } from 'react-icons/fa';
import { teamService } from './TeamManagement.service';
import type { TeamFormInputs } from '../../Model/team.model';
import { useNavigate } from 'react-router-dom';

const TeamManagement = () => {
  const [teams, setTeams] = useState<TeamFormInputs[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<TeamFormInputs>>({});
 const navigate = useNavigate();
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
    });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (id: number) => {
    try {
      const updated = await teamService.updateTeam(id, editData as TeamFormInputs);
      setTeams(prev => prev.map(team => team.id === id ? { ...team, ...updated } : team));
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
        setTeams(prev => prev.filter(team => team.id !== id));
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
           <button className="add-team-btn" onClick={handleAdd}>
          <FaPlus /> Add Team
        </button>
      </div>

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
            {teams.map(team => (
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
                    team.project?.projectName
                  )}
                </td>
                <td>{team.project?.description || '-'}</td>
                <td>{team.users?.map(u => u.username).join(', ')}</td>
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
                      <button className="btn-icon icon-delete" onClick={() => handleDelete(team.id)}>
                        <FaTrash />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {teams.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center' }}>No teams found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamManagement;
