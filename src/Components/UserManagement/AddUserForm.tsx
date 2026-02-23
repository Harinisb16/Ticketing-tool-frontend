// // src/Components/UserManagement/AddUserForm.tsx
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./AddUserForm.scss";

// import type { Role, CreateUserInput } from "../../Model/user.model";
// import { createUser, fetchRoles } from "./UserMangement.service";
// import { useNotification } from "../../Context/NotificationContext";
// import { socket } from "../../socket";
// import { projectService } from "../ProjectManagement/ProjectMangement.service";
// import type { Project } from "../../Model/project.model";
// import type { TeamFormInputs } from "../../Model/team.model";
// import { teamService } from "../TeamManagement/TeamManagement.service";

// type FormField = keyof CreateUserInput;

// const AddUserForm = () => {
//   const [formData, setFormData] = useState<CreateUserInput>({
//     username: "",
//     roleId: 0,
//     email: "",
//     project: "",
//     role: "",
//     createdAt: new Date().toISOString(),
//     updatedAt: new Date().toISOString(),
//   });

//  const[teams,setTeam]=useState<TeamFormInputs[]>([]);
//   const [roles, setRoles] = useState<Role[]>([]);
//   const [touchedFields, setTouchedFields] = useState<Record<FormField, boolean>>({} as Record<FormField, boolean>);
//   const [ ,setProject] = useState<Project[]>([]);

//   const navigate = useNavigate();
//   const { addNotification } = useNotification();

//   useEffect(() => {
//     // Fetch roles on component mount
//     const getRoles = async () => {
//       try {
//         const rolesList = await fetchRoles();
//         setRoles(rolesList);
//       } catch (err) {
//         console.error("Failed to fetch roles", err);
//       }
//     };
//     getRoles();
//   }, []);

// useEffect(()=>{
//   const getAllTeams = async () =>{
//     try {
//       const team= await teamService.getAllTeams();
//       setTeam(team)
//     }
//     catch(error) {
//       console.error("Failed to fetch team", error)

//     }
//   };
//   getAllTeams();
// },[])
  
//     useEffect(() => {
//       const fetchProject = async () => {
//         try {
//           const project = await projectService.fetchProject();
//           setProject(project);
//         } catch (error) {
//           console.error("Failed to fetch project", error);
//         }
//       };
//       fetchProject();
//     }, []);

//   useEffect(() => {
//     // Listen for WebSocket event
//     const handleUserCreated = (data: CreateUserInput) => {
//       console.log("New user received via WebSocket:", data);
//       addNotification({
//         id: Date.now(),
//         name: "user",
//         message: `New user "${data.username}" was added.`,
//         time: new Date().toLocaleTimeString(),
//         avatar: "https://cdn-icons-png.flaticon.com/512/1053/1053244.png",
//       });
//     };

//     socket.on("user:created", handleUserCreated);

//     return () => {
//       socket.off("user:created", handleUserCreated);
//     };
//   }, [addNotification]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: name === "roleId" ? Number(value) : value,
//     }));
//   };

//   const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name } = e.target;
//     setTouchedFields((prev) => ({
//       ...prev,
//       [name as FormField]: true,
//     }));
//   };

//   const isFieldEmpty = (field: FormField) => touchedFields[field] && !formData[field];

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await createUser(formData);
//       // No need to add notification here since WebSocket will trigger it

//       alert("User added successfully!");
//       navigate("/user/list");
//     } catch (err) {
//       console.error(err);
//       alert("Failed to add user");
//     }
//   };

//   return (
//     <div className="add-user-form">
//       <h3>Add New User</h3>
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label>Username</label>
//           <input
//             name="username"
//             value={formData.username}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             required
//           />
//           {isFieldEmpty("username") && <span className="field-error">Username is required</span>}
//         </div>

//         <div className="form-group">
//           <label htmlFor="roleId">Role</label>
//           <select
//             id="roleId"
//             name="roleId"
//             value={formData.roleId}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             className="select-field"
//           >
//             <option value={0}>-- Select Role --</option>
//             {roles.map((r) => (
//               <option key={r.id} value={r.id}>
//                 {r.role}
//               </option>
//             ))}
//           </select>
//           {isFieldEmpty("roleId") && <span className="field-error">Role is required</span>}
//         </div>

//         <div className="form-group">
//           <label>Email</label>
//           <input
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             required
//           />
//           {isFieldEmpty("email") && <span className="field-error">Email is required</span>}
//         </div>
// <div className="form-group">
//   <label>Team</label>
// <select
//   name="project"
//   value={formData.project}
//   onChange={handleChange}
//   onBlur={handleBlur}
//   required
// >
//   <option value="">-- Select Team --</option>
//   {teams.map((team) => (
//     <option key={team.id} value={team.teamName}>
//       {team.teamName}
//     </option>
//   ))}
// </select>


//   {isFieldEmpty("project") && <span className="field-error">Team is required</span>}
// </div>


//         <div className="form-actions">
//           <button type="submit" className="submit">Add User</button>
//           <button type="button" className="cancel" onClick={() => navigate("/user/list")}>Cancel</button>
//         </div>
//       </form>
//     </div>

//   );
// };

// export default AddUserForm;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddUserForm.scss";

import type { Role, CreateUserInput } from "../../Model/user.model";
import { createUser, fetchRoles } from "./UserMangement.service";
import { useNotification } from "../../Context/NotificationContext";
// import { socket } from "../../socket";
import { teamService } from "../TeamManagement/TeamManagement.service";
import type { TeamFormInputs } from "../../Model/team.model";

type FormField = keyof CreateUserInput;

const AddUserForm = () => {
  const [formData, setFormData] = useState<CreateUserInput>({
    username: "",
    roleId: 0,
    email: "",
    team: "", // ✅ FIXED
    role: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const [roles, setRoles] = useState<Role[]>([]);
  const [teams, setTeams] = useState<TeamFormInputs[]>([]);
  const [touchedFields, setTouchedFields] = useState<Record<FormField, boolean>>({} as Record<FormField, boolean>);

  const navigate = useNavigate();
  const { addNotification } = useNotification();

  // 🔹 Fetch Roles
  useEffect(() => {
    fetchRoles().then(setRoles).catch(console.error);
  }, []);

  // 🔹 Fetch Teams
  useEffect(() => {
    teamService.getAllTeams().then(setTeams).catch(console.error);
  }, []);

  // 🔹 WebSocket
  useEffect(() => {

//     socket.on("user:created", handleUserCreated);
//    return () => {
//   socket.off("user:created", handleUserCreated);
// };

  }, [addNotification]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "roleId" ? Number(value) : value,
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    setTouchedFields((prev) => ({
      ...prev,
      [e.target.name as FormField]: true,
    }));
  };

  const isFieldEmpty = (field: FormField) =>
    touchedFields[field] && (formData[field] === "" || formData[field] === 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sending user data:", formData);

    try {
      await createUser(formData);
      alert("User added successfully!");
      navigate("/user/list");
    } catch (err) {
      console.error("User creation failed:", err);
      alert("Failed to add user");
    }
  };

  return (
    <div className="add-user-form">
      <h3>Add New User</h3>

      <form onSubmit={handleSubmit}>
        {/* Username */}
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

        {/* Role */}
        <div className="form-group">
          <label>Role</label>
          <select
            name="roleId"
            value={formData.roleId}
            onChange={handleChange}
            onBlur={handleBlur}
            required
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

        {/* Email */}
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

        {/* Team */}
        <div className="form-group">
          <label>Team</label>
          <select
            name="team"
            value={formData.team}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          >
            <option value="">-- Select Team --</option>
            {teams.map((team) => (
              <option key={team.id} value={team.teamName}>
                {team.teamName}
              </option>
            ))}
          </select>
          {isFieldEmpty("team") && <span className="field-error">Team is required</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="submit">Add User</button>
          <button type="button" className="cancel" onClick={() => navigate("/user/list")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUserForm;
