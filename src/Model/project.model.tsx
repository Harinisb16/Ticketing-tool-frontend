import type { TeamFormInputs } from "./team.model";


export interface Project {
  projectId: number;
  projectName: string;
  description: string;
  teams: TeamFormInputs[];
}


export type CreateProjectDto = {
  projectName: string;
  description: string;
};


// Project is for backend response
export type ProjectResponse = {
  projectId: number;
  projectName: string;
  description: string;
};
