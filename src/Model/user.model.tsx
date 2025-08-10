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
  role: any;
  username: string;
  email: string;
  project: string;
  roleId: number;
     createdAt: string;
    updatedAt: string;
}
