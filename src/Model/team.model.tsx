import type { Project } from "./project.model";
import type { User } from "./user.model";




export interface TeamFormInputs {
  id: number;
  teamName: string;
  projectId: number;
  description: string;
  users: {
    userId: number;
    username: string;
    roleId: number;
    reportingManager: string;
    project: string;
    TeamUser: {
      teamId: number;
      userId: number;
    };
  }[];
  project: {
    projectId: number;
    projectName: string;
    description: string;
  };



}

export interface TeamForm {
  id: number;
  teamName: string;
  description: string;
  project: Project; 
  users: User[];
}
