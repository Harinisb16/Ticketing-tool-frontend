// src/features/team/TeamCreationForm.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./AddTeamForm.scss";
import { teamService } from "./TeamManagement.service";
// import { userService } from "../UserManagement/UserMangement.service";

import { projectService } from "../ProjectManagement/ProjectMangement.service";
import { fetchUsers } from "../UserManagement/UserMangement.service";
import { useNotification } from "../../Context/NotificationContext";
import { socket } from "../../socket";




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



const TeamCreationForm: React.FC = () => {
  const [formData, setFormData] = useState<TeamFormData>({
    teamName: "",
    projectId: 0,
    userIds: [0],
  });

  const [users, setUsers] = useState<UserOption[]>([]);
  const [projects, setProjects] = useState<ProjectOption[]>([]);
  const navigate = useNavigate();
// const { addTeamNotification } = useNotification();


  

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "projectId" ? Number(value) : value,
    }));
  };

  const handleUserChange = (index: number, userId: number) => {
    const updated = [...formData.userIds];
    updated[index] = userId;
    setFormData((prev) => ({
      ...prev,
      userIds: updated,
    }));
  };

  const addUserField = () => {
    setFormData((prev) => ({
      ...prev,
      userIds: [...prev.userIds, 0],
    }));
  };

  const removeUserField = (index: number) => {
    setFormData((prev) => {
      const updated = [...prev.userIds];
      updated.splice(index, 1);
      return { ...prev, userIds: updated };
    });
  };


// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   try {
//     const cleanUserIds = formData.userIds.filter((id) => id !== 0);
 

//   const response = await teamService.createTeamWithUsers({
//   ...formData,
//   userIds: cleanUserIds,
// });

// const team = response.data.team;
// const teamName = team.teamName;
// const assignedUsers = team.users.map((user) => user.username);

// const newNotification = {
//   teamName,
//   assignedUsers,
//   time: new Date().toLocaleTimeString(),
// };

// addTeamNotification(newNotification);


//     alert('Team created successfully!');
//     navigate("/team/list");
//   } catch (error) {
//     console.error("Error creating team:", error);
//     alert("Failed to create team");
//   }
// };
const { addNotification } = useNotification();
 useEffect(() => {
    socket.on("team:created", (team) => {
      console.log("WebSocket received:", team);

      addNotification({
        id: Date.now(),
        name: "team",
        message: `Team "${team.teamName}" created and ${team.Users.length} user(s) assigned.`,
        time: new Date().toLocaleTimeString(),
        avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png",
      });
    });

    return () => {
      socket.off("team:created"); // cleanup listener
    };
  }, [addNotification]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const cleanUserIds = formData.userIds.filter((id) => id !== 0);
      // const createdTeam = await teamService.createTeamWithUsers({
      //   ...formData,
      //   userIds: cleanUserIds,
      // });

      // Optional: immediate feedback via API response
      addNotification({
        id: Date.now(),
        name: "team",
        message: `Team "${formData.teamName}" created and ${cleanUserIds.length} user(s) assigned.`,
        time: new Date().toLocaleTimeString(),
        avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png",
      });

      navigate("/team/list");
    } catch (error) {
      console.error("Error creating team:", error);
      alert("Failed to create team");
    }
  };


  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   try {
  //     const cleanUserIds = formData.userIds.filter((id) => id !== 0);
  //     await teamService.createTeamWithUsers({
  //       ...formData,
  //       userIds: cleanUserIds,
  //     });
  //     alert("Team created successfully!");
  //     navigate("/team/list");
  //   } catch (error) {
  //     console.error("Error creating team:", error);
  //     alert("Failed to create team");
  //   }
  // };

  return (
    <div className="team-creation-form">
      <h3>Create Team</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Team Name:</label>
          <input
            type="text"
            name="teamName"
            value={formData.teamName}
            onChange={handleChange}
            required
          />
        </div>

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
                onChange={(e) => handleUserChange(index, Number(e.target.value))}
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
                <button type="button" onClick={() => removeUserField(index)}>
                  ❌
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-member" onClick={addUserField}>
            ➕ Add Member
          </button>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit">Add Team</button>
          <button type="button" className="cancel" onClick={() => navigate("/team/list")}>
            Cancels
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeamCreationForm;
