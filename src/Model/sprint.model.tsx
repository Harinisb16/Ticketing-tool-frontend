export type SprintStatus = "Planned" | "Active" | "Completed";

export interface SprintFormData {
  id?: number;
  sprintname: string;
  project: string;
  startdate: string;
  enddate: string;
  team: string;
  status: SprintStatus;
  goal: string;
}
