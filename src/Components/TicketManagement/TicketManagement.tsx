import React, { useEffect, useState } from 'react';
import './TicketManagement.scss';
import {
  FaChevronDown,
  FaChevronRight,
  FaPlay,
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaCheck,
  FaTimes,
} from 'react-icons/fa';
import type { Ticket } from '../../Model/ticket.model';
import { ticketService } from './TicketManagement.service';
import { useNavigate } from 'react-router-dom';

interface GroupedTickets {
  [user: string]: Ticket[];
}

const TicketDashboard = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<Ticket>>({});
  const [searchsprint, setSearchsprint] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [expandedTickets, setExpandedTickets] = useState<Record<number, boolean>>({});
  const [childTickets, setChildTickets] = useState<Record<number, Ticket[]>>({});
  const [showChildForm, setShowChildForm] = useState<number | null>(null);
  const [childFormData, setChildFormData] = useState<Partial<Ticket>>({
    title: '',
    description: '',
    type: 'Bug',
    priority: 'High',
    status: 'Open',
    sprint: '',
    startdate: '',
    enddate: '',
    comments: '',
    ownedby: '',
    attachment: '',
  });

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await ticketService.getAllTickets();
        setTickets(data);
      } catch (error) {
        console.error('Failed to fetch tickets', error);
      }
    };
    fetchTickets();
  }, []);

  const groupedByUser = tickets.reduce((acc: GroupedTickets, ticket) => {
    const user = ticket.ownedby || 'Unassigned';
    if (!acc[user]) acc[user] = [];
    acc[user].push(ticket);
    return acc;
  }, {} as GroupedTickets);

  const toggleGroup = (user: string) => {
    setExpandedGroups(prev => ({ ...prev, [user]: !prev[user] }));
  };

  const handleEditClick = (ticket: Ticket) => {
    setEditingId(ticket.id ?? null);
    setEditData({ ...ticket });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (ticketId: number) => {
    try {
      const updated = await ticketService.updateTicket(ticketId, editData);
      setTickets(prev =>
        prev.map(ticket => (ticket.id === ticketId ? { ...ticket, ...updated } : ticket))
      );
      setEditingId(null);
      setEditData({});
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
    setShowChildForm(parentId);
    setChildFormData({
      title: '',
      description: '',
      type: 'Bug',
      priority: 'High',
      status: 'Open',
      sprint: '',
      startdate: '',
      enddate: '',
      comments: '',
      ownedby: '',
      attachment: '',
    });
  };

  const handleSubmitChild = async (parentId: number) => {
    try {
      await ticketService.createChildTicket(parentId, childFormData);
      const updatedChildren = await ticketService.getChildTickets(parentId);
      setChildTickets(prev => ({ ...prev, [parentId]: updatedChildren }));
      setShowChildForm(null);
    } catch (error) {
      console.error('Failed to create child ticket', error);
    }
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
                    <th>Description</th>
                    <th>Type</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Sprint</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Comments</th>
                    <th>Attachment</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ticketsToDisplay.map(ticket => (
                    <React.Fragment key={ticket.id}>
                      <tr>
                        <td>
                          <button className="btn-icon" onClick={() => handleToggleChildTickets(ticket.id!)}>
                            <FaPlay />
                          </button>
                        </td>
                        <td>{ticket.id}</td>
                        <td>{editingId === ticket.id ? <input name="title" value={editData.title || ''} onChange={handleEditChange} /> : ticket.title}</td>
                        <td>{editingId === ticket.id ? <input name="description" value={editData.description || ''} onChange={handleEditChange} /> : ticket.description}</td>
                        <td>{editingId === ticket.id ? <input name="type" value={editData.type || ''} onChange={handleEditChange} /> : ticket.type}</td>
                        <td>{editingId === ticket.id ? <input name="priority" value={editData.priority || ''} onChange={handleEditChange} /> : ticket.priority}</td>
                        <td className={`status ${getStatusColor(ticket.status)}`}>
                          {editingId === ticket.id ? <input name="status" value={editData.status || ''} onChange={handleEditChange} /> : ticket.status}
                        </td>
                        <td>{editingId === ticket.id ? <input name="sprint" value={editData.sprint || ''} onChange={handleEditChange} /> : ticket.sprint}</td>
                        <td>{editingId === ticket.id ? <input type="date" name="startdate" value={editData.startdate?.split('T')[0] || ''} onChange={handleEditChange} /> : new Date(ticket.startdate).toLocaleDateString()}</td>
                        <td>{editingId === ticket.id ? <input type="date" name="enddate" value={editData.enddate?.split('T')[0] || ''} onChange={handleEditChange} /> : new Date(ticket.enddate).toLocaleDateString()}</td>
                        <td>{editingId === ticket.id ? <input name="comments" value={editData.comments || ''} onChange={handleEditChange} /> : ticket.comments}</td>
                        <td>
                          {ticket.attachment ? <a href={`http://localhost:5000/uploads/${ticket.attachment}`} target="_blank" rel="noopener noreferrer">{ticket.attachment}</a> : "No file"}
                        </td>
                        <td className="action-buttons">
                          {editingId === ticket.id ? (
                            <>
                              <button className="btn-icon save-btn" onClick={() => handleSave(ticket.id!)}><FaCheck /></button>
                              <button className="btn-icon cancel-btn" onClick={handleCancel}><FaTimes /></button>
                            </>
                          ) : (
                            <>
                              <button className="btn-icon icon-edit" onClick={() => handleEditClick(ticket)}><FaEdit /></button>
                              <button className="btn-icon icon-delete" onClick={() => handleDelete(ticket.id)}><FaTrash /></button>
                              <button className="btn-icon icon-child" onClick={() => handleCreateChildClick(ticket.id!)}><FaPlus /></button>
                            </>
                          )}
                        </td>
                      </tr>

                      {showChildForm === ticket.id && (
                        <tr className="child-ticket-form-row">
                          <td colSpan={13}>
                            <div className="child-form">
                              <h4>Create Child Ticket for ID {ticket.id}</h4>
                              {Object.entries(childFormData).map(([key, val]) => (
                                key !== 'attachment' ? (
                                  <input key={key} placeholder={key} value={val} onChange={e => setChildFormData(prev => ({ ...prev, [key]: e.target.value }))} />
                                ) : null
                              ))}
                              <input type="date" value={childFormData.startdate} onChange={e => setChildFormData({ ...childFormData, startdate: e.target.value })} />
                              <input type="date" value={childFormData.enddate} onChange={e => setChildFormData({ ...childFormData, enddate: e.target.value })} />
                              <div className="child-form-actions">
                                <button onClick={() => handleSubmitChild(ticket.id!)} className="btn-icon save-btn"><FaCheck /></button>
                                <button onClick={() => setShowChildForm(null)} className="btn-icon cancel-btn"><FaTimes /></button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
 
                      {expandedTickets[ticket.id!] && childTickets[ticket.id!]?.map(child => (
                        <tr key={`child-${child.id}`} className="child-ticket-row">
                          <td></td>
                          <td>{child.id}</td>
                          <td>↳ {child.title}</td>
                          <td>{child.description}</td>
                          <td>{child.type}</td>
                          <td>{child.priority}</td>
                          <td className={`status ${getStatusColor(child.status)}`}>{child.status}</td>
                          <td>{child.sprint}</td>
                          <td>{new Date(child.startdate).toLocaleDateString()}</td>
                          <td>{new Date(child.enddate).toLocaleDateString()}</td>
                          <td>{child.comments}</td>
                          <td>{child.attachment ? <a href={`http://localhost:5000/uploads/${child.attachment}`} target="_blank" rel="noopener noreferrer">{child.attachment}</a> : 'No file'}</td>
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
    </div>
  );
};

export default TicketDashboard;