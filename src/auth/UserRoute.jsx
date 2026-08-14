import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function UserRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return null;

  // Agar user nahi hai (guest), toh login pe bhej do
  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}
