export interface Role {
  id: number;
  role: string;
}

export interface User {
  userId: number;   
  username: string;
  reportingManager: string;
  project: string;
  role: Role | string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateUserInput {
  username: string;
  roleId: number;
  email: string;
  team: string;   // REQUIRED — this was missing
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
}
