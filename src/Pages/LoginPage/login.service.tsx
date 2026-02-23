// import type { LoginRequest, LoginResponse } from "../../Model/logn.model";
// import axios from "axios";

// //  Login API call
// export async function login(credentials: LoginRequest): Promise<LoginResponse> {
//   console.log(credentials)
//   const res = await fetch("http://localhost:5000/api/auth/login", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(credentials),
//   });
//   console.log("status:", res.status);

//   if (!res.ok) {
//     console.log("callingg")
//     const errorData = await res.json();
//     throw new Error(errorData.error || "Login failed");
//   }
//     // console.log(res.json()+"jspnnnnn")
//     const data = await res.json();
// saveUserInfo(data);           // saves user info
// localStorage.setItem("token", data.token); //  save JWT
// return data;
// }

// export const saveUserInfo = (user: LoginResponse) => {
//   localStorage.setItem("user", JSON.stringify(user));
//   localStorage.setItem("token", user.token);
// };

// // get user info
// // export const getUserInfo = (): LoginResponse | null => {
// //   const stored = localStorage.getItem("user");
// //   return stored ? JSON.parse(stored) : null;
// // };

// export const getUserInfo = (): LoginResponse | null => {
//   const stored = localStorage.getItem("user");
//   return stored ? JSON.parse(stored) : null;
// };

// // clear user info
// export const clearUserInfo = () => {
//   localStorage.removeItem("user");
// };

// // export const logoutUserApi = async () => {
// //   const token = localStorage.getItem("token"); // now it exists

// //   return axios.post(
// //     "http://localhost:5000/api/auth/logout",
// //     {},
// //     {
// //       headers: {
// //         Authorization: `Bearer ${token}`, //  token sent
// //       },
// //        withCredentials: true,
// //     }
// //   );
// // };

// export const logoutUserApi = async () => {
//   const token = localStorage.getItem("token");

//   if (!token) throw new Error("No token found");

//   return axios.post(
//     "http://localhost:5000/api/auth/logout",
//     {}, // empty body
//     {
//       headers: {
//        Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//       withCredentials: true, 
//     }
//   );
// };

import type { LoginRequest, LoginResponse } from "../../Model/logn.model";
import axios from "axios";

// ================= LOGIN API =================
export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "Login failed");
  }

  const data: LoginResponse = await res.json();

  // Save everything needed for socket + auth
  saveUserInfo(data);

  return data;
}

// ================= SAVE USER INFO =================
export const saveUserInfo = (data: LoginResponse) => {
  localStorage.setItem(
    "user",
    JSON.stringify({
      token: data.token,
      userId: data.user.userId,
      username: data.user.username,
      role: data.user.role,
    })
  );

  localStorage.setItem("token", data.token);
};

// ================= GET USER INFO =================
export const getUserInfo = (): LoginResponse | null => {
  const stored = localStorage.getItem("user");
  return stored ? JSON.parse(stored) : null;
};

// ================= LOGOUT =================
export const clearUserInfo = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
};

// ================= LOGOUT API =================
export const logoutUserApi = async () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token found");

  return axios.post(
    "http://localhost:5000/api/auth/logout",
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    }
  );
};

