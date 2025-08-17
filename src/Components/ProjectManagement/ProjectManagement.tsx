// ProjectManagement.tsx
import React, { useEffect, useState } from "react";
import "./ProjectManagement.scss";
import { projectService } from "./ProjectMangement.service";
import type { CreateProjectDto, Project, ProjectResponse } from "../../Model/project.model";
import type { TeamFormInputs,  } from "../../Model/team.model";
import { teamService } from "../TeamManagement/TeamManagement.service";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import type { User } from "../../Model/user.model";

export const ProjectManagement = () => {
  const [project, setProject] = useState<Project[]>([]);
  const [showModel, setShowModel] = useState(false);
  const [showProjectModel, setShowProjectModel] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [teams, setTeams] = useState<TeamFormInputs[]>([]);
  const [newProject, setNewProject] = useState<CreateProjectDto>({
    projectName: "",
    description: ""
  });
const navigate = useNavigate();
  useEffect(() => {
    const loadTeams = async () => {
      try {
        const data = await teamService.getAllTeams();
        setTeams(data);
      } catch (error) {
        console.error("Failed to load teams:", error);
      }
    };
    loadTeams();
  }, []);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const project = await projectService.fetchProject();
        setProject(project);
      } catch (error) {
        console.error("Failed to fetch project", error);
      }
    };
    fetchProject();
  }, []);

  const handleCreate = async () => {
    try {
      const createdResponse: ProjectResponse = await projectService.createProject(newProject);

      // Convert response -> Project by adding `teams`
      const created: Project = {
        ...createdResponse,
        teams: [] // default empty
      };

      setProject([...project, created]);
      setNewProject({ projectName: "", description: "" });
      setShowModel(false);
    } catch (error) {
      console.error("Failed to create project", error);
    }
  };

  // Filter teams that belong to the selected project
  const getProjectTeams = (projectId: number): TeamFormInputs[] => {
    return teams.filter((team) => team.projectId === projectId);
  };

  return (
    <div className="project-management">
      {/* Header */}
      <div className="project-header">
        <h6>Project Management</h6>
        <button
          className="create-btn"
          onClick={() => {
            setShowModel(true);
            setSelectedProject(null);
          }}
        >
          Create Project
        </button>
      </div>

      {/* Project List */}
      <div className="project-list">
        {project.map((p) => (
          <div
            className="project-item"
            key={p.projectId}
        

            onClick={() => navigate(`/projectdetail/${p.projectId}`)}

          >
            <div className="project-type">{/* icon if needed */}</div>
            <div className="project-info">
              <span className="project-name">{p.projectName}</span>
            </div>
            <div className="project-user">
              {p.projectName?.trim().substring(0, 2).toUpperCase()}
            </div>
          </div>
        ))}
      </div>

      {/* Create Project Modal */}
      {showModel && (
        <div className="modal-overlay">
          <div className="modal">
            <span className="project-heading">Create Project</span>
            <input
              type="text"
              placeholder="Project Name"
              value={newProject.projectName}
              onChange={(e) =>
                setNewProject({ ...newProject, projectName: e.target.value })
              }
            />
            <textarea
              placeholder="Description"
              value={newProject.description}
              onChange={(e) =>
                setNewProject({ ...newProject, description: e.target.value })
              }
            />
            <div className="modal-actions">
              <button className="btn cancel" onClick={() => setShowModel(false)}>
                Cancel
              </button>
              <button className="btn save" onClick={handleCreate}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};
