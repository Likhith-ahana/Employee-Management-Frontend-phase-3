import { X } from "lucide-react";

export default function EmployeeDetails({ employee, onClose }) {
  if (!employee) return null;
  const fields = [
    ["Employee ID", employee.id],
    ["Name", employee.name],
    ["Email", employee.email],
    ["Department", employee.department],
    ["Phone number", employee.phone_no],
    ["Salary", `₹${Number(employee.salary).toLocaleString("en-IN")}`],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2 className="text-lg font-bold text-slate-900">Employee details</h2>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={19} /></button>
        </div>
        <dl className="grid gap-4 p-6 sm:grid-cols-2">
          {fields.map(([label, value]) => <div key={label}><dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</dt><dd className="mt-1 break-words text-sm font-semibold text-slate-800">{value ?? "—"}</dd></div>)}
        </dl>
      </div>
    </div>
  );
}