import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  const logout = () => {
    localStorage.removeItem("access_token");
    setUser(null);
  };

  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener("auth:unauthorized", handleUnauthorized);

    const restoreSession = async () => {
      const token = localStorage.getItem("access_token");
      if (!token) {
        setInitializing(false);
        return;
      }

      try {
        const response = await authAPI.getCurrentUser();
        setUser(response.data);
      } catch {
        localStorage.removeItem("access_token");
        setUser(null);
      } finally {
        setInitializing(false);
      }
    };

    restoreSession();
    return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
  }, []);

  const login = async (username, password) => {
    const response = await authAPI.login(username, password);
    const token = response.data?.access_token;

    if (!token) {
      throw new Error("The API did not return an access token.");
    }

    localStorage.setItem("access_token", token);

    try {
      const profileResponse = await authAPI.getCurrentUser();
      setUser(profileResponse.data);
      return profileResponse.data;
    } catch (error) {
      localStorage.removeItem("access_token");
      setUser(null);
      throw error;
    }
  };

  const value = useMemo(
    () => ({ user, initializing, login, logout, isAdmin: user?.role === "ADMIN" }),
    [user, initializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}