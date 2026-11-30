import { createContext, useContext, useState } from "react";
import api from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem("annapurna_admin_token")
  );
  const [adminUser, setAdminUser] = useState(() => {
    const saved = localStorage.getItem("annapurna_admin_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (username, password) => {
    const response = await api.post("/auth/login", { username, password });
    const { access_token, admin } = response.data;
    localStorage.setItem("annapurna_admin_token", access_token);
    localStorage.setItem("annapurna_admin_user", JSON.stringify(admin));
    setToken(access_token);
    setAdminUser(admin);
    return admin;
  };

  const logout = () => {
    localStorage.removeItem("annapurna_admin_token");
    localStorage.removeItem("annapurna_admin_user");
    setToken(null);
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, adminUser, isAuthenticated: Boolean(token), login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
