export type SprintStatus = "Planned" | "Active" | "Completed";

export interface SprintFormData {
  id?: number|string;
  sprintname: string;
 project: number | string;
  startdate: string;
  enddate: string;
  team: string;
  status: SprintStatus;
  goal: string;
}
 