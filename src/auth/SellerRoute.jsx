import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function SellerRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return null;

  // Agar user nahi hai ya Seller nahi hai, toh login pe bhej do
  if (!user || user.role !== "Seller") {
    return <Navigate to="/login" />;
  }

  return children;
}
