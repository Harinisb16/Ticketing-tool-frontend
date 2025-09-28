// export interface LoginRequest {
//   email: string;
//   password: string;
// }

// export interface LoginResponse {
//   message: string;
//   token: string;
//   user: {
//     id: number;
//     username: string;
//     email: string;
//     password: string;
//     createdAt: string;
//     updatedAt: string;
//   };
// }

// src/Model/logn.model.ts

export interface LoginRequest {
  email: string;
  password: string;

}

export interface LoginResponse {

  username: string;
  userId: number;
  email: string;
  message: string;
  token: string;
    role: string | { id: number; name: string };
   photo: string; 
}
