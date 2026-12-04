import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = { name: "", email: "", department: "", salary: "", phone_no: "" };

export default function EmployeeForm({ initialData, onSubmit, onClose, saving }) {
  const [form, setForm] = useState(emptyForm);
  const editing = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name ?? "",
        email: initialData.email ?? "",
        department: initialData.department ?? "",
        salary: initialData.salary ?? "",
        phone_no: initialData.phone_no ?? "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const buildPayload = () => ({
    name: form.name.trim(),
    email: form.email.trim(),
    department: form.department.trim(),
    salary: Number(form.salary),
    phone_no: form.phone_no.trim(),
  });

  const submit = (event) => {
    event.preventDefault();
    onSubmit(buildPayload(), "put");
  };

  const submitPatch = () => {
    if (!initialData) return;
    const current = buildPayload();
    const changed = Object.fromEntries(
      Object.entries(current).filter(([key, value]) => String(value) !== String(initialData[key]))
    );
    if (Object.keys(changed).length === 0) {
      onSubmit(null, "noop");
      return;
    }
    onSubmit(changed, "patch");
  };

  const fieldClass = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
      <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{editing ? "Update employee" : "Add employee"}</h2>
            <p className="mt-1 text-xs text-slate-500">Fields and validation follow the Employee API schema.</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={19} /></button>
        </div>

        <form onSubmit={submit} className="grid gap-4 px-6 py-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">Full name
            <input className={fieldClass} name="name" value={form.name} onChange={change} minLength={1} maxLength={100} required />
          </label>
          <label className="text-sm font-medium text-slate-700">Email
            <input className={fieldClass} type="email" name="email" value={form.email} onChange={change} required />
          </label>
          <label className="text-sm font-medium text-slate-700">Department
            <input className={fieldClass} name="department" value={form.department} onChange={change} minLength={1} maxLength={100} required />
          </label>
          <label className="text-sm font-medium text-slate-700">Phone number
            <input className={fieldClass} name="phone_no" value={form.phone_no} onChange={change} inputMode="numeric" pattern="[0-9]{10}" minLength={10} maxLength={10} title="Enter exactly 10 digits" required />
          </label>
          <label className="text-sm font-medium text-slate-700 sm:col-span-2">Salary
            <input className={fieldClass} type="number" name="salary" value={form.salary} onChange={change} min="0" step="0.01" required />
          </label>
          <div className="mt-2 flex justify-end gap-3 border-t border-slate-100 pt-5 sm:col-span-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
            {editing && <button type="button" disabled={saving} onClick={submitPatch} className="rounded-xl border border-blue-200 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50">Save changed fields (PATCH)</button>}
            <button disabled={saving} className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">{saving ? "Saving..." : editing ? "Replace all fields (PUT)" : "Create employee"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}