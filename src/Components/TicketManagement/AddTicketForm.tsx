import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddTicketForm.scss";
import ticketService from "./TicketManagement.service";
import type { Ticket } from "../../Model/ticket.model";

// Froala Editor imports
import "froala-editor/js/plugins.pkgd.min.js";
import "froala-editor/css/froala_editor.pkgd.min.css";
import "froala-editor/css/froala_style.min.css";
import "font-awesome/css/font-awesome.css";
import FroalaEditor from "react-froala-wysiwyg";
import { getAllSprints } from "../SprintManagement/SprintMangement.service";
import type { SprintFormData } from "../../Model/sprint.model";
import { useNotification } from "../../Context/NotificationContext";
import { socket } from "../../socket";


import { fetchUsers, type User } from "../UserManagement/UserMangement.service";

const ticketTypes = ["Bug", "Task", "Story", "Feature", "Epic"];
const priorities = ["Low", "Medium", "High", "Critical"];
const statuses = ["Open", "In Progress", "Closed"];

const AddTicketForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Ticket>({
    title: "",
    description: "",
    type: "Task",
    priority: "Medium",
    status: "Open",
    sprint: "",
    reportingmanager:"",
    startdate: "",
    enddate: "",
    comments: "", // plain text only
    ownedby: "",
    attachments: [],
  });
  const [files, setFiles] = useState<File[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
const [sprints, setSprints] = useState<SprintFormData[]>([]);
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };
const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  if (e.target.files && e.target.files.length > 0) {
    const selectedFiles = Array.from(e.target.files); // Convert FileList to File[]
    setFiles((prev) => [...prev, ...selectedFiles]);
  }
};

  const stripHTML = (html: string): string => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  // const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
  //   e.preventDefault();
  //   setDragActive(true);
  // };

  // const handleDragLeave = () => {
  //   setDragActive(false);
  // };

  // const handleDropzoneClick = () => {
  //   fileInputRef.current?.click();
  // };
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

const { addNotification } = useNotification();
 useEffect(() => {
    socket.on("ticket:created", (ticket) => {
      console.log("WebSocket received:", ticket);

      addNotification({
        id: Date.now(),
        name: "ticket",
        message: `New ticket "${ticket.title}" assigned to ${ticket.ownedby}`,
        time: new Date().toLocaleTimeString(),
        avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png",
      });
    });

    return () => {
      socket.off("ticket:created"); // cleanup listener
    };
  }, [addNotification]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formPayload = new FormData();
      formPayload.append("title", formData.title);
      formPayload.append("description", stripHTML(formData.description));
      formPayload.append("type", formData.type);
      formPayload.append("priority", formData.priority);
      formPayload.append("status", formData.status);
      formPayload.append("sprint", formData.sprint);
      formPayload.append("startdate", formData.startdate);
      formPayload.append("reportingmanager", formData.reportingmanager);
      formPayload.append("enddate", formData.enddate);
      formPayload.append("comments", stripHTML(formData.comments));
      formPayload.append("ownedby", formData.ownedby);

      if (files.length > 0) {
        files.forEach((file) => {
          formPayload.append("attachments", file); // match backend field name
        });
      }

      await ticketService.createTicket(formPayload);

      // Optional: show immediate notification via API response
      // addNotification({
      //   id: Date.now(),
      //   name: "ticket",
      //   message: `New ticket "${formData.title}" assigned to ${formData.ownedby}`,
      //   time: new Date().toLocaleTimeString(),
      //   avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png",
      // });

      alert("Ticket created successfully!");
      navigate("/ticket/list");
    } catch (err) {
      console.error(err);
      alert("Failed to create ticket.");
    }
  };



  return (
    <div className="add-ticket-form">
      <h3>Create New Ticket</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input name="title" value={formData.title} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Description(styled text will be stripped)</label>
          {/* <textarea name="description" value={formData.description} onChange={handleChange} required /> */}
 <FroalaEditor
  tag="textarea"
  model={formData.description}
  onModelChange={(content: any) =>
    setFormData((prev) => ({
      ...prev,
      description: content, 
    }))
  }
/>


     
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Type</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              {ticketTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select name="priority" value={formData.priority} onChange={handleChange}>
              {priorities.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              {statuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Sprint</label>
          <select name="sprint" value={formData.sprint} onChange={handleChange} required>
  <option value="">-- Select Sprint --</option>
  {sprints.map((sprint) => (
    <option key={sprint.id} value={sprint.id}>
      {sprint.sprintname}
    </option>
  ))}
</select>

          </div>
          <div className="form-group">
            <label>Start Date</label>
            <input type="date" name="startdate" value={formData.startdate} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>End Date</label>
            <input type="date" name="enddate" value={formData.enddate} onChange={handleChange} required />
          </div>
        </div>
 <div className="form-group">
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

        </div>
        <div className="form-group">
          <label>Comments (styled text will be stripped)</label>
          <FroalaEditor
            tag="textarea"
            model={formData.comments}
            onModelChange={(content: any) =>
              setFormData((prev) => ({
                ...prev,
                comments: (content), // plain text only
              }))
            }
          />
        </div>

        <div className="form-group">
          <label>Assignee</label>
          {/* <input name="ownedby" value={formData.ownedby} onChange={handleChange} required /> */}

          <select name="ownedby" value={formData.ownedby} onChange={handleChange}>
            <option>--select Assignee--</option>
            {user.map((user)=>(
              <option key={user.userId}>{user.username}
                </option>
            ))}

          </select>
        </div>

        {/* Drag and Drop File Upload */}
        <label>Attachment</label>
         <div
        className={`dropzone ${dragActive ? "drag-active" : ""}`}
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleFileDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
      >
        {files.length > 0
          ? files.map((f) => <p key={f.name}>{f.name}</p>)
          : <p>Drag & drop attachments here or click to select</p>}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple
          style={{ display: "none" }}
        />
      </div>

        <div className="form-actions">
          <button type="submit" className="submit">Create Ticket</button>
          <button type="button" className="cancel" onClick={() => navigate("/ticket/list")}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default AddTicketForm;
