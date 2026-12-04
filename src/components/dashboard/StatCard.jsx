import { Users, Building2, Database } from "lucide-react";

const icons = { employees: Users, departments: Building2, loaded: Database };

export default function StatCard({ label, value, helper, kind = "employees" }) {
  const Icon = icons[kind] || Users;
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
        </div>
        <div className="rounded-xl bg-blue-50 p-3 text-blue-700"><Icon size={22} /></div>
      </div>
      <p className="mt-4 text-xs text-slate-500">{helper}</p>
    </article>
  );
}