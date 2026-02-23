import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";

export type AuthUser = {
  userId: number;
  username: string;
  email: string;
 role: "ADMIN" | "USER";

};

type JwtPayload = {
  userId: number;
  username: string;
  email: string;
 role: "ADMIN" | "USER";

};

type AuthContextType = {
  user: AuthUser | null;
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (token: string) => {
    localStorage.setItem("token", token);

    const decoded = jwtDecode<JwtPayload>(token);

    const authUser: AuthUser = {
      userId: decoded.userId,
      username: decoded.username,
      email: decoded.email,
      role: decoded.role,
    };

    setUser(authUser);
    localStorage.setItem("user", JSON.stringify(authUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};
