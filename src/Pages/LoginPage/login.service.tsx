import axios from "axios";
import type { LoginRequest, LoginResponse } from "../../Model/logn.model";


const API_BASE_URL = "http://localhost:5000/api/auth";

export const login = async (credentials: LoginRequest): Promise<LoginResponse> => {
  const response = await axios.post<LoginResponse>(`${API_BASE_URL}/login`, credentials);
  return response.data;
};

interface Verify2FAResponse {
  success: boolean;
}

export const verify2FA = async (otp: string, email: string): Promise<boolean> => {
  try {
    const response = await axios.post<Verify2FAResponse>(`${API_BASE_URL}/verify-2fa`, {
      otp,
      email,
    });
    return response.data.success;
  } catch (err) {
    return false;
  }
};
