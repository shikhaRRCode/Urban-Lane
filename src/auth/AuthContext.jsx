import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, getUserProfile } from "../services/userService";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const decoded = jwtDecode(token);

          // Check expiration
          if (decoded.exp * 1000 < Date.now()) {
            localStorage.removeItem("token");
            setUser(null);
          } else {
            // Fetch full profile data from backend
            const res = await getUserProfile();
            setUser(res.data.data);
          }
        } catch (err) {
          console.error("Auth init error:", err);
          localStorage.removeItem("token");
          setUser(null);
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const login = async (data) => {
    const res = await loginUser(data);
    const { token } = res.data;

    localStorage.setItem("token", token);

    // After login, immediately fetch full profile
    const profileRes = await getUserProfile();
    setUser(profileRes.data.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const refreshProfile = async () => {
    try {
      const res = await getUserProfile();
      setUser(res.data.data);
    } catch (err) {
      console.error("Failed to refresh profile:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);