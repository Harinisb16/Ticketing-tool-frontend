// src/services/projectService.ts
import axios from "axios";
import type { CreateProjectDto, Project, ProjectResponse } from "../../Model/project.model";

const API_BASE = "http://localhost:5000/api/project";

export const fetchProject = async (): Promise<Project[]> => {
  const res = await axios.get<Project[]>(API_BASE);
  return res.data;
};
const fetchbyProjectId = async (id: number): Promise<Project> => {
  const res = await axios.get<Project>(`http://localhost:5173/api/project/${id}`);
  return res.data;
};


const createProject = async (project: CreateProjectDto): Promise<ProjectResponse> => {
  const res = await axios.post<ProjectResponse>(API_BASE, project);
  return res.data;
};


const updateProject = async (id: number, project: Project): Promise<Project> => {
  const res = await axios.put<Project>(`${API_BASE}/${id}`, project);
  return res.data;
};

const deleteProject = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE}/${id}`);
};

export const projectService = {
  fetchProject,
  createProject,
  updateProject,
  deleteProject,
  fetchbyProjectId,
};
