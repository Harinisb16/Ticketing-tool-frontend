// TicketDashboard.tsx
import React, { useEffect, useState } from 'react';
import './TicketManagement.scss';
import {
  FaChevronDown, FaChevronRight, FaPlay, FaPlus,
  FaSearch, FaEdit, FaTrash, FaCheck, FaTimes,
  FaChild,
  FaProjectDiagram,
  FaRunning,
  FaEye
} from 'react-icons/fa';
import type { Ticket } from '../../Model/ticket.model';
import { ticketService } from './TicketManagement.service';
import { Link, useNavigate } from 'react-router-dom';
import { MdGroups } from 'react-icons/md';

interface GroupedTickets {
  [user: string]: Ticket[];
}

const TicketDashboard = () => {
  const navigate = useNavigate();
  const [rotatingTickets, setRotatingTickets] = useState<Record<string|number, boolean>>({});
const [isEditModalOpen, setIsEditModalOpen] = useState(false);
const [isChildEditModalOpen, setIsChildEditModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  // const [editingId, setEditingId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<string | number | null>(null);

  const [editData, setEditData] = useState<Partial<Ticket>>({});
  const [searchsprint, setSearchsprint] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  // const [expandedTickets, setExpandedTickets] = useState<Record<number, boolean>>({});
  // const [childTickets, setChildTickets] = useState<Record<number, Ticket[]>>({});

  const [expandedTickets, setExpandedTickets] = useState<Record<string | number, boolean>>({});
const [childTickets, setChildTickets] = useState<Record<string | number, Ticket[]>>({});

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
const [isEditing, setIsEditing] = useState(false);


const [editField, setEditField] = useState({
  title: false,
  type: false,
  status: false,
  priority:false,
  sprint:false,
  startdate:false,
  enddate:false
});

const resetEditFields = () => {
  setEditField({
    title: false,
    type: false,
    priority: false,
    status: false,
    sprint: false,
    startdate: false,
    enddate: false,
  });
  setIsEditing(false);
};

  useEffect(() => {
    const fetchTickets = async () => {
      console.log(" Calling ticketService.getAllTickets...");
      try {
        const data = await ticketService.getAllTickets();
        console.log("tickets received in component:", data);
        setTickets(data);
      } catch (error) {
        console.error(" Failed to fetch tickets in component:", error);
      }
    };

    fetchTickets();
  }, []);


  const groupedByUser = tickets.reduce((acc: GroupedTickets, ticket) => {
    const user = ticket.ownedby || 'Unassigned';
    if (!acc[user]) acc[user] = [];
    acc[user].push(ticket);
    return acc;
  }, {});

  const toggleGroup = (user: string) => {
    setExpandedGroups(prev => ({ ...prev, [user]: !prev[user] }));
  };


const handleChildEditClick = (ticket: Ticket) => {
  setEditingId(ticket.id ?? null);
  setEditData({ ...ticket });
  setIsChildEditModalOpen(true);
};


const handleEditClick = (ticket: Ticket) => {
  setEditingId(ticket.id ?? null);
  setEditData({ ...ticket });
  setIsEditModalOpen(true);
   setIsEditing(false);
};
//  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   const { name, value } = e.target;
//   setEditData(prev => ({ ...prev, [name]: value }));
// };

const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  setEditData(prev => ({
    ...prev,
    [name]: value,
  }));
};

const handleSave = async (ticketId: number) => {
  try {
    const updated = await ticketService.updateTicket(ticketId, editData);
    setTickets(prev =>
      prev.map(ticket => (ticket.id === ticketId ? { ...ticket, ...updated } : ticket))
    );
    setEditingId(null);
    setEditData({});
    setIsEditModalOpen(false); // Move this **after** successful update
  } catch (error) {
    console.error('Failed to update ticket', error);
    alert('Update failed');
  }
};
const handleupdatechild = async (ticketId: number) => {
  try {
    await ticketService.updateChildTicket(ticketId, editData);

    
    const updatedTickets = await ticketService.getAllTickets();

  
    setTickets(updatedTickets);

    // Reset editing state
    setEditingId(null);
    setEditData({});
    setIsChildEditModalOpen(false);
  } catch (error) {
    console.error('Failed to update ticket', error);
    alert('Update failed');
  }
};





  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      try {
        await ticketService.deleteTicket(id);
        setTickets(prev => prev.filter(t => t.id !== id));
      } catch (error) {
        console.error('Failed to delete ticket', error);
      }
    }
  };

 const handleChildticketDelete = async (id?: number) => {
  if (!id) return;
  console.log("Deleting child ticket with ID:", id); // Debug line
  if (window.confirm('Are you sure you want to delete this ticket?')) {
    try {
      await ticketService.deleteChildTicket(id);
   
      setTickets(prev => prev.filter(t => t.id !== id));
     
      setChildTickets(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(parentId => {
          updated[+parentId] = updated[+parentId].filter(c => c.id !== id);
        });
        return updated;
      });
    } catch (error) {
      console.error('Failed to delete ticket', error);
      alert("Failed to delete child ticket. Check if it exists.");
    }
  }
};


  const handleToggleChildTickets = async (parentId: number) => {
    setExpandedTickets(prev => ({ ...prev, [parentId]: !prev[parentId] }));
    if (!childTickets[parentId]) {
      try {
        const children = await ticketService.getChildTickets(parentId);
        setChildTickets(prev => ({ ...prev, [parentId]: children }));
      } catch (err) {
        console.error('Failed to fetch child tickets:', err);
      }
    }
  };

  const handleCreateChildClick = (parentId: number) => {
    navigate(`/childticket/add/${parentId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'status-open';
      case 'In Progress': return 'status-progress';
      case 'Closed': return 'status-closed';
      default: return '';
    }
  };

  const filteredTickets = (tickets: Ticket[]) => {
    if (!searchsprint.trim()) return tickets;
    return tickets.filter(ticket => ticket.sprint.toLowerCase().includes(searchsprint.toLowerCase()));
  };

  return (
    <div className="ticket-dashboard">
    <div className="projectsprint">
      <ul>
        <li className="project">
          <Link to="/project-page">
            <FaProjectDiagram style={{ marginRight: "5px" }} />
            Project
          </Link>
        </li>
        <li className="sprint">
          <Link to="/sprint-page" onClick={() => navigate("/ticket/list")}>
            <FaRunning style={{ marginRight: "5px" }} />
            Create ticket
          </Link>
        </li>
            <li className="sprint">
          <Link to="/sprin" onClick={() => navigate("/tic")}>
            <FaRunning style={{ marginRight: "5px" }} />
            Sprint
          </Link>
        </li>
      </ul>
    </div>
      <div className="topbar">
        <h2>Ticket Management</h2>
        <div className="topbar-right">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by sprint..."
              value={searchsprint}
              onChange={e => setSearchsprint(e.target.value)}
            />
          </div>
          <button className="add-user-btn" onClick={() => navigate('/ticket/add')}>
            <FaPlus /> Add Ticket
          </button>
        </div>
      </div>

      {Object.entries(groupedByUser).map(([user, userTickets]) => {
        const ticketsToDisplay = filteredTickets(userTickets);
        if (ticketsToDisplay.length === 0) return null;

        return (
          <div className="user-group" key={user}>
              
            <div className="user-header" onClick={() => toggleGroup(user)}>
              
              {expandedGroups[user] ? <FaChevronDown /> : <FaChevronRight />}
              
              <span className="user-name">{user}</span>
              <span className="item-count">
                Closed: {userTickets.filter(t => t.status === 'Closed').length} | Open: {userTickets.filter(t => t.status !== 'Closed').length}
              </span>
            </div>

            {expandedGroups[user] && (
              <table className="ticket-table">
                <thead>
                  <tr>
                    <th></th>
                    <th>ID</th>
                    <th>Title</th>
                    {/* <th>Description</th> */}
                    <th>Type</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Sprint</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    {/* <th>Comments</th> */}
                    {/* <th>Attachment</th> */}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ticketsToDisplay.map(ticket => (
                    <React.Fragment key={ticket.id}>
                      <tr>
                        <td>
<button
  className={`btn-icon icon-play ${rotatingTickets[ticket.id!] ? 'rotate' : ''}`}
  onClick={() => {
    setRotatingTickets(prev => ({
      ...prev,
      [ticket.id!]: !prev[ticket.id!],
    }));
    handleToggleChildTickets(Number(ticket.id));

  }}
>
  <FaPlay />
</button>

                        </td>
                        <td>{ticket.id}</td>
                  {/* <td onClick={() => setSelectedTicket(ticket)}>{ticket.title}</td> */}
                  <td>{ticket.title}</td>
                        {/* <td>{editingId === ticket.id
                          ? <input name="description" value={editData.description || ''} onChange={handleEditChange} />
                          : ticket.description}</td> */}
                      <td>{ticket.type}</td>
                      <td>{ticket.priority}</td>
                       <td className={`status ${getStatusColor(ticket.status)}`}>{ticket.status}</td>
                       <td>{ticket.sprint}</td>
                 <td>{new Date(ticket.startdate).toLocaleDateString()}</td>
                      <td>{new Date(ticket.enddate).toLocaleDateString()}</td>
                        {/* <td>{editingId === ticket.id
                          ? <input name="comments" value={editData.comments || ''} onChange={handleEditChange} />
                          : ticket.comments}</td> */}
                        {/* <td>
                          {ticket.attachment
                            ? <a href={`http://localhost:5000/uploads/${ticket.attachment}`} target="_blank" rel="noopener noreferrer">{ticket.attachment}</a>
                            : 'No file'}
                        </td> */}
                        <td className="action-buttons">
                         
<button
  className="btn-icon icon-view"
  onClick={() => handleEditClick(ticket)}
>
  <FaEye />
</button>
                              <button className="btn-icon icon-delete" onClick={() => handleDelete(Number(ticket.id))}><FaTrash /></button>
                            <button
  className="btn-icon icon-child"
  onClick={() => handleCreateChildClick(Number(ticket.id!))}
>
  <FaChild /> {/* 👈 Change icon here */}
</button>
                       
                        </td>
                      </tr>

                      {expandedTickets[ticket.id!] && childTickets[ticket.id!]?.map(child => (
                        <tr key={`child-${child.id}`} className="child-ticket-row">
                          <td ></td>
                          {/* <td>
  {editingId === child.id
    ? <input name="title" value={editData.title || ''} onChange={handleEditChange} />
    : `↳ ${child.title}`}
</td> */} 
<td>{child.id}</td>

                          {/* <td onClick={() => setSelectedTicket(child)}>↳ {child.title}</td> */}
<td>↳  {child.title}</td>
                          {/* <td>{child.description}</td> */}
                          <td>{child.type}</td>
                          <td>{child.priority}</td>
                          <td className={`status ${getStatusColor(child.status)}`}>{child.status}</td>
                          <td>{child.sprint}</td>
                          <td>{new Date(child.startdate).toLocaleDateString()}</td>
                          <td>{new Date(child.enddate).toLocaleDateString()}</td>
                          {/* <td>{child.comments}</td> */}
                          {/* <td>{child.attachment
                            ? <a href={`http://localhost:5000/uploads/${child.attachment}`} target="_blank" rel="noopener noreferrer">{child.attachment}</a>
                            : 'No file'}
                          </td> */}
                        <td className="action-buttons">
  {editingId === child.id ? (
    <>
      {/* <button className="btn-icon save-btn" onClick={() => handleSave(child.id!)}><FaCheck /></button>
      <button className="btn-icon cancel-btn" onClick={handleCancel}><FaTimes /></button> */}
    </>
  ) : (
    <>
      <button className="btn-icon icon-edit" onClick={() => handleChildEditClick(child)}><FaEdit /></button>
      <button className="btn-icon icon-delete" onClick={() => handleChildticketDelete(Number(child.id))}
><FaTrash /></button>
    </>
    
  )}
</td>

                          <td></td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );
      })}

   {selectedTicket && (
  <div className="modal-overlay" onClick={() => setSelectedTicket(null)}>
    <div className="modal-scrollable-content">
    <div className="modal-content" onClick={e => e.stopPropagation()}>
      <h3 className="modal-title">
        #TicketID {selectedTicket.id}: {selectedTicket.title}
      </h3>

      <div className="modal-section">
        <h4>Status</h4>
        <p><strong>Status:</strong> {selectedTicket.status}</p>
        {/* <p><strong>Resolution:</strong> {selectedTicket.resolution || 'Unresolved'}</p> */}
      </div>

      <div className="modal-section">
        <h4>Details</h4>
        <p><strong>Type:</strong> {selectedTicket.type}</p>
        {/* <p><strong>Priority:</strong> {selectedTicket.priority}</p>
        <p><strong>Submitted by:</strong> {selectedTicket.ownedby}</p> */}
        <p><strong>Owned by:</strong> {selectedTicket.ownedby}</p>
        <p><strong>Sprint:</strong> {selectedTicket.sprint}</p>
        <p><strong>Start Date:</strong> {new Date(selectedTicket.startdate).toLocaleString()}</p>
        <p><strong>End Date:</strong> {new Date(selectedTicket.enddate).toLocaleString()}</p>
      </div>

      <div className="modal-section">
        <h4>Description</h4>
        <p>{selectedTicket.description}</p>
      </div>

      <div className="modal-section">
        <h4>Attachment</h4>
        <p>
          {selectedTicket.attachment ? (
            <a
              href={`http://localhost:5000/uploads/${selectedTicket.attachment}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {selectedTicket.attachment}
            </a>
          ) : (
            'No file'
          )}
        </p>
      </div>

      <button className="close-btn" onClick={() => setSelectedTicket(null)}>
        Close
      </button>
    </div>
    </div>
  </div>
)}
{isEditModalOpen && (
  <div className="modal-overlay" onClick={() => setIsEditModalOpen(false)}>
    <div className="modal-scrollable-content">
      <div className="modal-contents" onClick={(e) => e.stopPropagation()}>
        <h3>Ticket - #{editingId}</h3>

        {/* Reusable field rendering (title example) */}
        <div className="modal-row">
          <div className="modal-section">
            <label>Title:</label>
            {!editField.title ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, title: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.title || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="title"
                value={editData.title || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, title: false }))}
                autoFocus
              />
            )}
          </div>

          <div className="modal-section">
            <label>Type:</label>
            {!editField.type ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, type: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.type || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="type"
                value={editData.type || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, type: false }))}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Priority & Status */}
        <div className="modal-row">
          <div className="modal-section">
            <label>Priority:</label>
            {!editField.priority ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, priority: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.priority || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="priority"
                value={editData.priority || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, priority: false }))}
                autoFocus
              />
            )}
          </div>

          <div className="modal-section">
            <label>Status:</label>
            {!editField.status ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, status: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.status || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="status"
                value={editData.status || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, status: false }))}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Sprint & Start Date */}
        <div className="modal-row">
          <div className="modal-section">
            <label>Sprint:</label>
            {!editField.sprint ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, sprint: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.sprint || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="sprint"
                value={editData.sprint || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, sprint: false }))}
                autoFocus
              />
            )}
          </div>

          <div className="modal-section">
            <label>Start Date:</label>
            {!editField.startdate ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, startdate: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.startdate?.split("T")[0] || "Click to edit"}
              </span>
            ) : (
              <input
                type="date"
                name="startdate"
                value={editData.startdate?.split("T")[0] || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, startdate: false }))}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* End Date */}
        <div className="modal-row">
          <div className="modal-section">
            <label>End Date:</label>
            {!editField.enddate ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, enddate: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.enddate?.split("T")[0] || "Click to edit"}
              </span>
            ) : (
              <input
                type="date"
                name="enddate"
                value={editData.enddate?.split("T")[0] || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, enddate: false }))}
                autoFocus
              />
            )}
          </div>

          <div className="modal-section">{/* leave empty or add more */}</div>
        </div>

        {/* Save / Cancel Buttons */}
        {isEditing && (
          <div className="modal-buttons">
            <button
              className="btn-icon save-btn"
              onClick={() => {
                if (editingId !== null) {
                  handleSave(Number(editingId));
                  resetEditFields();
                }
              }}
            >
              Save
            </button>
            <button
              className="btn-icon cancel-btn"
              onClick={() => {
                resetEditFields();
                setIsEditModalOpen(false);
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  </div>
)}





{isChildEditModalOpen && (
  <div className="modal-overlay" onClick={() => setIsChildEditModalOpen(false)}>
    <div className="modal-scrollable-content">
      <div className="modal-contents" onClick={(e) => e.stopPropagation()}>
        <h3>Ticket - #{editingId}</h3>

        {/* Row 1 */}
        <div className="modal-row">
          <div className="modal-section">
            <label>Title:</label>
            {!editField.title ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, title: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.title || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="title"
                value={editData.title || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, title: false }))}
                autoFocus
              />
            )}
          </div>

          <div className="modal-section">
            <label>Type:</label>
            {!editField.type ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, type: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.type || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="type"
                value={editData.type || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, type: false }))}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Row 2 */}
        <div className="modal-row">
          <div className="modal-section">
            <label>Priority:</label>
            {!editField.priority ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, priority: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.priority || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="priority"
                value={editData.priority || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, priority: false }))}
                autoFocus
              />
            )}
          </div>

          <div className="modal-section">
            <label>Status:</label>
            {!editField.status ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, status: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.status || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="status"
                value={editData.status || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, status: false }))}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Row 3 */}
        <div className="modal-row">
          <div className="modal-section">
            <label>Sprint:</label>
            {!editField.sprint ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, sprint: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.sprint || "Click to edit"}
              </span>
            ) : (
              <input
                type="text"
                name="sprint"
                value={editData.sprint || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, sprint: false }))}
                autoFocus
              />
            )}
          </div>

          <div className="modal-section">
            <label>Start Date:</label>
            {!editField.startdate ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, startdate: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.startdate?.split("T")[0] || "Click to edit"}
              </span>
            ) : (
              <input
                type="date"
                name="startdate"
                value={editData.startdate?.split("T")[0] || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, startdate: false }))}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Row 4 */}
        <div className="modal-row">
          <div className="modal-section">
            <label>End Date:</label>
            {!editField.enddate ? (
              <span
                onClick={() => {
                  setEditField((prev) => ({ ...prev, enddate: true }));
                  setIsEditing(true);
                }}
                style={{ cursor: "pointer" }}
              >
                {editData.enddate?.split("T")[0] || "Click to edit"}
              </span>
            ) : (
              <input
                type="date"
                name="enddate"
                value={editData.enddate?.split("T")[0] || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, enddate: false }))}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Save/Cancel Buttons */}
        {isEditing && (
          <div className="modal-buttons">
            <button
              className="btn-icon save-btn"
              onClick={() => {
                if (editingId !== null) {
                  handleupdatechild(Number(editingId));
                  resetEditFields();
                  setIsEditing(false);
                }
              }}
            >
              Save
            </button>
            <button
              className="btn-icon cancel-btn"
              onClick={() => {
                resetEditFields();
                setIsChildEditModalOpen(false);
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  </div>
)}


    </div>
  );
};

export default TicketDashboard;
