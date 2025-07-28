// src/Components/SprintManagement/CreateSprintForm.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSprint } from "./SprintMangement.service";
import "./AddSprintForm.scss";
import type { SprintFormData } from "../../Model/sprint.model";


const CreateSprintForm = () => {
  const navigate = useNavigate();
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
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSprint(formData);
      alert("Sprint created successfully!");
      navigate("/sprints");
    } catch (err) {
      console.error(err);
      alert("Failed to create sprint");
    }
  };

  return (
    <div className="create-sprint-form">
      <h3>Create Sprint</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Sprint Name</label>
          <input
            name="sprintname"
            value={formData.sprintname}
            onChange={handleChange}
            placeholder="Enter sprint name"
            required
          />
        </div>

        <div className="form-group">
          <label>Project</label>
          <input
            name="project"
            value={formData.project}
            onChange={handleChange}
            placeholder="Enter project"
            required
          />
        </div>

        <div className="form-group">
          <label>Start Date</label>
          <input
            type="date"
            name="startdate"
            value={formData.startdate}
            onChange={handleChange}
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
            required
          />
        </div>

        <div className="form-group">
          <label>Team</label>
          <input
            name="team"
            value={formData.team}
            onChange={handleChange}
            placeholder="Enter team"
            required
          />
        </div>

        <div className="form-group">
          <label>Goal</label>
          <input
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            placeholder="Enter goal"
            required
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange} required>
            <option value="Planned">Planned</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit">Create Sprint</button>
          <button type="button" className="cancel" onClick={() => navigate("/sprint/details")}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default CreateSprintForm;
