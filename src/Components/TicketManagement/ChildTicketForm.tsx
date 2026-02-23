import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './AddChildTicketForm.scss';
import { ticketService } from './TicketManagement.service';
import type { Ticket } from '../../Model/ticket.model';
import { useNotification } from "../../Context/NotificationContext";
import type { SprintFormData } from '../../Model/sprint.model';
import { getAllSprints } from '../SprintManagement/SprintMangement.service';
import { fetchUsers, type User } from '../UserManagement/UserMangement.service';
const ticketTypes = ['Bug', 'Task', 'Story', 'Feature', 'Epic'];
const priorities = ['Low', 'Medium', 'High', 'Critical'];
const statuses = ['Open', 'In Progress', 'Closed'];

const AddChildTicketForm = () => {
  const navigate = useNavigate();
  const { parentId } = useParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
const [sprints, setSprints] = useState<SprintFormData[]>([]);

  const [formData, setFormData] = useState<Omit<Ticket, 'id' | 'attachment'>>({
    title: '',
    description: '',
    type: 'Task',
    priority: 'Low',
    status: 'Open',
    reportingmanager:"",
    sprint: '',
    startdate: '',
    enddate: '',
    comments: '',
    teamname:"",
    ownedby: '',
  });

  const [file, setFile] = useState<File | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
  const fetchSprints = async () => {
    try {
      const data = await getAllSprints();
      setSprints(data);
    } catch (error) {
      console.error("Failed to load sprints", error);
    }
  };

  fetchSprints();
}, []);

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


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
    }
  };
const { addNotification } = useNotification();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!parentId) {
      alert('Parent ID not found!');
      return;
    }

    const formPayload = new FormData();
    for (const key in formData) {
      formPayload.append(key, (formData as any)[key]);
    }

   if (file) {
  formPayload.append('attachments', file); // match Sequelize field name
}


    try {
      const response = await ticketService.createChildTicket(Number(parentId), formPayload);
      console.log('Child ticket created:', response);
            addNotification({
  id: Date.now(), // or use uuid() if needed
  name: "ticket",
  message: `New ticket "${formData.title}" assigned to ${formData.ownedby}`,
  time: new Date().toLocaleTimeString(),
  avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png", // ticket icon or generic avatar
});
      alert('Child ticket created successfully!');
      navigate('/ticket/list');
    } catch (error) {
      console.error('Error creating child ticket:', error);
      alert('Failed to create child ticket');
    }
  };

  return (
    <div className="add-ticket-form">
      <h2>Add Child Ticket</h2>
      <form onSubmit={handleSubmit}>
        <label>Title:
          <input name="title" value={formData.title} onChange={handleChange} required />
        </label>
        <label>Description:
          <textarea name="description" value={formData.description} onChange={handleChange} required />
        </label>
        <label>Ticket Type:
          <select name="type" value={formData.type} onChange={handleChange} required>
            {ticketTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label>Priority:
          <select name="priority" value={formData.priority} onChange={handleChange} required>
            {priorities.map((priority) => <option key={priority}>{priority}</option>)}
          </select>
        </label>
        <label>Status:
          <select name="status" value={formData.status} onChange={handleChange} required>
            {statuses.map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
        {/* <label>Sprint:
          <input name="sprint" value={formData.sprint} onChange={handleChange} required />
        </label> */}
    <label>Sprint</label>
       <select name="sprint" value={formData.sprint} onChange={handleChange} required>
  <option value="">-- Select Sprint --</option>
  {sprints.map((sprint) => (
    <option key={sprint.id} value={sprint.id}>
      {sprint.sprintname}
    </option>
  ))}
</select>





       
          <label>Assignee</label>
  
          <select name="ownedby" value={formData.ownedby} onChange={handleChange} required> 
            <option>--select Assignee</option>
            {user.map((user)=>(
              <option key={user.userId}>{user.username}
                </option>
            ))}

          </select>





        {/* <label>Owned By:
          <input name="ownedby" value={formData.ownedby} onChange={handleChange} required />
        </label> */}
        <label>Start Date:
          <input type="date" name="startdate" value={formData.startdate}    min={new Date().toISOString().split("T")[0]} onChange={handleChange} required />
        </label>
        <label>End Date:sss
          <input type="date" name="enddate" min={formData.startdate}
          value={formData.enddate} onChange={handleChange} required />
        </label>
        
<label>Reporting Manager:</label>
<select
  name="reportingmanager"
  value={formData.reportingmanager}
  onChange={handleChange}
  required
>
  <option value="">-- Select Reporting Manager --</option>
  {user
    .filter((u) => typeof u.role !== "string" && u.role?.id === 1) // safe check
    .map((u) => (
      <option key={u.userId} value={u.username}>
        {u.username}
      </option>
    ))}
</select>


        <label>Comments:
          <textarea name="comments" value={formData.comments} onChange={handleChange} />
        </label>
        <label>Attachment:
          <input type="file" name="attachment" ref={fileInputRef} onChange={handleFileChange} />
          {file && <p>Selected file: {file.name}</p>}
        </label>


         <div className="modal-actions">
        <button className="confirm-btn" >Create</button>
        <button className="cancel-btn"  onClick={() => navigate('/ticket/list')}>Cancel</button>
      </div>
        {/* <button type="submit" className="submits">Create</button>
        <button type="button"  className="cancels" onClick={() => navigate('/ticket/list')}>Cancel</button> */}
      </form>
    </div>
  );
};

export default AddChildTicketForm;
