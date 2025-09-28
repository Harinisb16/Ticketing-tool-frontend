import type { User } from "../Components/UserManagement/UserMangement.service";
import type { Project } from "./project.model";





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




export interface TeamUser {
  id: number;
  username: string;
}

export interface CreatedTeam {
  id: number;
  teamName: string;
  users: TeamUser[];
}

export interface CreateTeamWithUsersPayload {
  teamName: string;
  userIds: number[];
}

export interface CreateTeamResponse {
  team: CreatedTeam;
}
