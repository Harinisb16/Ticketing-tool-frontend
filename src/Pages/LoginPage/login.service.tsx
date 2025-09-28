import type { LoginRequest, LoginResponse } from "../../Model/logn.model";

// 🔹 Login API call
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

  return res.json();
}
export const saveUserInfo = (user: LoginResponse) => {
  localStorage.setItem("user", JSON.stringify(user));
};

// get user info
// export const getUserInfo = (): LoginResponse | null => {
//   const stored = localStorage.getItem("user");
//   return stored ? JSON.parse(stored) : null;
// };
export const getUserInfo = (): LoginResponse | null => {
  const stored = localStorage.getItem("user");
  return stored ? JSON.parse(stored) : null;
};

// clear user info
export const clearUserInfo = () => {
  localStorage.removeItem("user");
};