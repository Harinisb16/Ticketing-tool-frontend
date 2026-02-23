// // src/services/userService.ts
// import axios from "axios";
// import type { CreateUserInput, Role, User } from "../../Model/user.model";


// const API_URL = "http://localhost:5000/api/users";


// export const fetchRoles = async (): Promise<Role[]> => {
//   const response = await fetch("http://localhost:5000/api/roles");
//   if (!response.ok) throw new Error("Failed to fetch roles");
//   return response.json();
// };
// export const createUser = async (userData: CreateUserInput) => {
//   const response = await axios.post(API_URL, userData);
//   return response.data;
// };

// export const fetchUsers = async (): Promise<User[]> => {
//   const response = await fetch(API_URL);
//   if (!response.ok) throw new Error("Failed to fetch users");
//   return response.json();
// };

// export const updateUser = async (id: number, data: Partial<User>): Promise<User> => {
//   const response = await fetch(`${API_URL}/${id}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });
//   if (!response.ok) throw new Error("Failed to update user");
//   return response.json();
// };

// export const deleteUser = async (id: number): Promise<void> => {
//   const response = await fetch(`${API_URL}/${id}`, {
//     method: "DELETE",
//   });
//   if (!response.ok) throw new Error("Failed to delete user");
// };
// export type { User };

// src/Components/UserManagement/UserMangement.service.ts
import axios from "axios";
import type { CreateUserInput, Role, User } from "../../Model/user.model";

const API_URL = "http://localhost:5000/api/users";

// 🔹 Fetch all roles
export const fetchRoles = async (): Promise<Role[]> => {
  try {
    const response = await axios.get<Role[]>(`${API_URL}/roles`); //  explicitly type response
    return response.data;
  } catch (error) {
    console.error("Error fetching roles:", error);
    return []; // fallback to empty array
  }
};

// 🔹 Create a new user
export const createUser = async (userData: CreateUserInput): Promise<User> => {
  try {
    const response = await axios.post<User>(API_URL, userData); // explicitly type response
    return response.data;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error; // re-throw so the caller can handle it
  }
};

// 🔹 Fetch all users
export const fetchUsers = async (): Promise<User[]> => {
  try {
    const response = await axios.get<User[]>(API_URL); //  explicitly type response
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

// 🔹 Update a user
export const updateUser = async (userId: number, data: Partial<User>): Promise<User> => {
  try {
    const response = await axios.put<User>(`${API_URL}/${userId}`, data); // explicitly type response
    return response.data;
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
};

// 🔹 Delete a user
export const deleteUser = async (userId: number): Promise<void> => {
  try {
    await axios.delete(`${API_URL}/${userId}`);
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
};

// 🔹 Notify offline users
export interface NotifyOfflineResponse {
  message: string;
}

// 🔹 Send offline notification email
export const sendOfflineEmail = async (): Promise<NotifyOfflineResponse> => {
  try {
    const response = await axios.post<NotifyOfflineResponse>(`${API_URL}/notify-offline`);
    return response.data;
  } catch (error) {
    console.error("Error sending offline email:", error);
    throw error;
  }
};

export type { User };
