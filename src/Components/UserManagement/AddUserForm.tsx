// src/Components/UserManagement/AddUserForm.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddUserForm.scss";

import type { Role, CreateUserInput } from "../../Model/user.model";
import { createUser, fetchRoles } from "./UserMangement.service";
import { useNotification } from "../../Context/NotificationContext";
import { socket } from "../../socket";

type FormField = keyof CreateUserInput;

const AddUserForm = () => {
  const [formData, setFormData] = useState<CreateUserInput>({
    username: "",
    roleId: 0,
    email: "",
    project: "",
    role: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const [roles, setRoles] = useState<Role[]>([]);
  const [touchedFields, setTouchedFields] = useState<Record<FormField, boolean>>({} as Record<FormField, boolean>);

  const navigate = useNavigate();
  const { addNotification } = useNotification();

  useEffect(() => {
    // Fetch roles on component mount
    const getRoles = async () => {
      try {
        const rolesList = await fetchRoles();
        setRoles(rolesList);
      } catch (err) {
        console.error("Failed to fetch roles", err);
      }
    };
    getRoles();
  }, []);

  useEffect(() => {
    // Listen for WebSocket event
    const handleUserCreated = (data: CreateUserInput) => {
      console.log("New user received via WebSocket:", data);
      addNotification({
        id: Date.now(),
        name: "user",
        message: `New user "${data.username}" was added.`,
        time: new Date().toLocaleTimeString(),
        avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png",
      });
    };

    socket.on("user:created", handleUserCreated);

    return () => {
      socket.off("user:created", handleUserCreated);
    };
  }, [addNotification]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "roleId" ? Number(value) : value,
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouchedFields((prev) => ({
      ...prev,
      [name as FormField]: true,
    }));
  };

  const isFieldEmpty = (field: FormField) => touchedFields[field] && !formData[field];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUser(formData);
      // No need to add notification here since WebSocket will trigger it

      alert("User added successfully!");
      navigate("/user/list");
    } catch (err) {
      console.error(err);
      alert("Failed to add user");
    }
  };

  return (
    <div className="add-user-form">
      <h3>Add New User</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {isFieldEmpty("username") && <span className="field-error">Username is required</span>}
        </div>

        <div className="form-group">
          <label htmlFor="roleId">Role</label>
          <select
            id="roleId"
            name="roleId"
            value={formData.roleId}
            onChange={handleChange}
            onBlur={handleBlur}
            className="select-field"
          >
            <option value={0}>-- Select Role --</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.role}
              </option>
            ))}
          </select>
          {isFieldEmpty("roleId") && <span className="field-error">Role is required</span>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {isFieldEmpty("email") && <span className="field-error">Email is required</span>}
        </div>

        <div className="form-group">
          <label>Project</label>
          <input
            name="project"
            value={formData.project}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {isFieldEmpty("project") && <span className="field-error">Project is required</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="submit">Add User</button>
          <button type="button" className="cancel" onClick={() => navigate("/user/list")}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default AddUserForm;
