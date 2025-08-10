import {
  FaCheckCircle,
  FaEllipsisH,
  FaLink,
  FaPaperclip,
  FaPlus,
} from "react-icons/fa";
import "./Addeditform.scss";
import { useEffect, useState, useRef } from "react";
import { getAllSprints } from "../SprintManagement/SprintMangement.service";
import type { SprintFormData } from "../../Model/sprint.model";

import Select from "react-select";
import { fetchUsers, type User } from "../UserManagement/UserMangement.service";
import FroalaEditor from "react-froala-wysiwyg";
import ticketService from "./TicketManagement.service";
import type { Ticket } from "../../Model/ticket.model";
import { useNavigate } from "react-router-dom";
import TaskBoard from "../TicketManagementdashboard.tsx/Ticketdashboard";

interface AssigneeOption {
  value: string | number;
  label: string;
  avatar: string;
}

const TicketEditModel = () => {
  const navigate = useNavigate();

  // States
  const [sprints, setSprints] = useState<SprintFormData[]>([]);
  const [assignees, setAssignees] = useState<AssigneeOption[]>([]);
  const [editField, setEditField] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [isEdited, setIsEdited] = useState(false);
  const [showTaskBoard, setShowTaskBoard] = useState(false);
  // Separate state for Link button image file
  const [linkFile, setLinkFile] = useState<File | null>(null);
  const linkFileInputRef = useRef<HTMLInputElement>(null);
interface TicketCardProps {
  ticket: Ticket;
}
  const todayDateString = new Date().toISOString().split("T")[0]; // e.g. "2025-08-08"

  const [formData, setFormData] = useState<Ticket>({
    title: "",
    description: "",
    type: "Task",
    priority: "Medium",
    status: "Open",
    sprint: "",
    reportingmanager: "",
    startdate: "",
    enddate: "",
    comments: "", // plain text only
    ownedby: "",
    attachment: "",
  });

  // Compute selectedAssignee from formData.ownedby (string)
  const selectedAssignee =
    assignees.find((a) => a.value === formData.ownedby) || assignees[0] || null;

  const placeholders: Record<string, string> = {
    title: "Add a title",
    type: "Choose type",
    priority: "Choose priority",
    status: "Select status",
    sprint: "Select sprint",
    startdate: "Select start date",
    enddate: "Select end date",
    assignee: "Assign user",
    description: "Add a description",
    comments: "Add a comment",
    reportingmanager: "Add reporting manager",
  };

  // Strip HTML for preview and safe display
  const stripHTML = (html: string): string => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  // Drag/drop file handlers
  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.length) {
      setFile(e.dataTransfer.files[0]);
      setIsDirty(true);
    }
  };

  const handleCreateChildClick = (parentId: number) => {
    navigate(`/childticket/add/${parentId}`);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => setDragActive(false);

  const handleDropzoneClick = () => fileInputRef.current?.click();

  // Fetch sprints on mount
  useEffect(() => {
    getAllSprints().then(setSprints).catch(console.error);
  }, []);

  // Fetch users and set default assignee to "Unassigned"
  useEffect(() => {
    fetchUsers()
      .then((data: User[]) => {
        const options: AssigneeOption[] = [
          {
            value: "unassigned",
            label: "Unassigned",
            avatar: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          },
          ...data.map((u) => ({
            value: u.username,
            label: u.username,
            avatar:
              (u as any).avatarUrl ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          })),
        ];
        setAssignees(options);

        // Set default ownedby to 'unassigned' if empty
        setFormData((prev) => ({
          ...prev,
          ownedby: prev.ownedby || "unassigned",
        }));
      })
      .catch(console.error);
  }, []);

  // React-select custom option with avatar
  const OptionWithAvatar = (props: any) => {
    const { innerProps, data } = props;
    return (
      <div {...innerProps} style={{ display: "flex", alignItems: "center" }}>
        <img
          src={data.avatar}
          alt=""
          style={{ width: 24, height: 24, borderRadius: "50%", marginRight: 8 }}
        />
        {data.label}
      </div>
    );
  };

  // React-select custom single value with avatar
  const SingleValueWithAvatar = (props: any) => {
    const { data } = props;
    return (
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={data.avatar}
          alt=""
          style={{ width: 24, height: 24, borderRadius: "50%", marginRight: 8 }}
        />
        {data.label}
      </div>
    );
  };

  // Handle any field change in the formData
  const handleFieldChange = (field: keyof Ticket, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  // Handle submit/save
  const handleSubmit = async () => {
          !isDirty 
    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([k, v]) => {
        if (k === "description" || k === "comments") {
          payload.append(k, stripHTML(v as string));
        } else if (k === "ownedby" && v) {
          payload.append(k, v.toString());
        } else {
          payload.append(k, v as string);
        }
      });

      if (file) payload.append("attachment", file);

      // If you want to send linkFile as well, add here:
      if (linkFile) payload.append("linkAttachment", linkFile);

      await ticketService.createTicket(payload);
      alert("Ticket saved!");
      setIsDirty(false);
    } catch (error) {
      console.error(error);
      alert("Failed to save ticket");
    }
  };

  // Handle form input change for text inputs & textareas
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name in formData) {
      handleFieldChange(name as keyof Ticket, value);
      setIsEdited(true);
    }
  };

  // Handle image file selected for the Link button
  const handleLinkFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    if (selectedFile) {
      setLinkFile(selectedFile);
      setIsDirty(true);
    }
  };

  // Trigger hidden file input click for Link button
  const handleLinkButtonClick = () => {
    linkFileInputRef.current?.click();
  };

  return (
    <div className="ticket-modal">
      {/* HEADER */}
      <div className="ticket-modal-header">
        <span className="epic-tag">Epic</span>

        <div className="action-buttons">
          <button>
            <FaPaperclip /> Attach
          </button>
          <button onClick={() => handleCreateChildClick(Number(formData.id))}>
            <FaPlus /> Add Child
          </button>


      <button onClick={handleLinkButtonClick}>
        {linkFile ? (
          <img
            src="/assets/green-tick.png"
            alt="Linked"
            style={{ width: 20, height: 20 }}
          />
        ) : (
          <FaLink />
        )}{" "}
        Link
      </button>
       {showTaskBoard && <TaskBoard />}


          <button>
            <FaEllipsisH />
          </button>

          {/* Hidden file input for Link button */}
          <input
            type="file"
            accept="image/*"
            ref={linkFileInputRef}
            style={{ display: "none" }}
            onChange={handleLinkFileChange}
          />
        </div>
      </div>

      <div className="ticket-modal-content">
        {/* LEFT */}
        <div className="left-panel">
          <div className="form-group" onClick={() => setEditField("title")}>
            <label htmlFor="title" >
              Title
            </label>
            {editField === "title" ? (
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                onBlur={() => setEditField(null)}
                autoFocus
              />
            ) : (
              <div  className={
                  formData.description ? "filled-text" : "placeholder-text"
                }>
                {formData.title || placeholders.title}
              </div>
            )}
          </div>

          <div onClick={() => setEditField("description")}>
            <label>Description</label>
            {editField === "description" ? (
              <FroalaEditor
                model={formData.description}
                onModelChange={(c: string) => handleFieldChange("description", c)}
              />
            ) : (
              <div
                className={
                  formData.description ? "filled-text" : "placeholder-text"
                }
              >
                {stripHTML(formData.description) || placeholders.description}
              </div>
            )}
          </div>

          <div onClick={() => setEditField("comments")}>
            <label>Comments</label>
            {editField === "comments" ? (
              <FroalaEditor
                model={formData.comments}
                onModelChange={(c: string) => handleFieldChange("comments", c)}
              />
            ) : (
              <div
                className={formData.comments ? "filled-text" : "placeholder-text"}
              >
                {stripHTML(formData.comments) || placeholders.comments}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="right-panel">
          <strong>Details</strong>

          {/* STATUS */}
          <p onClick={() => setEditField("status")}>
            <strong>Status:</strong>
            {editField === "status" ? (
              <select
                value={formData.status}
                onChange={(e) => handleFieldChange("status", e.target.value)}
                onBlur={() => setEditField(null)}
                autoFocus
              >
                <option value="">--Select--</option>
                <option>Open</option>
                <option>In Progress</option>
                <option>Closed</option>
              </select>
            ) : (
              <span>{formData.status || "Not Set"}</span>
            )}
          </p>

          {/* TYPE */}
          <p onClick={() => setEditField("type")}>
            <strong>Type:</strong>
            {editField === "type" ? (
              <select
                value={formData.type}
                onChange={(e) => handleFieldChange("type", e.target.value)}
                onBlur={() => setEditField(null)}
                autoFocus
              >
                <option value="">--Select--</option>
                <option>Task</option>
                <option>Bug</option>
                <option>Story</option>
                <option>Feature</option>
                <option>Epic</option>
              </select>
            ) : (
              <span>{formData.type || "Not Set"}</span>
            )}
          </p>

          {/* PRIORITY */}
          <p onClick={() => setEditField("priority")}>
            <strong>Priority:</strong>
            {editField === "priority" ? (
              <select
                value={formData.priority}
                onChange={(e) => handleFieldChange("priority", e.target.value)}
                onBlur={() => setEditField(null)}
                autoFocus
              >
                <option value="">--Select--</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            ) : (
              <span>{formData.priority || "Not Set"}</span>
            )}
          </p>

          {/* SPRINT */}
          <p onClick={() => setEditField("sprint")}>
            <strong>Sprint:</strong>
            {editField === "sprint" ? (
              <select
                value={formData.sprint}
                onChange={(e) => handleFieldChange("sprint", e.target.value)}
                onBlur={() => setEditField(null)}
                autoFocus
              >
                <option value="">--Select--</option>
                {sprints.map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    {s.sprintname}
                  </option>
                ))}
              </select>
            ) : (
              <span>
                {sprints.find((sp) => String(sp.id) === String(formData.sprint))
                  ?.sprintname || "Not Set"}
              </span>
            )}
          </p>

          {/* DATES */}
          <p onClick={() => setEditField("startdate")}>
            <strong>Start Date:</strong>
            {editField === "startdate" ? (
              <input
                type="date"
                value={formData.startdate || ""}
                onChange={(e) => handleFieldChange("startdate", e.target.value)}
                onBlur={() => setEditField(null)}
                autoFocus
              />
            ) : (
              <span>{formData.startdate || "Not Set"}</span>
            )}
          </p>

          <p onClick={() => setEditField("enddate")}>
            <strong>End Date:</strong>
            {editField === "enddate" ? (
              <input
                type="date"
                value={formData.enddate || ""}
                onChange={(e) => handleFieldChange("enddate", e.target.value)}
                onBlur={() => setEditField(null)}
                autoFocus
              />
            ) : (
              <span>{formData.enddate || "Not Set"}</span>
            )}
          </p>

          {/* REPORTING MANAGER */}
          <div className="form-group" onClick={() => setEditField("reportingmanager")}>
            <label htmlFor="reportingmanager" className="reportingmanager">
              Reporting Manager
            </label>
            {editField === "reportingmanager" ? (
              <input
                type="text"
                id="reportingmanager"
                name="reportingmanager"
                value={formData.reportingmanager}
                onChange={handleChange}
                onBlur={() => setEditField(null)}
                autoFocus
              />
            ) : (
              <span className="reportingmanager">
                {formData.reportingmanager || placeholders.reportingmanager}
              </span>
            )}
          </div>

          {/* ASSIGNEE */}
          <div style={{ width: 250 }} onClick={() => setEditField("assignee")}>
            <strong>Assignee:</strong>
            {editField === "assignee" ? (
              <Select
                options={assignees}
                value={selectedAssignee}
                onChange={(val) =>
                  handleFieldChange("ownedby", val?.value || "unassigned")
                }
                components={{ Option: OptionWithAvatar, SingleValue: SingleValueWithAvatar }}
                isSearchable
                autoFocus
                onBlur={() => setEditField(null)}
              />
            ) : (
              <span>{selectedAssignee?.label || "Unassigned"}</span>
            )}
          </div>

          {/* FILE UPLOAD */}
          <label>Attachment</label>
          <div
            className={`dropzone ${dragActive ? "drag-active" : ""}`}
            onClick={handleDropzoneClick}
            onDrop={handleFileDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            {file ? <p>{file.name}</p> : <p>Drag & drop or click to select</p>}
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              style={{ display: "none" }}
            />
          </div>

          {/* SAVE BUTTON */}
          {isDirty && (
            <button className="submit" onClick={handleSubmit}>
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketEditModel;
