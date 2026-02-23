import React, { useEffect, useState } from "react";
import "./SprintManagement.scss";
import {
  FaPen,
  FaTrash,
  FaPlus,
  FaCheck,
  FaTimes,
  FaSearch,
  FaChevronRight,
  FaChevronLeft,
} from "react-icons/fa";
import { getAllSprints } from "./SprintMangement.service";
import type { SprintFormData } from "../../Model/sprint.model";
import { useNavigate } from "react-router-dom";
import { projectService } from "../ProjectManagement/ProjectMangement.service";
import type { Project } from "../../Model/project.model";
import type { TeamFormInputs } from "../../Model/team.model";
import { teamService } from "../TeamManagement/TeamManagement.service";


const SprintManagement = () => {
  const [sprints, setSprints] = useState<SprintFormData[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<SprintFormData>>({});
  const [searchTerm, setSearchTerm] = useState("");
   const[teams,setTeam]=useState<TeamFormInputs[]>([]);
    const [project,setProjects]=useState<Project[]>([]);
const [currentPage,setCurrentPage]=useState(1);
const itemPerPage = 10;
const filteredSprints = sprints.filter((s) =>
  s.sprintname.toLowerCase().includes(searchTerm.toLowerCase())
);

const indexOfLastItem = currentPage * itemPerPage;
const indexOfFirstItem = indexOfLastItem - itemPerPage;
const currentSprints = filteredSprints.slice(indexOfFirstItem, indexOfLastItem);
const totalPages = Math.ceil(filteredSprints.length / itemPerPage);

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
    setEditingId(Number(sprint.id!));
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

  // const filteredSprints = sprints.filter((s) =>
  //   s.sprintname.toLowerCase().includes(searchTerm.toLowerCase())
  // );

 const handlesprintform = ()=>{
     navigate('/sprint/add');
  }

  useEffect(() => {
    const getProjects = async () => {
      try {
        const res = await projectService.fetchProject();
        setProjects(res);
      } catch (error) {
        console.error("Failed to fetch Projects", error);
      }
    };
  
    getProjects();
  }, []);

  useEffect(()=>{
    const getAllTeams = async () =>{
      try {
        const team= await teamService.getAllTeams();
        setTeam(team)
      }
      catch(error) {
        console.error("Failed to fetch team", error)
  
      }
    };
    getAllTeams();
  },[])
    
const formatDate = (dateString: string | number | Date) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

useEffect(() => {
  setCurrentPage(1); // Reset to first page on new search
}, [searchTerm]);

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

      <div className="section-title"></div>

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
          {currentSprints.map((sprint) => (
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
    <select
      name="project"
      value={editData.project || ""}
      onChange={handleEditChange}
    >
      <option value="">Select a project</option>
      {project.map((p) => (
        <option key={p.projectId} value={p.projectId}>
          {p.projectName}
        </option>
      ))}
    </select>
  ) : (
    (() => {
      const selectedProject = project.find(
        (p) => p.projectId === Number(sprint.project)
      );
      return <span>{selectedProject?.projectName || "N/A"}</span>;
    })()
  )}
</td>


              <td>
                {editingId === sprint.id ? (
                  <input
                    type="date"
                    name="startdate"
                    value={editData.startdate?.split('T')[0] || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  formatDate(sprint.startdate)
                )}
              </td>
              <td>
                {editingId === sprint.id ? (
                  <input
                    type="date"
                    name="enddate"
                    value={editData.enddate?.split('T')[0] || ""}
                    onChange={handleEditChange}
                  />
                ) : (
                  formatDate(sprint.enddate)
                )}
              </td>
        <td>
  {editingId === sprint.id ? (
    <select
      name="team"
      value={editData.team || ""}
      onChange={handleEditChange}
    >
      <option value="">Select Team</option>
      {teams.map((team) => (
        <option key={team.id} value={team.id}>
          {team.teamName}
        </option>
      ))}
    </select>
  ) : (
    (() => {
      const selectedTeam = teams.find(
        (t) => t.id === Number(sprint.team)
      );
      return <span>{selectedTeam?.teamName|| "N/A"}</span>;
    })()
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
                      onClick={() => handleSave(Number(sprint.id!))}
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
                      onClick={() => handleDelete(Number(sprint.id!))}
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


<div className="pagination">
  <button
    disabled={currentPage === 1}
    onClick={() => setCurrentPage((prev) => prev - 1)}
  >
    <FaChevronLeft />
  </button>

  {[...Array(totalPages)].map((_, index) => (
    <button
      key={index + 1}
      onClick={() => setCurrentPage(index + 1)}
      
      className={currentPage === index + 1 ? "active" : ""}
    >
      {index + 1}
    </button>
  ))}

  <button
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage((prev) => prev + 1)}
  >
    <FaChevronRight />
  </button>
</div>


    </div>
  );
};

export default SprintManagement;
