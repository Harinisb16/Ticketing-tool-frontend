import React, { useEffect, useState } from "react";
import axios from "axios";
import type { Ticket } from "../../Model/ticket.model";

const UserTickets: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMyTickets = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("User token not found. Please login.");
          setLoading(false);
          return;
        }

        // Type the Axios response as Ticket[]
        const response = await axios.get<Ticket[]>(
          "http://localhost:5000/api/tickets/my-tickets",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // Extra safety check in case backend returns unexpected data
        if (Array.isArray(response.data)) {
          setTickets(response.data);
        } else {
          setError("Invalid response from server.");
        }
      } catch (err: any) {
        console.error("Failed to fetch tickets", err);
        setError(err.message || "Failed to fetch tickets");
      } finally {
        setLoading(false);
      }
    };

    fetchMyTickets();
  }, []);

  if (loading) return <p>Loading tickets...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!tickets.length) return <p>No tickets found for you.</p>;

  return (
    <div>
      <h2>My Tickets</h2>
      <table border={1} cellPadding={5}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Type</th>
            <th>Sprint</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td>{ticket.title}</td>
              <td>{ticket.status}</td>
              <td>{ticket.priority}</td>
              <td>{ticket.type}</td>
              <td>{ticket.sprint}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTickets;
