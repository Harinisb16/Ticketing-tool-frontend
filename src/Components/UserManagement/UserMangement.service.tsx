// src/services/userService.ts
import axios from "axios";
import type { CreateUserInput, Role, User } from "../../Model/user.model";


const API_URL = "http://localhost:5000/api/users";


export const fetchRoles = async (): Promise<Role[]> => {
  const response = await fetch("http://localhost:5000/api/roles");
  if (!response.ok) throw new Error("Failed to fetch roles");
  return response.json();
};
export const createUser = async (userData: CreateUserInput) => {
  const response = await axios.post(API_URL, userData);
  return response.data;
};

export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Failed to fetch users");
  return response.json();
};

export const updateUser = async (id: number, data: Partial<User>): Promise<User> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to update user");
  return response.json();
};

export const deleteUser = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete user");
};
export type { User };

