
import axios from "axios";
import type { CreateTeamResponse, TeamFormInputs } from "../../Model/team.model";


const API_URL = "http://localhost:5000/api/teams";


export interface CreateTeamWithUsersPayload {
  teamName: string;
  projectId: number;
  userIds: number[];
}

export const teamService = {

  // createTeamWithUsers: async (data: CreateTeamWithUsersPayload) => {
  //   const response = await axios.post(`${API_URL}/teams/create-with-users`, data);
  //   console.log("createTeamWithUsersapi---->",response)
  //   return response.data;
  // },

 createTeamWithUsers: async (data: CreateTeamWithUsersPayload): Promise<CreateTeamResponse> => {
  const response = await axios.post<CreateTeamResponse>(`${API_URL}/teams/create-with-users`, data);
  return response.data;
},

getAllTeams: async (): Promise<TeamFormInputs[]> => {
  const response = await axios.get<TeamFormInputs[]>(API_URL);
  return response.data;
},

updateTeam: async (id: number, team: Partial<TeamFormInputs>): Promise<TeamFormInputs> => {
  const response = await axios.put<TeamFormInputs>(`${API_URL}/${id}`, team);
  return response.data;
},



  deleteTeam: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  },
};
