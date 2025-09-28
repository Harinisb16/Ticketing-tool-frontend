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
import type { SprintFormData } from '../../Model/sprint.model';
import { getAllSprints } from '../SprintManagement/SprintMangement.service';
import { fetchUsers, type User } from '../UserManagement/UserMangement.service';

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

  // const [editData, setEditData] = useState<Partial<Ticket>>({});
  const [searchsprint, setSearchsprint] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  // const [expandedTickets, setExpandedTickets] = useState<Record<number, boolean>>({});
  // const [childTickets, setChildTickets] = useState<Record<number, Ticket[]>>({});

  const [expandedTickets, setExpandedTickets] = useState<Record<string | number, boolean>>({});
const [childTickets, setChildTickets] = useState<Record<string | number, Ticket[]>>({});

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
const [isEditing, setIsEditing] = useState(false);
const ticketTypes = ["Bug", "Task", "Story", "Feature", "Epic"];
const priorities = ["Low", "Medium", "High", "Critical"];
const statuses = ["Open", "In Progress", "Closed"];
const [sprints, setSprints] = useState<SprintFormData[]>([]);


const[user,setUser]=useState<User[]>([])
useEffect(()=>{
const getAlluser =async () => {
  try{
    const user =await fetchUsers();
    setUser(user);
  }
  catch (error) {
      console.error("Failed to load sprints", error);
    }
};
getAlluser();

},[])

const [editData, setEditData] = useState<Ticket>({
  id: undefined,
  title: "",
  description: "",
  type: "Task",
  priority: "Medium",
  status: "Open",
  sprint: "",
  startdate: "",
  enddate: "",
  comments: "",
  ownedby: "",
  teamname:"",
  reportingmanager: "",
  attachments: [], // ✅ plural
});
const [editField, setEditField] = useState({
  title: false,
  type: false,
  status: false,
  priority: false,
  sprint: false,
  startdate: false,
  enddate: false,
  attachments: false, // ✅ plural
  comments: false,
  description: false,
  reportingmanager: false,
  ownedby: false,
});

const [formData, setFormData] = useState<SprintFormData>({
  sprintname: "",
  project: "",
  startdate: "",
  enddate: "",
  team: "",
  status: "Planned",
  goal: "",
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
    attachments: true,
    comments: false,
    description: false,
    reportingmanager: false,
    ownedby: false,
  });
  setIsEditing(false);
};
   useEffect(() => {
    const fetchSprints = async () => {
      try {
        const data = await getAllSprints();
        setSprints(data);
      } catch (error) {
        console.error("Error fetching sprints:", error);
      }
    };
    fetchSprints();
  }, []);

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

const filteredTickets = (tickets: Ticket[]) => {
  if (!searchsprint.trim()) return tickets;

  const searchTerm = searchsprint.toLowerCase();

  return tickets.filter(ticket => {
    // Check ID match (convert to string)
    const idMatch = ticket.id?.toString().includes(searchTerm);

    // Check title match
    const titleMatch = ticket.title?.toLowerCase().includes(searchTerm);

    // Check sprint match
    const sprintMatch = (ticket.sprint ?? '').toLowerCase().includes(searchTerm);

    return idMatch || titleMatch || sprintMatch;
  });
};

const visibleTickets = filteredTickets(tickets);

const groupedByUser = visibleTickets.reduce((acc: GroupedTickets, ticket) => {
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
   setIsEditing(false);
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
const openEditModal = (ticketFromBackend: any) => {
  setEditData({
    ...ticketFromBackend,
    attachments: ticketFromBackend.attachments || [],  // Map plural here
  });
  setIsEditModalOpen(true);
};

// const handleEditChange = (
//   e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
// ) => {
//   const { name, type } = e.target;

//   // Handle file input separately
//   if (e.target instanceof HTMLInputElement && type === "file" && e.target.files) {
//     const filesArray = Array.from(e.target.files);

//     setEditData((prev) => ({
//       ...prev,
//       [name as keyof Ticket]: [
//         ...((prev[name as keyof Ticket] as (File | string)[]) || []),
//         ...filesArray
//       ],
//     }));
//     return;
//   }

//   // Handle text, textarea, and select
//   const value = e.target.value;
//   setEditData((prev) => ({
//     ...prev,
//     [name as keyof Ticket]: value as any,
//   }));
// };
const handleEditChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  const { name, type } = e.target;

  // Handle file input separately
  if (type === "file" && e.target instanceof HTMLInputElement && e.target.files) {
    const newFiles = Array.from(e.target.files);

    setEditData((prev) => {
      const current = Array.isArray(prev[name as keyof Ticket])
        ? (prev[name as keyof Ticket] as (File | string)[])
        : [];

      return {
        ...prev,
        [name]: [...current, ...newFiles], // Merge existing and new files
      };
    });
    return;
  }

  // Handle other input types (text, textarea, select)
  const value = e.target.value;
  setEditData((prev) => ({
    ...prev,
    [name]: value,
  }));
};


const handleSave = async (ticketId: number) => {
  try {
    const formData = new FormData();

    // Append all non-attachment fields
    Object.entries(editData).forEach(([key, value]) => {
      if (key !== "attachments" && value !== undefined && value !== null) {
        formData.append(key, value as string | Blob);
      }
    });

    // Append new attachments
    const newFiles = (editData.attachments || []).filter(
      item => item instanceof File
    ) as File[];
    newFiles.forEach(file => formData.append("attachments", file));

    // Append existing attachments
    const existingAttachments = (editData.attachments || []).filter(
      item => typeof item === "string"
    ) as string[];
    formData.append("existingAttachments", JSON.stringify(existingAttachments));

    // Save to backend
    const response = await ticketService.updateTicket(ticketId, formData);

    // Update tickets list in state
    setTickets(prev =>
      prev.map(ticket =>
        ticket.id === ticketId ? response : ticket
      )
    );

    // Sync editData fully with backend response (not just attachments)
    setEditData(response);

    setEditingId(null);
    setIsEditModalOpen(false);
  } catch (error) {
    console.error("Failed to update ticket", error);
    alert("Update failed");
  }
};


const handleupdatechild = async (ticketId: number) => {
  try {
    const formData = new FormData();
    formData.append("title", editData.title);
    formData.append("description", editData.description);
    formData.append("type", editData.type);
    formData.append("priority", editData.priority);
    formData.append("status", editData.status);
    formData.append("sprint", editData.sprint);
    formData.append("reportingmanager", editData.reportingmanager);
    formData.append("startdate", editData.startdate);
    formData.append("enddate", editData.enddate);
    formData.append("comments", editData.comments);
        formData.append("comments", editData.teamname);
    formData.append("ownedby", editData.ownedby);

    if (editData.attachments) {
      for (const item of editData.attachments) {
        if (item instanceof File) {
          formData.append("attachments", item); // new files
        } else if (typeof item === "string") {
          formData.append("existingAttachments", item); // old files
        }
      }
    }

    await ticketService.updateChildTicket(ticketId, formData);

    const updatedTickets = await ticketService.getAllTickets();
    setTickets(updatedTickets);
    setEditingId(null);
    setIsChildEditModalOpen(false);
  } catch (error) {
    console.error("Failed to update ticket", error);
    alert("Update failed");
  }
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

  // const filteredTickets = (tickets: Ticket[]) => {
  //   if (!searchsprint.trim()) return tickets;
  //   return tickets.filter(ticket => ticket.sprint.toLowerCase().includes(searchsprint.toLowerCase()));
  // };


   useEffect(() => {
     const fetchSprints = async () => {
       try {
         const data = await getAllSprints();
         setSprints(data);
       } catch (error) {
         console.error("Error fetching sprints:", error);
       }
     };
     fetchSprints();
   }, []);
 


  return (
    <div className="ticket-dashboard">
    <div className="projectsprint">
      <ul>
          <li className="sprint">
          <Link to="/sprint-page" >
            <FaRunning style={{ marginRight: "5px" }} />
            Create ticket
          </Link>
        </li>
        <li className="project">
          <Link to="/project" >
            <FaProjectDiagram style={{ marginRight: "5px" }}  />
            Project
          </Link>
        </li>
      
            <li className="sprint">
          <Link to="/sprint/details" >
            <FaRunning style={{ marginRight: "5px" }} />
            Sprint
          </Link>
        </li>
      </ul>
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
          {/* <button className="add-user-btn" onClick={() => navigate('/ticket/add')}>
            <FaPlus /> Add Ticket
          </button> */}
        </div>
    </div>
      <div className="topbar">
        <h2>Ticket Management</h2>
        <div className="topbar-right">
      
          {/* <button className="add-user-btn" onClick={() => navigate('/ticket/add')}>
            <FaPlus /> Add Ticket
          </button> */}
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
          Closed: {ticketsToDisplay.filter(t => t.status === 'Closed').length} | Open: {ticketsToDisplay.filter(t => t.status !== 'Closed').length}
        </span>
      </div>

      {expandedGroups[user] && (
        <table className="ticket-table">
          <thead>
            <tr>
              <th></th>
              <th>ID</th>
              <th>Title</th>
              <th>Type</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Sprint</th>
              <th>Start Date</th>
              <th>End Date</th>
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
     <td
  style={{ cursor: "pointer", color: "#0361efff" }}
  onClick={() => {
    const url = `${window.location.origin}/ticket/${ticket.id}`;
    navigator.clipboard.writeText(url);
    alert("Ticket link copied!");
  }}
  
  title="Click to copy ticket link"
>
  {ticket.id}
</td>
    <td>{ticket.title}</td>

                        {/* <td>{editingId === ticket.id
                          ? <input name="description" value={editData.description || ''} onChange={handleEditChange} />
                          : ticket.description}</td> */}
                      <td>{ticket.type}</td>
                      <td>{ticket.priority}</td>
                       <td className={`status ${getStatusColor(ticket.status)}`}>{ticket.status}</td>
<td>
  {sprints.find(s => s.id === Number(ticket.sprint))?.sprintname || ticket.sprint || 'N/A'}
</td>



                       {/* <td>{ticket.sprint}</td> */}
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
  <FaChild />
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
                             <button className="btn-icon icon-edit" onClick={() => handleChildEditClick(child)}>  <FaEye /></button>
      <button className="btn-icon icon-delete" onClick={() => handleChildticketDelete(Number(child.id))}
><FaTrash /></button>
  {editingId === child.id ? (
    <>
      {/* <button className="btn-icon save-btn" onClick={() => handleSave(child.id!)}><FaCheck /></button>
      <button className="btn-icon cancel-btn" onClick={handleCancel}><FaTimes /></button> */}
    </>
  ) : (
    <>


      {/* <button className="btn-icon icon-edit" onClick={() => handleChildEditClick(child)}>  <FaEye /></button>
      <button className="btn-icon icon-delete" onClick={() => handleChildticketDelete(Number(child.id))}
><FaTrash /></button> */}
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
    <label>Description:</label>
    {!editField.description ? (
      <span
        onClick={() => {
          setEditField((prev) => ({ ...prev, description: true }));
          setIsEditing(true);
        }}
        style={{ cursor: "pointer" }}
      >
        {editData.description || "Click to edit"}
      </span>
    ) : (
      <textarea
        name="description"
        value={editData.description || ""}
        onChange={handleEditChange}
        onBlur={() => setEditField((prev) => ({ ...prev, description: false }))}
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
               <select
      name="type"
      value={editData.type || ""}
       onChange={handleEditChange}
      onBlur={() => setEditField((prev) => ({ ...prev, type: false }))}
      autoFocus
    >
       {ticketTypes.map((type) => (
        <option key={type} value={type}>
          {type}
        </option>
      ))}
    </select>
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
              <select
              
                name="priority"
                value={editData.priority || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, priority: false }))}
                autoFocus
              >
                {priorities.map((priority)=>(
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
                </select>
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
              <select
            
                name="status"
                value={editData.status || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, status: false }))}
                autoFocus
              >
                {statuses.map((status)=>(
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
                </select>
            )}
          </div>
    

        {/* Sprint & Start Date */}
    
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
                {editData.sprint || "add the sprint"}
              </span>
            ) : (
              <select
              
                name="sprint"
                
                value={editData.sprint || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, sprint: false }))}
                autoFocus
              >
              {sprints.map((sprint)=>(
                <option key={sprint.id} value={sprint.id}>
                  {sprint.sprintname}
                </option>
              ))}
               </select>
            )}
           
          </div>
    </div>
          <div className="modal-row">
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
     

        {/* End Date */}
      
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


       
  <div className="modal-section">
    <label>Reporting Manager:</label>
    {!editField.reportingmanager ? (
      <span
        onClick={() => {
          setEditField((prev) => ({ ...prev, reportingmanager: true }));
          setIsEditing(true);
        }}
        style={{ cursor: "pointer" }}
      >
        {editData.reportingmanager || "Click to edit"}
      </span>
    ) : (
      <input
        type="text" 
      
        name="reportingmanager"
        value={editData.reportingmanager || ""}
        onChange={handleEditChange}
        onBlur={() => setEditField((prev) => ({ ...prev, reportingmanager: false }))}
        autoFocus
      />
    )}
  </div>
   </div>

      <div className="modal-row">
  <div className="modal-section">
    <label>Comments:</label>
    {!editField.comments ? (
      <span
        onClick={() => {
          setEditField((prev) => ({ ...prev, comments: true }));
          setIsEditing(true);
        }}
        style={{ cursor: "pointer" }}
      >
        {editData.comments || "Click to edit"}
      </span>
    ) : (
      <textarea
        name="comments"
        value={editData.comments || ""}
        onChange={handleEditChange}
        onBlur={() => setEditField((prev) => ({ ...prev, comments: false }))}
        autoFocus
      />
    )}
  </div>


 <div className="modal-section">
  <label>Assignee:</label>
  {!editField.ownedby ? (
    <span
      onClick={() => {
        setEditField((prev) => ({ ...prev, ownedby: true }));
        setIsEditing(true);
      }}
      style={{ cursor: "pointer" }}
    >
      {editData.ownedby || "Click to edit"}
    </span>
  ) : (
    <select
      name="ownedby"
      value={editData.ownedby || ""}
      onChange={handleEditChange}
      onBlur={() => setEditField((prev) => ({ ...prev, ownedby: false }))}
      autoFocus
    >
      <option value="">Select Owner</option>
      {user.map((u) => (
        <option key={u.userId} value={u.username}>
          {u.username}
        </option>
      ))}
    </select>
  )}
</div>





{/* <div className="modal-row">
  <div className="modal-section">
    <label>Attachments:</label>
    <div className="file-input-box">
      <input
        type="file"
        name="attachments"
        multiple
        onChange={handleEditChange}
      />
    </div>
  </div>
</div> */}

<div className="attach">
  <label>Attachments:</label>
  <div className="file-input-box">
    <input
      type="file"
      name="attachments"
      multiple
        onChange={(e) => {
      handleEditChange(e);
      setIsEditing(true); // ✅ This will make Save button appear
    }}
      
    />
  </div>

  {/* <div className="attachments-container">
    {editData.attachments && editData.attachments.length > 0 ? (
      editData.attachments.map((fileOrName, idx) => {
        const fileName =
          typeof fileOrName === "string" ? fileOrName : fileOrName.name;
        const fileUrl =
          typeof fileOrName === "string"
            ? `http://localhost:5000/uploads/${fileOrName}`
            : "#";
        const fileSize =
          fileOrName instanceof File
            ? `${(fileOrName.size / 1024 / 1024).toFixed(2)} MB`
            : "—";

        return (

          <div className='attach-item-outerbox'>
          <div className="attachment-item" key={idx}>
            <div className="file-details">
              <div className="file-name">{fileName}</div>
              <div className="file-meta">{fileSize}</div>
            </div>
            <div className="file-actions">
              <a href={fileUrl} target="_blank" rel="noopener noreferrer">⬇</a>
              <button
                onClick={() =>
                  setEditData((prev) => ({
                    ...prev,
                    attachments: prev.attachments?.filter((_, i) => i !== idx),
                  }))
                }
              >
                🗑
              </button>
            </div>
          </div>
          </div>
        );
      })
    ) : (
      <div className="no-attachments">No attachments</div>
    )}
  </div> */}
</div>






</div>
<div className='box'>
<div className="attachments-container">
    {editData.attachments && editData.attachments.length > 0 ? (
      editData.attachments.map((fileOrName, idx) => {
        const fileName =
          typeof fileOrName === "string" ? fileOrName : fileOrName.name;
        const fileUrl =
          typeof fileOrName === "string"
            ? `http://localhost:5000/uploads/${fileOrName}`
            : "#";
        // const fileSize =
        //   fileOrName instanceof File
        //     ? `${(fileOrName.size / 1024 / 1024).toFixed(2)} MB`
        //     : "—";

        return (

          <div className='attach-item-outerbox'>
          <div className="attachment-item" key={idx}>
            <div className="file-details">
              <div className="file-name">{fileName}</div>
              {/* <div className="file-meta">{fileSize}</div> */}
            </div>
            <div className="file-actions">
              <a href={fileUrl} target="_blank" rel="noopener noreferrer">⬇</a>
             <button
  onClick={async () => {
    try {
      await ticketService.deleteAttachment(Number(editData.id), fileName); // call backend delete API
      setEditData((prev) => ({
        ...prev,
        attachments: prev.attachments?.filter((_, i) => i !== idx),
      }));
    } catch (err) {
      console.error("Failed to delete attachment", err);
    }
  }}
>
  🗑
</button>
            </div>
          </div>
          </div>
        );
      })
    ) : (
      <div className="no-attachments">No attachments</div>
    )}
  </div>
</div>
      <div className="modal-row">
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
    <label>Description:</label>
    {!editField.description ? (
      <span
        onClick={() => {
          setEditField((prev) => ({ ...prev, description: true }));
          setIsEditing(true);
        }}
        style={{ cursor: "pointer" }}
      >
        {editData.description || "Click to edit"}
      </span>
    ) : (
      <textarea
        name="description"
        value={editData.description || ""}
        onChange={handleEditChange}
        onBlur={() => setEditField((prev) => ({ ...prev, description: false }))}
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
               <select
      name="type"
      value={editData.type || ""}
       onChange={handleEditChange}
      onBlur={() => setEditField((prev) => ({ ...prev, type: false }))}
      autoFocus
    >
       {ticketTypes.map((type) => (
        <option key={type} value={type}>
          {type}
        </option>
      ))}
    </select>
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
              <select
              
                name="priority"
                value={editData.priority || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, priority: false }))}
                autoFocus
              >
                {priorities.map((priority)=>(
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
                </select>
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
              <select
            
                name="status"
                value={editData.status || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, status: false }))}
                autoFocus
              >
                {statuses.map((status)=>(
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
                </select>
            )}
          </div>
    

        {/* Sprint & Start Date */}
    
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
                {editData.sprint || "add the sprint"}
              </span>
            ) : (
              <select
              
                name="sprint"
                value={editData.sprint || ""}
                onChange={handleEditChange}
                onBlur={() => setEditField((prev) => ({ ...prev, sprint: false }))}
                autoFocus
              >
              {sprints.map((sprint)=>(
                <option key={sprint.id} value={sprint.id}>
                  {sprint.sprintname}
                </option>
              ))}
               </select>
            )}
           
          </div>
    </div>
          <div className="modal-row">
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
     

        {/* End Date */}
      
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


       
  <div className="modal-section">
    <label>Reporting Manager:</label>
    {!editField.reportingmanager ? (
      <span
        onClick={() => {
          setEditField((prev) => ({ ...prev, reportingmanager: true }));
          setIsEditing(true);
        }}
        style={{ cursor: "pointer" }}
      >
        {editData.reportingmanager || "Click to edit"}
      </span>
    ) : (
      <input
        type="text" 
      
        name="reportingmanager"
        value={editData.reportingmanager || ""}
        onChange={handleEditChange}
        onBlur={() => setEditField((prev) => ({ ...prev, reportingmanager: false }))}
        autoFocus
      />
    )}
  </div>
   </div>

      <div className="modal-row">
  <div className="modal-section">
    <label>Comments:</label>
    {!editField.comments ? (
      <span
        onClick={() => {
          setEditField((prev) => ({ ...prev, comments: true }));
          setIsEditing(true);
        }}
        style={{ cursor: "pointer" }}
      >
        {editData.comments || "Click to edit"}
      </span>
    ) : (
      <textarea
        name="comments"
        value={editData.comments || ""}
        onChange={handleEditChange}
        onBlur={() => setEditField((prev) => ({ ...prev, comments: false }))}
        autoFocus
      />
    )}
  </div>


  <div className="modal-section">
  <label>Assignee:</label>
  {!editField.ownedby ? (
    <span
      onClick={() => {
        setEditField((prev) => ({ ...prev, ownedby: true }));
        setIsEditing(true);
      }}
      style={{ cursor: "pointer" }}
    >
      {editData.ownedby || "Click to edit"}
    </span>
  ) : (
    <select
      name="ownedby"
      value={editData.ownedby || ""}
      onChange={handleEditChange}
      onBlur={() => setEditField((prev) => ({ ...prev, ownedby: false }))}
      autoFocus
    >
      <option value="">Select Owner</option>
      {user.map((u) => (
        <option key={u.userId} value={u.username}>
          {u.username}
        </option>
      ))}
    </select>
  )}
  </div>





{/* <div className="modal-row">
  <div className="modal-section">
    <label>Attachments:</label>
    <div className="file-input-box">
      <input
        type="file"
        name="attachments"
        multiple
        onChange={handleEditChange}
      />
    </div>
  </div>
</div> */}

<div className="attach">
  <label>Attachments:</label>
  <div className="file-input-box">
    <input
      type="file"
      name="attachments"
      multiple
    onChange={(e) => {
      handleEditChange(e);
      setIsEditing(true); 
    }}
    />
  </div>


</div>






</div>
<div className='box'>
<div className="attachments-container">
    {editData.attachments && editData.attachments.length > 0 ? (
      editData.attachments.map((fileOrName, idx) => {
        const fileName =
          typeof fileOrName === "string" ? fileOrName : fileOrName.name;
        const fileUrl =
          typeof fileOrName === "string"
            ? `http://localhost:5000/uploads/${fileOrName}`
            : "#";
     
        return (

          <div className='attach-item-outerbox'>
          <div className="attachment-item" key={idx}>
            <div className="file-details">
              <div className="file-name">{fileName}</div>
              {/* <div className="file-meta">{fileSize}</div> */}
            </div>
            <div className="file-actions">
              <a href={fileUrl} target="_blank" rel="noopener noreferrer">⬇</a>
                     <button
  onClick={async () => {
    try {
      await ticketService.deleteAttachmentChilfile(Number(editData.id), fileName); // call backend delete API
      setEditData((prev) => ({
        ...prev,
        attachments: prev.attachments?.filter((_, i) => i !== idx),
      }));
    } catch (err) {
      console.error("Failed to delete attachment", err);
    }
  }}
>
  🗑
</button>
            </div>
          </div>
          </div>
        );
      })
    ) : (
      <div className="no-attachments">No attachments</div>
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
