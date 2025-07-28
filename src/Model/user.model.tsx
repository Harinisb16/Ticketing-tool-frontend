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
}

// Payload structure for user creation
export interface CreateUserInput {
  username: string;
  reportingManager: string;
  project: string;
  roleId: number;
}
