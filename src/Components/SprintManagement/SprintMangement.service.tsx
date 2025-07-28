import axios from "axios";
import type { SprintFormData } from "../../Model/sprint.model";

const API_URL = "http://localhost:5000/api/sprints";

// Fix: Provide SprintFormData as a generic to axios.post
export const createSprint = async (sprintData: SprintFormData): Promise<SprintFormData> => {
  const response = await axios.post<SprintFormData>(API_URL, sprintData);
  return response.data;
};

// Fix: Provide SprintFormData[] as a generic to axios.get
export const getAllSprints = async (): Promise<SprintFormData[]> => {
  const response = await axios.get<SprintFormData[]>(API_URL);
  return response.data;
};
