// src/components/ProtectedRoute.js
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { access, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (!access) return <Navigate to="/login" replace />;

  return children;
}
