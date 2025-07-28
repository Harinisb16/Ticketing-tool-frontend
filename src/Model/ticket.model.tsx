export interface Ticket {
  id?: number;
  title: string;
  description: string;
  type: 'Bug' | 'Task' | 'Story' | 'Feature' | 'Epic';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Closed';
  sprint: string;
  startdate: string;
  enddate: string;
  comments: string;
  ownedby: string;
  attachment?: string;

}
