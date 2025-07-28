import type { TeamFormInputs } from "./team.model";


export interface Project {
  projectId: number;
  projectName: string;
  description: string;
  teams: TeamFormInputs[];
}
