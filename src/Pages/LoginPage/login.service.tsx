import type { LoginRequest, LoginResponse } from "../../Model/logn.model";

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

export function saveUserInfo(user: LoginResponse) {
  localStorage.setItem("userInfo", JSON.stringify(user));
}
export function getUserInfo(): LoginResponse | null {
  const data = localStorage.getItem("userInfo");
  return data ? JSON.parse(data) : null;
}
