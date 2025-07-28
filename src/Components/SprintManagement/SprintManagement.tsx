import React, { useEffect, useState } from "react";
import "./SprintManagement.scss";
import {
  FaPen,
  FaTrash,
  FaPlus,
  FaCheck,
  FaTimes,
  FaSearch,
} from "react-icons/fa";
import { getAllSprints } from "./SprintMangement.service";
import type { SprintFormData } from "../../Model/sprint.model";
import { useNavigate } from "react-router-dom";


const SprintManagement = () => {
  const [sprints, setSprints] = useState<SprintFormData[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<SprintFormData>>({});
  const [searchTerm, setSearchTerm] = useState("");
 const navigate = useNavigate();
   useEffect(() => {
    const fetchSprints = async () => {
      try {
        const data = await getAllSprints();
        setSprints(data);
      } catch (error) {
        console.error("Error fetching sprints:", error);
      }
    };
    fetchSprints();
  }, []);

  const handleEditClick = (sprint: SprintFormData) => {
    setEditingId(sprint.id!);
    setEditData({ ...sprint });
  };

  const handleEditChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (id: number) => {
    setSprints((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...editData } : s))
    );
    setEditingId(null);
    setEditData({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Delete this sprint?")) {
      setSprints((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const filteredSprints = sprints.filter((s) =>
    s.sprintname.toLowerCase().includes(searchTerm.toLowerCase())
  );

 const handlesprintform = ()=>{
     navigate('/sprint/add');
  }

  return (
    <div className="sprint-management">
      <div className="topbar">
        <h2>Sprint Management</h2>
        <div className="topbar-right">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search Sprint..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="add-user-btn" onClick={handlesprintform}>
            <FaPlus /> Add Sprint
          </button>
        </div>
      </div>

      <div className="section-title">Sprint List</div>

      <table className="sprint-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Sprint Name</th>
            <th>Project</th>
            <th>Start</th>
            <th>End</th>
            <th>Team</th>
            <th>Status</th>
            <th>Goal</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredSprints.map((sprint) => (
            <tr key={sprint.id}>
              <td>{sprint.id}</td>
              <td>
                {editingId === sprint.id ? (
                  <input
                    name="sprintname"
                    value={editData.sprintname || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  sprint.sprintname
                )}
              </td>
              <td>
                {editingId === sprint.id ? (
                  <input
                    name="project"
                    value={editData.project || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  sprint.project
                )}
              </td>
              <td>
                {editingId === sprint.id ? (
                  <input
                    type="date"
                    name="startdate"
                    value={editData.startdate || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  sprint.startdate
                )}
              </td>
              <td>
                {editingId === sprint.id ? (
                  <input
                    type="date"
                    name="enddate"
                    value={editData.enddate || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  sprint.enddate
                )}
              </td>
              <td>
                {editingId === sprint.id ? (
                  <input
                    name="team"
                    value={editData.team || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  sprint.team
                )}
              </td>
              <td>
                {editingId === sprint.id ? (
                  <select
                    name="status"
                    value={editData.status || "Planned"}
                    onChange={handleEditChange}
                  >
                    <option value="Planned">Planned</option>
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                  </select>
                ) : (
                  sprint.status
                )}
              </td>
              <td>
                {editingId === sprint.id ? (
                  <input
                    name="goal"
                    value={editData.goal || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  sprint.goal
                )}
              </td>
              <td className="action-buttons">
                {editingId === sprint.id ? (
                  <>
                    <button
                      className="btn-icon save-btn"
                      onClick={() => handleSave(sprint.id!)}
                    >
                      <FaCheck />
                    </button>
                    <button
                      className="btn-icon cancel-btn"
                      onClick={handleCancel}
                    >
                      <FaTimes />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="btn-icon icon-edit"
                      onClick={() => handleEditClick(sprint)}
                    >
                      <FaPen />
                    </button>
                    <button
                      className="btn-icon icon-delete"
                      onClick={() => handleDelete(sprint.id!)}
                    >
                      <FaTrash />
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SprintManagement;
