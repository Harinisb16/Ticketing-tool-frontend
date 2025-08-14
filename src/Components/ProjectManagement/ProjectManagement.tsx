// ProjectManagement.tsx
import React, { useEffect, useState } from "react";
import "./ProjectManagement.scss";
import { projectService } from "./ProjectMangement.service";
import type { Project } from "../../Model/project.model";

const projects = [
  { name: "Project1", code: "AOP", type: "Project", status: "Created" },
  { name: "Task3", code: "AOP-2", type: "Task", status: "Updated" },
  { name: "ewrerwe", code: "AOP-4", type: "Project", status: "Created" },
  { name: "Task 2", code: "AOP-1", type: "Task", status: "Updated" },
  { name: "Subtask 2.1", code: "AOP-3", type: "Subtask", status: "Created" },
];



export const ProjectManagement = () => {

 const[project,setProject]=useState<Project[]>([]);

useEffect(()=>{


  const fetchProject = async () =>{
    try {
      const project=await projectService.fetchProject();
      setProject(project)
    }
    catch(error ) {
      console.error("Failed to fetch team", error)
    }
  };
  fetchProject();
  

},[])

  return (
    <div className="project-management">
      <div className="project-header">
        <h6>Project Management</h6>
        <button className="create-btn">Create Project</button>
      </div>

      <div className="project-list">
        {projects.map((item, index) => (
          <div className="project-item" key={index}>
            <div className="project-type">
              {item.type === "Subtask" ? "🗂" : "📌"}
            </div>
            <div className="project-info">
<span className="project-name">
  {project.map((p) => (
    <span key={p.projectId}>{p.projectName}</span>
  ))}
</span>

              <span className="project-code">{item.code} </span>
            </div>
            <div className="project-status">{item.status}</div>
            <div className="project-user">MR</div>
          </div>
        ))}
      </div>
    </div>
  );
};
