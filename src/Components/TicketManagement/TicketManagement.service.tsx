import axios from 'axios';
import type { Ticket } from '../../Model/ticket.model';

const API_URL = 'http://localhost:5000/api/tickets';
const CHILD_API_URL = 'http://localhost:5000/api/childticket';
export const ticketService = {
  createTicket: async (ticketData: FormData): Promise<Ticket> => {
    const response = await axios.post<Ticket>(API_URL, ticketData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

// TicketManagement.service.ts
createChildTicket: async (parentId: number, data: FormData): Promise<Ticket> => {
  const response = await axios.post<Ticket>(
    `http://localhost:5000/api/childticket/childtickets/${parentId}`,
    data,
    {
      headers: {
        // ✅ Let Axios set the correct Content-Type (multipart/form-data)
        // 'Content-Type': 'application/json', ❌ remove this
      },
    }
  );
  return response.data;
},

getAllTickets: async (): Promise<Ticket[]> => {
  try {
    // Read the user info from localStorage key 'user'
    const userData = JSON.parse(localStorage.getItem("user") || "{}");

    const response = await axios.get<Ticket[]>(API_URL);
    const allTickets = response.data;

    if (!userData.role) {
      // No role found, return empty list
      return [];
    }

    // Normalize role to avoid case mismatch
    const role = userData.role;

    if (role === "Admin" || role === "Reporting Manager") {
      return allTickets;
    } else if (role === "User") {
      return allTickets.filter(ticket => ticket.ownedby === userData.username);
    } else {
      console.warn("⚠️ No matching role found → returning empty list");
      return [];
    }
  } catch (error) {
    console.error("❌ Error in getAllTickets:", error);
    return [];
  }
},







  // getAllTickets: async (): Promise<Ticket[]> => {
  //   const response = await axios.get<Ticket[]>(API_URL);
  //   return response.data;
  // },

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


getAllChildTickets: async (): Promise<Ticket[]> => {
  const response = await axios.get<Ticket[]>(`${CHILD_API_URL}/childtickets`);
  return response.data;
},


  getChildTicketById: async (id: number): Promise<Ticket> => {
    const res = await axios.get<Ticket>(`${CHILD_API_URL}/childtickets/${id}`);
    return res.data;
  },

  updateChildTicket: async (id: number, updatedData: Partial<Ticket>): Promise<Ticket> => {
    const response = await axios.put<Ticket>(`${CHILD_API_URL}/childtickets/${id}`, updatedData);
    console.log("update api call--->",response)
    return response.data;
  },



deleteChildTicket: async (id: number): Promise<void> => {
  await axios.delete(`${CHILD_API_URL}/childtickets/${id}`);
}

};
export default ticketService;



