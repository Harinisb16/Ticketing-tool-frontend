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
    attachment: "",
  });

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

  const stripHTML = (html: string): string => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDropzoneClick = () => {
    fileInputRef.current?.click();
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

const { addNotification } = useNotification();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formPayload = new FormData();
      formPayload.append("title", formData.title);
     formPayload.append("description", stripHTML(formData.description)); // ✅ Only here

      formPayload.append("type", formData.type);
      formPayload.append("priority", formData.priority);
      formPayload.append("status", formData.status);
      formPayload.append("sprint", formData.sprint);
      formPayload.append("startdate", formData.startdate);
         formPayload.append("reportingmanager", formData.reportingmanager);
      formPayload.append("enddate", formData.enddate);
      formPayload.append("comments", stripHTML(formData.comments)); // plain text
      formPayload.append("ownedby", formData.ownedby);
      if (file) {
        formPayload.append("attachment", file);
      }

      await ticketService.createTicket(formPayload);
      addNotification({
  id: Date.now(), // or use uuid() if needed
  name: "ticket",
  message: `New ticket "${formData.title}" assigned to ${formData.ownedby}`,
  time: new Date().toLocaleTimeString(),
  avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png", // ticket icon or generic avatar
});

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
      description: content, // ✅ Keep HTML here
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
          <label>Repoting Manager</label>
          <textarea name="reportingmanager" value={formData.reportingmanager} onChange={handleChange} required />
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
          <label>Owned By</label>
          <input name="ownedby" value={formData.ownedby} onChange={handleChange} required />
        </div>

        {/* Drag and Drop File Upload */}
        <label>Attachment</label>
        <div
          className={`dropzone ${dragActive ? "drag-active" : ""}`}
          onClick={handleDropzoneClick}
          onDrop={handleFileDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          {file ? <p>{file.name}</p> : <p>Drag & drop attachment here or click to select</p>}
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => setFile(e.target.files?.[0] || null)}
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
