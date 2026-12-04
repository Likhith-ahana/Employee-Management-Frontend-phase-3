import { Eye, Pencil, Trash2 } from "lucide-react";

const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(Number(value || 0));

export default function EmployeeTable({ employees, isAdmin, onView, onEdit, onDelete, busyId, showActions = true }) {
  if (!employees.length) {
    return <div className="px-6 py-16 text-center text-sm text-slate-500">No employees match your filters.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
          <tr>
            <th className="px-5 py-4 font-semibold">Employee</th>
            <th className="px-5 py-4 font-semibold">Department</th>
            <th className="px-5 py-4 font-semibold">Phone</th>
            <th className="px-5 py-4 font-semibold">Salary</th>
            {showActions && <th className="px-5 py-4 text-right font-semibold">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {employees.map((employee) => (
            <tr key={employee.id} className="transition hover:bg-slate-50/80">
              <td className="px-5 py-4">
                <p className="text-sm font-semibold text-slate-800">{employee.name}</p>
                <p className="mt-1 text-xs text-slate-500">{employee.email}</p>
                <p className="mt-1 text-[11px] text-slate-400">ID: {employee.id}</p>
              </td>
              <td className="px-5 py-4 text-sm text-slate-600">{employee.department}</td>
              <td className="px-5 py-4 text-sm text-slate-600">{employee.phone_no}</td>
              <td className="px-5 py-4 text-sm font-medium text-slate-700">{money(employee.salary)}</td>
              {showActions && <td className="px-5 py-4">
                <div className="flex justify-end gap-1">
                  <button title="View employee" onClick={() => onView(employee.id)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"><Eye size={17} /></button>
                  {isAdmin && <>
                    <button title="Edit employee" onClick={() => onEdit(employee)} className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-700"><Pencil size={17} /></button>
                    <button title="Delete employee" disabled={busyId === employee.id} onClick={() => onDelete(employee)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700"><Trash2 size={17} /></button>
                  </>}
                </div>
              </td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}