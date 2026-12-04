import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users } from "lucide-react";

const items = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Employees", to: "/employees", icon: Users },
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-16 shrink-0 flex-col bg-slate-950 text-white md:w-64">
      <div className="flex h-20 items-center justify-center gap-3 border-b border-white/10 px-2 md:justify-start md:px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold">E</div>
        <div className="hidden md:block">
          <p className="text-lg font-bold tracking-tight">EmployEase</p>
          <p className="text-xs text-slate-400">Employee Management</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2 px-2 py-6 md:px-4">
        <p className="mb-3 hidden px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 md:block">Workspace</p>
        {items.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            className={({ isActive }) =>
              `flex items-center justify-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition md:justify-start ${
                isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30" : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Icon size={19} />
            <span className="hidden md:inline">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="hidden border-t border-white/10 px-6 py-5 text-xs leading-5 text-slate-500 md:block">
        Connected to your FastAPI employee API.
      </div>
    </aside>
  );
}