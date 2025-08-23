import axios from "axios";
import type { Ticket } from "../../Model/ticket.model";

const API_URL = "http://localhost:5000/api/tickets";
const CHILD_API_URL = "http://localhost:5000/api/childticket";

export const ticketService = {
  createTicket: async (ticketData: FormData): Promise<Ticket> => {
    const response = await axios.post<Ticket>(API_URL, ticketData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // createChildTicket: async (parentId: number, data: FormData): Promise<Ticket> => {
  //   const response = await axios.post<Ticket>(
  //     `${CHILD_API_URL}/childtickets/${parentId}`,
  //     data,
  //     {
  //       headers: { "Content-Type": "multipart/form-data" }, // added header for consistency
  //     }
  //   );
  //   return response.data;
  // },

  getAllTickets: async (): Promise<Ticket[]> => {
    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const response = await axios.get<Ticket[]>(API_URL);
      const allTickets = response.data;

      if (!userData.role) return [];

      const role = userData.role;
      if (role === "Admin" || role === "Reporting Manager") {
        return allTickets;
      } else if (role === "User") {
        return allTickets.filter((t) => t.ownedby === userData.username);
      }
      return [];
    } catch (error) {
      console.error("❌ Error in getAllTickets:", error);
      return [];
    }
  },

  getTicketById: async (id: number): Promise<Ticket> => {
    const response = await axios.get<Ticket>(`${API_URL}/${id}`);
    return response.data;
  },
  getParentwithchildTicket: async (id: number): Promise<Ticket> => {
    const response = await axios.get<Ticket>(`${API_URL}/parentwithchild/${id}`);
    return response.data;
  },
  updateParentwithchildTicket: async (id: number, formData: FormData) => {
    const response = await fetch(`${API_URL}/updateparentwithchild/${id}`, {
      method: "PUT",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to update ticket");
    }

    return response.json();
  },




  updateTicket: async (
    id: number,
    ticketData: FormData | Partial<Ticket>
  ): Promise<Ticket> => {
    const headers =
      ticketData instanceof FormData
        ? { "Content-Type": "multipart/form-data" }
        : { "Content-Type": "application/json" };

    const response = await axios.put<Ticket>(`${API_URL}/${id}`, ticketData, {
      headers,
    });
    return response.data;
  },

  deleteTicket: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  },
  getChildTickets: async (parentId: number): Promise<Ticket[]> => {
    const response = await axios.get<Ticket[]>(
      `${API_URL}/tickets/${parentId}/children`
    );
    return response.data;
  },

  getAllChildTickets: async (): Promise<Ticket[]> => {
    const response = await axios.get<Ticket[]>(`${CHILD_API_URL}/childtickets`);
    return response.data;
  },

  getChildTicketById: async (id: number): Promise<Ticket> => {
    const response = await axios.get<Ticket>(
      `${CHILD_API_URL}/childtickets/${id}`
    );
    return response.data;
  },

  createChildTicket: async (parentId: number, data: FormData): Promise<Ticket> => {
    const response = await axios.post<Ticket>(
      `${CHILD_API_URL}/childtickets/${parentId}`,
      data,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    return response.data;
  },

  updateChildTicket: async (
    id: number,
    data: FormData | Partial<Ticket>
  ): Promise<Ticket> => {
    let config = {};
    // If updating with files, must send multipart/form-data
    if (data instanceof FormData) {
      config = { headers: { "Content-Type": "multipart/form-data" } };
    }

    const response = await axios.put<Ticket>(
      `${CHILD_API_URL}/childtickets/${id}`,
      data,
      config
    );
    return response.data;
  },

  deleteChildTicket: async (id: number): Promise<void> => {
    await axios.delete(`${CHILD_API_URL}/childtickets/${id}`);
  },




deleteAttachment: async (ticketId: number, fileName: string): Promise<void> => {
  await axios.delete(`${API_URL}/${ticketId}/attachments/${encodeURIComponent(fileName)}`);
},

deleteAttachmentChilfile: async (ticketId: number, fileName: string): Promise<void> => {
  await axios.delete(`${CHILD_API_URL}/childtickets/${ticketId}/attachments/${encodeURIComponent(fileName)}`);
},


};

export default ticketService;
