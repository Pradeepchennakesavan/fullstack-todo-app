// src/context/AuthContext.js

import { createContext, useState, useEffect } from "react";
import api from "../apiRequest";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [access, setAccess] = useState(localStorage.getItem("access"));
  const [refresh, setRefresh] = useState(localStorage.getItem("refresh"));
  const [loading, setLoading] = useState(true);

  // App loads → stop loading
  useEffect(() => {
    setLoading(false);
  }, []);

  // Login
  const login = async (username, password) => {
    const { data } = await api.post("/token/", {
      username,
      password,
    });

    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);

    setAccess(data.access);
    setRefresh(data.refresh);
  };

  // Register
  const register = async (username, email, password) => {
    await api.post("/register/", { username, email, password });
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    setAccess(null);
    setRefresh(null);
  };

  // Get logged-in user
  const getUser = async () => {
    try {
      const res = await api.get("/dashboard/");
      return res.data;
    } catch (err) {
      console.log("Error fetching user", err);
      return null;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        access,
        refresh,
        login,
        logout,
        register,
        loading,
        getUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
