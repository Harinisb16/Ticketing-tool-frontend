import type { TeamFormInputs } from "./team.model";

export interface Ticket {
  id?: number | string;
  title: string;
  description: string;
  type: 'Bug' | 'Task' | 'Story' | 'Feature' | 'Epic';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Closed';
  sprint: string;
  startdate: string;
  teamname:string;
  enddate: string;
  comments: string;
  ownedby: string;
  reportingmanager: string;
  attachments?: (File | string)[];

   linkAttachmentUrl?: string;
  childTickets?: Ticket[];
  

  //  teams: TeamFormInputs[];
}
export interface Ticketdrag {
  id: number;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Closed';
}





export interface Tickets {
  id?: number;
  title: string;
  description: string;
  type: string;
  priority: string;
  status: string;
  sprint: string;
  startdate: string;
  enddate: string;
  comments: string;
  ownedby: string;
  attachment?: File | null;
}
