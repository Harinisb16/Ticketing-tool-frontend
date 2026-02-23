import React, { useEffect, useState } from "react";
import "./Teamdashboard.scss";
import { projectService } from "../../ProjectManagement/ProjectMangement.service";
import { fetchUsers } from "../../UserManagement/UserMangement.service";
import { useNotification } from "../../../Context/NotificationContext";
import { teamService } from "../TeamManagement.service";
import { useNavigate } from "react-router-dom";
import type { TeamFormInputs } from "../../../Model/team.model";
import { MdGroups } from "react-icons/md";

interface TeamFormData {
  teamName: string;
  projectId: number;
  userIds: number[];
}

interface UserOption {
  id: number;
  name: string;
}

interface ProjectOption {
  id: number;
  projectName: string;
}

const TeamDashboard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState<TeamFormData>({
      teamName: "",
      projectId: 0,
      userIds: [0],
    });

const[searchTerm,setSearchTerm]=useState("")
const navigate =useNavigate();
  const [projects, setProjects] = useState<ProjectOption[]>([]);
const [visibleCount, setVisibleCount] = useState(5);

  const [users, setUsers] = useState<UserOption[]>([]);
    const handleUserChange = (index: number, userId: number) => {
    const updated = [...formData.userIds];
    updated[index] = userId;
    setFormData((prev) => ({
      ...prev,
      userIds: updated,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "projectId" ? Number(value) : value,
    }));
  };
  const addUserField = () => {
    setFormData((prev) => ({
      ...prev,
      userIds: [...prev.userIds, 0],
    }));
  };
const [teams, setTeams] = useState<TeamFormInputs[]>([]);

  const removeUserField = (index: number) => {
    setFormData((prev) => {
      const updated = [...prev.userIds];
      updated.splice(index, 1);
      return { ...prev, userIds: updated };
    });
  };
  useEffect(() => {
    const loadData = async () => {
      try {
        const projectData = await projectService.fetchProject();
        const userData = await fetchUsers();

        const mappedUsers: UserOption[] = userData.map((user: any) => ({
          id: user.userId,
          name: user.username,
        }));

        const mappedProjects: ProjectOption[] = projectData.map((proj: any) => ({
          id: proj.projectId,
          projectName: proj.projectName,
        }));

        setUsers(mappedUsers);
        setProjects(mappedProjects);
      } catch (error) {
        console.error("Failed to load users or projects", error);
      }
    };
    loadData();
  }, []);
const { addNotification } = useNotification();
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const cleanUserIds = formData.userIds.filter((id) => id !== 0);
    await teamService.createTeamWithUsers({
      ...formData,
      userIds: cleanUserIds,
    });


    addNotification({
      id: Date.now(),
      name: "team",
      message: `Team "${formData.teamName}" created and ${cleanUserIds.length} user(s) assigned.`,
      time: new Date().toLocaleTimeString(),
      avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png", // or any system/avatar icon
    });

    alert("Team created successfully!");
    navigate("/team/list");
  } catch (error) {
    console.error("Error creating team:", error);
    alert("Failed to create team");
  }
};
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

      
  return (
    <div className="team-dashboard">
      {/* Header */}
      <div className="team-header">
        <h1 className="heading">Teams</h1>
        <div className="actions-btn">
     {/* <button className="btn" onClick={() => navigate("/Project")}>
  Manage users
</button> */}

          <button className="btn" onClick={() => setIsModalOpen(true)}>
            Create team
          </button>
          <button className="btn primary"  onClick={() => navigate("/profile")}> Manage users</button>
        </div>
      </div>

      {/* Search */}
      <input type="text" placeholder="Search teams" className="search" value={searchTerm} 
      onChange={(e)=>setSearchTerm(e.target.value)}/>


<h2 className="section-title">People you work with</h2>


<div className="people-list">
  {teams
    .filter(team =>
      team.teamName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice(0, visibleCount)
    .map((team, index) => (
      <div className="person-card" key={index}>
        <div className="avatar">
          {team.teamName.substring(0, 2).toUpperCase()}
        </div>
        <p className="name">{team.teamName}</p>
      </div>
    ))}
</div>

{visibleCount < teams.length && (
  <button
    className="show-more-btn"
    onClick={() => setVisibleCount(prev => prev + 10)} // show 2 rows (5 + 5)
  >
    Show more
  </button>
)}

  


      {/* Teams */}
      <h2 className="section-title">Teams</h2>
      <div className="team-header">
        <span></span>
        {/* <button className="browse-link">Browse all teams →</button> */}
      </div>
   <div className="team-list">
  {teams.map((team, index) => (
    <div className="team-card" key={index}  onClick={() => navigate(`/teamdetail/${team.id}`)}>
      <div className="team-icon">
         <MdGroups size={24} color="#555" />
      </div>
      <div className="team-info">
        <span className="team-name">{team.teamName}</span>
        <span className="team-members">
          {team.users.length} member{team.users.length !== 1 ? "s" : ""}
        </span>
      </div>
      <div className="team-badge">
        {team.teamName.substring(0, 2).toUpperCase()}
      </div>
    </div>
  ))}
</div>


      {/* <div className="show-all">
        <button>Show all your teams</button>
      </div> */}

      {/* Modal */}
    {isModalOpen && (
  <div className="modal-overlays">
    <div className="modals">
      <h2>Create team</h2>

      {/* Form starts here */}
      <form onSubmit={handleSubmit}>
        <label>Team Name:</label>
        <input
          type="text"
          name="teamName"
          value={formData.teamName}
          onChange={handleChange}
          required
        />

        <div className="form-group">
          <label>Select Project:</label>
          <select
            name="projectId"
            value={formData.projectId}
            onChange={handleChange}
            required
          >
            <option value={0}>-- Select Project --</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.projectName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Team Members:</label>
          {formData.userIds.map((userId, index) => (
            <div className="user-select-wrapper" key={index}>
              <select
                value={userId}
                onChange={(e) =>
                  handleUserChange(index, Number(e.target.value))
                }
                required
              >
                <option value={0}>-- Select User --</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
              {formData.userIds.length > 1 && (
                <button
                  type="button"
                  className="rem-btn"
                  onClick={() => removeUserField(index)}
                >
                  ❌
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-member" onClick={addUserField}>
            ➕ Add Member
          </button>
        </div>

        <div className="membership-controls">
          <label>
            <input type="checkbox" /> Anyone can join without approval
          </label>
        </div>

        <div className="modal-actionss">
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
          >
            Cancel
          </button>
          <button type="submit" className="primary">
            Create
          </button>
        </div>
      </form>
    </div>
  </div>
)}

    </div>
  );
};

export default TeamDashboard;
