import { LogOut, Users } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const pageTitles = {
  "/dashboard": ["Dashboard", "Overview of employee records"],
  "/employees": ["Employees", "View and manage employee records"],
};

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [title, subtitle] = pageTitles[location.pathname] || ["Employee Management", ""];

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-20 flex min-h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">{title}</h1>
          <p className="hidden text-xs text-slate-500 sm:block">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden items-center gap-3 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700"><Users size={18} /></div>
          <div>
            <p className="max-w-36 truncate text-sm font-semibold text-slate-800">{user?.username || "User"}</p>
            <p className="text-xs text-slate-500">{isAdmin ? "Administrator" : "Employee"}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700">
          <LogOut size={16} /><span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}