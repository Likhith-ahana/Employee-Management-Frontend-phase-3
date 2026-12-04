import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-600">
        Checking your session...
      </div>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}