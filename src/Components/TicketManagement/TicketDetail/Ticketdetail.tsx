import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ticketService from "../TicketManagement.service";
import type { Ticket } from "../../../Model/ticket.model";
import "./TicketDetail.scss";
import { fetchUsers, type User } from "../../UserManagement/UserMangement.service";
import { getAllSprints } from "../../SprintManagement/SprintMangement.service";
import type { SprintFormData } from "../../../Model/sprint.model";
import { teamService } from "../../TeamManagement/TeamManagement.service";
import type { TeamFormInputs } from "../../../Model/team.model";
import { getUserInfo } from "../../../Pages/LoginPage/login.service";


const ticketTypes = ["Bug", "Task", "Story", "Feature", "Epic"];
const priorities = ["Low", "Medium", "High", "Critical"];
const statuses = ["Open", "In Progress", "Closed"];

type EditableTicketField =
  | "title"
  | "description"
  | "type"
  | "priority"
  | "status"
  | "sprint"
  | "startdate"
  | "enddate"
  | "comments"
  |"teamname"
  | "ownedby"
  | "reportingmanager";

type EditableField =
  | {
      parent: EditableTicketField;   
      childId?: undefined;
      childField?: undefined;
    }
  | {
      childId: number;               
      childField: EditableTicketField;
      parent?: undefined;
    };



const TicketDetail = () => {

  const { id } = useParams();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [editing, setEditing] = useState<EditableField | null>(null);
  const [editValue, setEditValue] = useState<string>("");

  const [userList, setUserList] = useState<User[]>([]);
  const [sprints, setSprints] = useState<SprintFormData[]>([]);

  // parent file states
  const [newAttachments, setNewAttachments] = useState<File[]>([]);
  const [removedAttachments, setRemovedAttachments] = useState<string[]>([]);
const [teams, setTeams] = useState<TeamFormInputs[]>([]);
const [childNewFiles, setChildNewFiles] = useState<{ [key: string]: File[] }>({});
const [childRemovedFiles, setChildRemovedFiles] = useState<{ [key: string]: string[] }>({});
  useEffect(() => {
    fetchUsers().then(setUserList).catch(console.error);
  }, []);

    const user = getUserInfo(); 
const canEdit = React.useMemo(() => {
  if (!ticket || !user) return false;
  if (user.role === "Admin") return true;

  const team = teams.find(
    t => t.teamName?.trim().toLowerCase() === ticket.teamname?.trim().toLowerCase()
  );

  if (!team) {
    console.log("Ticket team not found in teams list:", ticket.teamname);
    return false;
  }

  console.log("Team users full objects:", team.users);
  console.log("Current user:", user);

const isMember = team.users?.some(u => u.userId === user.userId || u.username === user.username);

  console.log("Is member?", isMember);

  return !!isMember;
}, [ticket, teams, user]);


const canEditChild = (child: Ticket) => {
  if (!child || !user) return false;
  if (user.role === "Admin") return true;

  const teamNameToCheck = child.teamname || ticket?.teamname;
  if (!teamNameToCheck) return false;

  const team = teams.find(
    t => t.teamName?.trim().toLowerCase() === teamNameToCheck?.trim().toLowerCase()
  );

  if (!team) return false;

  console.log(`Team members for child ticket ${child.id}:`, team.users.map(u => u.username));
  console.log("Current user:", user.username, user.userId);

  const isMember = team.users?.some(u => Number(u.userId) === Number(user.userId));
  console.log("Is member?", isMember);

  return !!isMember;
};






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
  teamname:"",
  ownedby: "",
  reportingmanager: "",
  attachments: [], 
});
  // fetch sprints

  useEffect(() => {
    const loadTeams = async () => {
      try {
        const data = await teamService.getAllTeams();
        setTeams(data);
      } catch (error) {
        console.error('Failed to load teams:', error);
      }
    };
    loadTeams();
  }, []);







  useEffect(() => {
    getAllSprints().then(setSprints).catch(console.error);
  }, []);


useEffect(() => {
  if (!id) return; 
  const ticketId = Number(id);
  if (isNaN(ticketId)) {
    console.error("Invalid ticket id:", id);
    return;
  }
  ticketService.getParentwithchildTicket(ticketId)
    .then(setTicket)
    .catch(console.error);
}, [id])
  /** ------------ Editing Handlers ------------ **/
  const startEditingParent = (field: EditableTicketField) => {
    if (!ticket) return;
    setEditing({ parent: field });
    setEditValue((ticket as any)[field] ?? "");
  };

  const startEditingChild = (childId: number, field: EditableTicketField) => {
    if (!ticket) return;
    const child = ticket.childTickets?.find((c) => c.id === childId);
    if (!child) return;
    setEditing({ childId, childField: field });
    setEditValue(child[field] ?? "");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setEditValue(e.target.value);
  };

  /** ------------ Parent File Handling ------------ **/
const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const files = e.target.files;
  if (!files) return;
  setNewAttachments((prev) => [...prev, ...[...files]]);
};
const formatDate = (dateStr: string | Date) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

  const removeNewAttachment = (index: number) => {
    setNewAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingAttachment = (filePath: string) => {
    setRemovedAttachments((prev) => [...prev, filePath]);
  };

  /** ------------ Child File Handling ------------ **/
const handleChildAttachmentChange = (childId: number, files: FileList | null) => {
  if (!files) return;

  const newFilesArray = Array.from(files); 

  setChildNewFiles((prev) => ({
    ...prev,
    [childId]: [...(prev[childId] || []), ...newFilesArray],
  }));
};


// Remove new child attachment
const handleRemoveChildAttachment = (childId: number, index: number) => {
  const key = childId.toString();
  setChildNewFiles((prev) => ({
    ...prev,
    [key]: (prev[key] || []).filter((_, i) => i !== index),
  }));
};

// Remove existing child attachment
const removeChildExistingAttachment = (childId: number, filePath: string) => {
  const key = childId.toString();
  setChildRemovedFiles((prev) => ({
    ...prev,
    [key]: [...(prev[key] || []), filePath],
  }));
};
  /** ------------ Save ------------ **/
  const saveParentUpdate = async () => {
    if (!ticket || !editing?.parent) return;

    const updatedData: Partial<Ticket> = {
      ...ticket,
      [editing.parent]: editValue,
    };

    const keptAttachments = (ticket.attachments || []).filter(
      (att) => typeof att === "string" && !removedAttachments.includes(att)
    ) as string[];

    try {
      const formData = new FormData();
      Object.entries(updatedData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string);
        }
      });

      keptAttachments.forEach((att) => formData.append("existingAttachments", att));
      newAttachments.forEach((file) => formData.append("attachments", file));

      const updated = await ticketService.updateTicket(ticket.id as number, formData);
setTicket({
  ...updated,
  childTickets: ticket.childTickets,
});
      cancelEdit();
    } catch (err) {
      console.error("Error updating parent ticket:", err);
    }
  };

const saveChildUpdate = async () => {
  console.log("saveChildUpdate called");
  if (!ticket || !editing?.childId) {
    console.log("No ticket or no editing childId:", ticket, editing);
    return;
  }

  const childId = Number(editing.childId);
  console.log("childId:", childId);

  if (isNaN(childId)) {
    console.error("Cannot save child ticket: invalid ID", editing.childId);
    return;
  }

  const child = ticket.childTickets?.find((c) => c.id === childId);
  console.log("Found child:", child);
  if (!child) return;

  const updatedChild: Partial<Ticket> = {
    ...child,
    ...(editing.childField ? { [editing.childField]: editValue } : {}),
  };
  console.log("updatedChild data:", updatedChild);

  const keptAttachments = (child.attachments || []).filter(
    (att) => typeof att === "string" && !(childRemovedFiles[childId] || []).includes(att)
  );
  console.log("keptAttachments:", keptAttachments);

  try {
    const formData = new FormData();

    Object.entries(updatedChild).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        console.log(`Appending field to FormData: ${key} =`, value);
        formData.append(key, value as string);
      }
    });

    keptAttachments.forEach((att) => {
      console.log("Appending existing attachment:", att);
      formData.append("existingAttachments", att);
    });

    (childNewFiles[childId] || []).forEach((file) => {
      console.log("Appending new attachment file:", file);
      formData.append("attachments", file);
    });

    console.log("FormData ready to send:", formData);

    const updated = await ticketService.updateChildTicket(childId, formData);
    console.log("Updated child returned from API:", updated);

    setTicket((prev) => ({
      ...prev!,
      childTickets: prev!.childTickets!.map((c) => (c.id === updated.id ? updated : c)),
    }));

    console.log("Ticket state updated");

    // Clear child file states
    setChildNewFiles((prev) => ({ ...prev, [childId]: [] }));
    setChildRemovedFiles((prev) => ({ ...prev, [childId]: [] }));

    console.log("Child file states cleared");

    cancelEdit();
    console.log("Edit canceled");
  } catch (err) {
    console.error("Error updating child ticket:", err);
  }
};


  const cancelEdit = () => {
    setEditing(null);
    setRemovedAttachments([]);
    setNewAttachments([]);
    setChildNewFiles({});
    setChildRemovedFiles({});
  };

  /** ------------ Render Helpers ------------ **/
const renderEditableField = (
  label: string,
  value: string | null | undefined,
  fieldKey: EditableTicketField,
  isSelect = false,
  options?: string[],
  isDate = false
) => {

  if (!canEdit) {
    return <span>{value || "N/A"}</span>;
  }

  const isEditing = editing?.parent === fieldKey;

  if (isEditing) {
    if (isSelect && options) {
      return (
        <select value={editValue} onChange={handleInputChange} autoFocus>
          {options.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
      );
    }
    if (isDate) return <input type="date" value={editValue} onChange={handleInputChange} autoFocus />;
    if (fieldKey === "description" || fieldKey === "comments")
      return <textarea value={editValue} onChange={handleInputChange} autoFocus rows={4} />;
    return <input type="text" value={editValue} onChange={handleInputChange} autoFocus />;
  }

  return (
    <span className="editable-field" onClick={() => canEdit && startEditingParent(fieldKey)}>
      {value || "N/A"}
    </span>
  );
};


const renderChildField = (
  child: Ticket,
  fieldKey: EditableTicketField,
  isSelect = false,
  options?: string[],
  isDate = false
) => {

  if (!canEditChild(child)) {
    return <span>{child[fieldKey] ?? "N/A"}</span>;
  }

  const isEditing = editing?.childId === child.id && editing?.childField === fieldKey;
  const value = child[fieldKey] ?? "";

  if (isEditing) {
    if (isSelect && options) {
      return (
        <select value={editValue} onChange={handleInputChange} autoFocus>
          {options.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
      );
    }
    if (isDate) return <input type="date" value={editValue} onChange={handleInputChange} autoFocus />;
    if (fieldKey === "description" || fieldKey === "comments")
      return <textarea value={editValue} onChange={handleInputChange} autoFocus rows={4} />;
    return <input type="text" value={editValue} onChange={handleInputChange} autoFocus />;
  }

  return (
    <span className="editable-field" onClick={() => canEditChild(child) && startEditingChild(child.id as number, fieldKey)}>
      {value || "N/A"}
    </span>
  );
};


  if (!ticket) return <p>Loading ticket details...</p>;

  return (

    
    <div className="ticket-detail">

      <h2>Ticket Information #{ticket.id}</h2>
      <label>Title: </label>
      
      {renderEditableField("Title", ticket.title, "title")}

      <div className="badges">
        <label>Status:</label>
<span className={`badge status ${ticket.status.toLowerCase().replace(" ", "-")}`}>
  {renderEditableField("Status", ticket.status, "status", true, statuses)}
</span>

        <label>Priority:</label>
        {renderEditableField("Priority", ticket.priority, "priority", true, priorities)}
        <label>Type:</label>
        {renderEditableField("Type", ticket.type, "type", true, ticketTypes)}
      </div>

      <div className="ticket-body">
        <p><strong>Description:</strong> {renderEditableField("Description", ticket.description, "description")}</p>
     <p>
  <strong>Sprint:</strong>{" "}
  {(() => {
    const isEditing = editing?.parent === "sprint";
    if (isEditing) {
      return (
      <select value={editValue} onChange={handleInputChange} autoFocus>
  {sprints.map((s) => (
    <option key={s.id} value={s.id}>
      {s.sprintname}
    </option>
  ))}
</select>

      );
    }
    // show sprint name from id
    const sprintName = sprints.find((s) => String(s.id) === String(ticket.sprint))?.sprintname ?? "";
    return (
      <span className="editable-field" onClick={() => startEditingParent("sprint")}>
        {sprintName || "N/A"}
      </span>
    );
  })()}
</p>

      <p>
  <strong>Start Date:</strong> {renderEditableField("Start Date", formatDate(ticket.startdate), "startdate", false, [], true)}
</p>


<p>
  <strong>End Date:</strong> {renderEditableField("End Date", formatDate(ticket.enddate), "enddate", false, [], true)}
</p>


<p>
  <strong>Team:</strong>{" "}
  {(() => {
    if (!canEdit) {
      return <span>{ticket.teamname || "N/A"}</span>;
    }

    const isEditing = editing?.parent === "teamname";
    if (isEditing) {
      return (
        <select value={editValue || ""} onChange={handleInputChange} autoFocus>
          <option value="">--select team--</option>
          {teams.map((team) => (
            <option key={team.id} value={team.teamName}>
              {team.teamName}
            </option>
          ))}
        </select>
      );
    }

    return (
      <span
        className={`editable-field ${ticket.teamname ? "" : "disabled"}`}
        onClick={() => startEditingParent("teamname")}
      >
        {ticket.teamname || "N/A"}
      </span>
    );
  })()}
</p>






        <p><strong>Reporting Manager:</strong>{" "}
          {renderEditableField("Reporting Manager", ticket.reportingmanager, "reportingmanager", true, userList.filter((u) => typeof u.role !== "string" && u.role?.id === 1).map((u) => u.username))}
        </p>
        <p><strong>Owned By:</strong>{" "}
          {renderEditableField("Owned By", ticket.ownedby, "ownedby", true, userList.map((u) => u.username))}
        </p>
        <p><strong>Comments:</strong> {renderEditableField("Comments", ticket.comments, "comments")}</p>

     <div className="attachments-container">
  {canEdit && (
  <input
    className="attch-input"
    type="file"
    multiple
    onChange={(e) => {
      const files = e.target.files;
      if (!files) return;

      setNewAttachments((prev) => [...prev, ...Array.from(files)]);
      setEditing({ parent: "attachments" as EditableTicketField });

      setTimeout(() => saveParentUpdate(), 100);
    }}
  />
)}


  {((ticket.attachments || [])?.filter(att => typeof att === "string" && !removedAttachments.includes(att)) || [])
    .concat(newAttachments) 
    .map((fileOrName, idx) => {
      const fileName = typeof fileOrName === "string" ? fileOrName.split("/").pop() : fileOrName.name;
      const fileUrl = typeof fileOrName === "string" ? `http://localhost:5000/uploads/${fileOrName}` : "#";

      return (
        <div className="attach-item-outerbox" key={idx}>
          <div className="attachment-item">
            <div className="file-details">
              <div className="file-name">{fileName}</div>
            </div>
           
           <div className="file-actions">
  {typeof fileOrName === "string" && (
    <a href={`http://localhost:5000/uploads/${fileOrName}`} target="_blank" rel="noopener noreferrer">
      ⬇
    </a>
  )}
  <button
    onClick={async () => {
      try {
        if (typeof fileOrName === "string") {
          // Call backend API to delete the attachment
          await ticketService.deleteAttachment(Number(ticket?.id), fileOrName);

          // Update local state after deletion
          setTicket((prev) => prev && {
            ...prev,
            attachments: prev.attachments?.filter((att) => att !== fileOrName),
          });
        } else {
          // If it's a newly added file not yet uploaded, just remove locally
          setNewAttachments((prev) => prev.filter((_, i) => i !== idx - (ticket.attachments?.length || 0)));
        }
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
    })}
  {(!ticket.attachments?.length && !newAttachments.length) && <div className="no-attachments">No attachments</div>}
</div>



{canEdit && (editing?.parent || newAttachments.length > 0 || removedAttachments.length > 0) && (
  <div className="edit-actions">
    <button onClick={saveParentUpdate}>Save</button>
    <button onClick={cancelEdit}>Cancel</button>
  </div>
)}



      </div>

      <span className="title">Sub Task</span>
      <table className="child-ticket-table">
        <thead>
          <tr>
            <th>Title</th><th>Type</th><th>Status</th><th>Priority</th><th>Sprint</th><th>Start</th><th>End</th><th>Team</th><th>Description</th><th>Reporting Manager</th><th>Owned By</th><th>Comments</th><th>Attachments</th>
          </tr>
        </thead>
        <tbody>
          {ticket.childTickets?.map((child) => (
            <tr key={child.id}>
              <td>{renderChildField(child, "title")}</td>
              <td>{renderChildField(child, "type", true, ticketTypes)}</td>
               <td>{renderChildField(child, "status", true, statuses)}</td>
             {/* <td>
  <span className={`badge status ${child.status.toLowerCase().replace(" ", "-")}`}>
    {renderChildField(child, "status", true, statuses)}
  </span>
</td> */}

              <td>{renderChildField(child, "priority", true, priorities)}</td>
              <td>{renderChildField(child, "sprint", true, sprints.map((s) => s.sprintname))}</td>
             <td>
  {renderChildField(
    { ...child, startdate: formatDate(child.startdate) }, 
    "startdate", 
    false, 
    [], 
    true
  )}
</td>
<td>
  {renderChildField(
    { ...child, enddate: formatDate(child.enddate) }, 
    "enddate", 
    false, 
    [], 
    true
  )}
</td>
              <td>{renderChildField(child, "description")}</td>
              <td>{renderChildField(child, "reportingmanager", true,  userList.filter((u) => typeof u.role !== "string" && u.role?.id === 1).map((u) => u.username))}</td>
              <td>{renderChildField(child, "ownedby", true, userList.map((u) => u.username))}</td>
              <td>{renderChildField(child, "comments")}</td>
<td>
  {child.id !== undefined && (
    <>
      <div className="attachments-container">
        {(
          (child.attachments || []).filter(
            (f) => !(childRemovedFiles[Number(child.id)]?.includes(f as string))
          ).concat(childNewFiles[Number(child.id)] || [])
        ).map((fileOrName, idx) => {
          const fileName =
            typeof fileOrName === "string" ? fileOrName.split("/").pop() : fileOrName.name;
          const fileUrl =
            typeof fileOrName === "string"
              ? `http://localhost:5000/uploads/${fileOrName}`
              : "#";

          return (
            <div className="attach-item-outerbox" key={idx}>
              <div className="attachment-item">
                <div className="file-details">
                  <div className="file-name">{fileName}</div>
                </div>
                <div className="file-actions">
                  {typeof fileOrName === "string" && (
                    <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                      ⬇
                    </a>
                  )}
                  <button
                    onClick={async () => {
                      try {
                        if (typeof fileOrName === "string") {
                          await ticketService.deleteAttachmentChilfile(Number(child.id), fileOrName);
                          setTicket((prev) =>
                            prev && {
                              ...prev,
                              childTickets: prev.childTickets?.map((c) =>
                                c.id === child.id
                                  ? {
                                      ...c,
                                      attachments: c.attachments?.filter(
                                        (att) => att !== fileOrName
                                      ),
                                    }
                                  : c
                              ),
                            }
                          );
                        } else {
                          setChildNewFiles((prev) => ({
                            ...prev,
                            [Number(child.id)]: (prev[Number(child.id)] || []).filter(
                              (_, i) => i !== idx - (child.attachments?.length || 0)
                            ),
                          }));
                        }
                      } catch (err) {
                        console.error("Failed to delete child attachment", err);
                      }
                    }}
                  >
                    🗑
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {(!child.attachments?.length && !(childNewFiles[Number(child.id)]?.length)) && (
          <div className="no-attachments">No attachments</div>
        )}
      </div>
{canEditChild(child) && (
  <input
    key={`file-input-${child.id}`}
    type="file"
    multiple
    onChange={(e) => {
      if (child.id !== undefined && e.target.files) {
        handleChildAttachmentChange(Number(child.id), e.target.files);
        setEditing({ childId: Number(child.id), childField: "attachments" as EditableTicketField });
        setTimeout(() => saveChildUpdate(), 100);
      }
    }}
  />
)}

    </>
  )}
</td>







            </tr>
          ))}
        </tbody>
      </table>

{canEdit && (
  editing?.childId ||
  Object.keys(childNewFiles).some(id => (childNewFiles[Number(id)] || []).length > 0) ||
  Object.keys(childRemovedFiles).some(id => (childRemovedFiles[Number(id)] || []).length > 0)
) ? (
  <div className="edit-actions">
    <button onClick={saveChildUpdate}>Save</button>
    <button onClick={cancelEdit}>Cancel</button>
  </div>
) : null}

{!canEdit && (
  <div className="full-screen-popup">
    <div className="popup-content">
      ⚠️ You are not allowed to edit this ticket. Only team members of <b>{ticket.teamname}</b> can edit.
    </div>
  </div>
)}


    </div>
  );
};

export default TicketDetail;
