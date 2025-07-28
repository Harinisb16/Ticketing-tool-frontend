import axios from 'axios';
import type { Ticket } from '../../Model/ticket.model';

const API_URL = 'http://localhost:5000/api/tickets';

export const ticketService = {
  createTicket: async (ticketData: FormData): Promise<Ticket> => {
    const response = await axios.post<Ticket>(API_URL, ticketData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

createChildTicket: async (parentId: number, data: Partial<Ticket>): Promise<Ticket> => {
  const response = await axios.post<Ticket>(
    `http://localhost:5000/api/childticket/childtickets/${parentId}`,
    data
  );
  return response.data;
},

  getAllTickets: async (): Promise<Ticket[]> => {
    const response = await axios.get<Ticket[]>(API_URL);
    return response.data;
  },

  getTicketById: async (id: number): Promise<Ticket> => {
    const response = await axios.get<Ticket>(`${API_URL}/${id}`);
    return response.data;
  },

  updateTicket: async (id: number, ticketData: Partial<Ticket>): Promise<Ticket> => {
    const response = await axios.put<Ticket>(`${API_URL}/${id}`, ticketData);
    return response.data;
  },

  deleteTicket: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  },

  getChildTickets: async (parentId: number): Promise<Ticket[]> => {
  const response = await axios.get<Ticket[]>(`${API_URL}/tickets/${parentId}/children`);
  return response.data;
},

};
export default ticketService;