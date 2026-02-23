// src/Components/SprintManagement/CreateSprintForm.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSprint, getAllSprints } from "./SprintMangement.service";
import "./AddSprintForm.scss";
import type { SprintFormData } from "../../Model/sprint.model";
import type { Project } from "../../Model/project.model";
import { projectService } from "../ProjectManagement/ProjectMangement.service";
import type { TeamFormInputs } from "../../Model/team.model";
import { teamService } from "../TeamManagement/TeamManagement.service";

const CreateSprintForm = () => {
  const navigate = useNavigate();
  const [project,setProjects]=useState<Project[]>([]);
 const[teams,setTeam]=useState<TeamFormInputs[]>([]);
const [showConflictModal, setShowConflictModal] = useState(false);
const [conflictProjectId, setConflictProjectId] = useState<string | number | null>(null);
const [teamConflictWarning, setTeamConflictWarning] = useState<string | null>(null);

const [formData, setFormData] = useState<SprintFormData>({
  sprintname: "",
  project: "",
  startdate: "",
  enddate: "",
  team: "",
  status: "Planned",
  goal: "",
});

const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  setFormData(prev => ({
    ...prev,
    [name]: value,
  }));

  if (name === "sprintname" && sprintNameError) {
    setSprintNameError(null);
  }

  // Existing team conflict check code...
  if (name === "team") {
    const selectedTeam = value;
    const conflictingSprint = sprints.find(
      (s) => s.team === selectedTeam && s.project !== formData.project
    );

    if (conflictingSprint) {
      setTeamConflictWarning(` This team is already assigned to another project (ID: ${conflictingSprint.project}). If you proceed, this will override the previous assignment.`);
    } else {
      setTeamConflictWarning(null); // No conflict
    }
  }
};

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   try {
  //     await createSprint(formData);
  //     alert("Sprint created successfully!");
  //     navigate("/sprint/details")
  //   } catch (err) {
  //     console.error(err);
  //     alert("Failed to create sprint");
  //   }
  // };
  
const [pendingSubmission, setPendingSubmission] = useState(false);

// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   const existingAssignment = sprints.find(
//     (s) => s.team === formData.team && s.project !== formData.project
//   );

//   if (existingAssignment) {
//     setConflictProjectId(existingAssignment.project);
//     setShowConflictModal(true);
//     setPendingSubmission(true);
//     return;
//   }

//   await submitSprint();
// };

const [sprintNameError, setSprintNameError] = useState<string | null>(null);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // Check for sprint name uniqueness (case-insensitive)
  const sprintNameExists = sprints.some(
    (s) => s.sprintname.trim().toLowerCase() === formData.sprintname.trim().toLowerCase()
  );

  if (sprintNameExists) {
    setSprintNameError("This sprint name already exists. Please choose another.");
    return; // Stop submission
  } else {
    setSprintNameError(null);
  }

  // Existing conflict check for team assignment
  const existingAssignment = sprints.find(
    (s) => s.team === formData.team && s.project !== formData.project
  );

  if (existingAssignment) {
    setConflictProjectId(existingAssignment.project);
    setShowConflictModal(true);
    setPendingSubmission(true);
    return;
  }

  await submitSprint();
};




const handleConfirmOverwrite = async () => {
  setShowConflictModal(false);
  if (pendingSubmission) {
    await submitSprint();
    setPendingSubmission(false);
  }
};

const submitSprint = async () => {
  try {
    await createSprint(formData);
    alert("Sprint created successfully!");
    navigate("/sprint/details");
  } catch (err) {
    console.error(err);
    alert("Failed to create sprint");
  }
};


  const [sprints, setSprints] = useState<SprintFormData[]>([]);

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
  const getProjects = async () => {
    try {
      const res = await projectService.fetchProject();
      setProjects(res);
    } catch (error) {
      console.error("Failed to fetch Projects", error);
    }
  };

  getProjects();
}, []);

useEffect(()=>{
  const getAllTeams = async () =>{
    try {
      const team= await teamService.getAllTeams();
      setTeam(team)
    }
    catch(error) {
      console.error("Failed to fetch team", error)

    }
  };
  getAllTeams();
},[])
  
  return (
    <div className="create-sprint-form">
      <h3>Create Sprint</h3>
      <form onSubmit={handleSubmit}>
        {/* <div className="form-group">
          <label>Sprint Name <span className="required">*</span></label>
          <input className="place"
            name="sprintname"
            value={formData.sprintname}
            onChange={handleChange}
            placeholder ="Enter sprint name"
            required
          />
        </div> */}

        <div className="form-group">
  <label>Sprint Name <span className="required">*</span></label>
  <input
    className="place"
    name="sprintname"
    value={formData.sprintname}
    onChange={handleChange}
    placeholder="Enter sprint name"
    required
  />
  {sprintNameError && <span className="field-error">{sprintNameError}</span>}
</div>


        <div className="form-group">
          <label>Project</label>
          <select
  name="project"
  value={formData.project}
  onChange={handleChange}
  required
>
  <option value="">-- Select Project --</option>
  {project.map((proj) => (
    <option key={proj.projectId} value={proj.projectId}>
      {proj.projectName}
    </option>
  ))}
</select>

        </div>

        <div className="form-group">
          <label>Start Date</label>
          <input
            type="date"
            name="startdate"
            value={formData.startdate}
            onChange={handleChange}
   min={new Date().toISOString().split("T")[0]}
            required
          />
        </div>

        <div className="form-group">
          <label>End Date</label>
          <input
            type="date"
            name="enddate"
            value={formData.enddate}
            onChange={handleChange}
            min={formData.startdate}

            required
          />
        </div>

        <div className="form-group">
          <label>Team</label>

        <select
  name="team"
  value={formData.team}
  onChange={handleChange}
  required
>
  <option value=""> --Select team--</option>
  {teams.map((team) => (
    <option key={team.id} value={team.id}>
      {team.teamName}
    </option>
  ))}
</select>

{teamConflictWarning && (
    <p style={{ color: 'red', marginTop: '5px', fontSize: '0.9rem' }}>
      {teamConflictWarning}
      </p>
)}

          {/* <input
            name="team"
            value={formData.team}
            onChange={handleChange}
            placeholder="Enter team"
            required
          /> */}
        </div>

        <div className="form-group">
          <label>Goal</label>
     
          <textarea name="goal" value={formData.goal}  onChange={handleChange} required></textarea>
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange} required>
            <option value="Planned">Planned</option>
            {/* <option value="In Progress">In Progress</option> */}
            {/* <option value="Completed">Completed</option> */}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit">Create Sprint</button>
          <button type="button" className="cancel" onClick={() => navigate("/sprint/details")}>Cancel</button>
        </div>
      </form>
{showConflictModal && (
  <div
    className="modal-overlay"
    onClick={() => setShowConflictModal(false)}
  >
    <div
      className="modal-content"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="modal-icon">✔️</div> {/* Optional: use an icon */}
      <h4>Team Conflict Detected</h4>
      <p>
        The selected team is currently assigned to another project (ID: <strong>{conflictProjectId}</strong>).
      </p>
      <p>
        Assigning this team to a new project will override the existing assignment.  
    
      </p>
      <p>Are you sure you want to proceed?</p>
      <div className="modal-actions">
        <button className="confirm-btn" onClick={handleConfirmOverwrite}>Confirm</button>
        <button className="cancel-btn" onClick={() => setShowConflictModal(false)}>Cancel</button>
      </div>
    </div>
  </div>
)}


    </div>
    
  );
};

export default CreateSprintForm;
