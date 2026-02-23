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

// export interface LoginRequest {
//   email: string;
//   password: string;
// }

// export interface LoginResponse {
//   accessToken: string;
//   username: string;
//   userId: number;
//   email: string;
//   message: string;
//   token: string;
//     role: string | { id: number; name: string };
//    photo: string; 
// }

// Data sent to login API
export interface LoginRequest {
  email: string;
  password: string;
}

// Data received from backend after login
export interface LoginResponse {
  token: string;
  user: {
    userId: number;
    username: string;
    email: string;
    role: string;
    photo: string | null;
  };
}
