import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal, RefreshCw, ChevronLeft, ChevronRight, X } from "lucide-react";
import EmployeeTable from "../components/employees/EmployeeTable";
import EmployeeForm from "../components/employees/EmployeeForm";
import EmployeeDetails from "../components/employees/EmployeeDetails";
import StatusMessage from "../components/ui/StatusMessage";
import { employeeAPI, getApiErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";

const initialFilters = { search: "", department: "", min_salary: "", max_salary: "", sort_by: "id", order: "desc" };

export default function Employees() {
  const { isAdmin } = useAuth();
  const [filters, setFilters] = useState(initialFilters);
  const [applied, setApplied] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [data, setData] = useState({ total: 0, page: 1, limit: 10, total_pages: 0, items: [] });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  const query = useMemo(() => {
    const params = { page, limit, sort_by: applied.sort_by, order: applied.order };
    ["search", "department", "min_salary", "max_salary"].forEach((key) => {
      if (applied[key] !== "") params[key] = applied[key];
    });
    return params;
  }, [page, limit, applied]);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await employeeAPI.list(query);
      setData(response.data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => { loadEmployees(); }, [loadEmployees]);

  const applyFilters = (event) => {
    event.preventDefault();
    if (filters.min_salary !== "" && filters.max_salary !== "" && Number(filters.min_salary) > Number(filters.max_salary)) {
      setError("Minimum salary cannot be greater than maximum salary.");
      return;
    }
    setError("");
    setPage(1);
    setApplied(filters);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setApplied(initialFilters);
    setPage(1);
    setError("");
  };

  const openCreate = () => { setEditing(null); setFormOpen(true); setError(""); setSuccess(""); };
  const openEdit = (employee) => { setEditing(employee); setFormOpen(true); setError(""); setSuccess(""); };

  const saveEmployee = async (payload, method = "put") => {
    if (method === "noop") {
      setError("No employee fields have changed.");
      return;
    }
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      if (editing && method === "patch") {
        await employeeAPI.patch(editing.id, payload);
        setSuccess(`Changed fields for employee #${editing.id} updated successfully.`);
      } else if (editing) {
        await employeeAPI.update(editing.id, payload);
        setSuccess(`Employee #${editing.id} replaced successfully.`);
      } else {
        await employeeAPI.create(payload);
        setSuccess("Employee created successfully.");
      }
      setFormOpen(false);
      setEditing(null);
      setPage(1);
      await loadEmployees();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const deleteEmployee = async (employee) => {
    if (!window.confirm(`Delete ${employee.name} (ID: ${employee.id})? This cannot be undone.`)) return;
    setBusyId(employee.id);
    setError("");
    setSuccess("");
    try {
      await employeeAPI.remove(employee.id);
      setSuccess(`${employee.name} was deleted.`);
      if (data.items.length === 1 && page > 1) setPage((current) => current - 1);
      else await loadEmployees();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const viewEmployee = async (id) => {
    setError("");
    try {
      const response = await employeeAPI.getById(id);
      setViewing(response.data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-sm font-medium text-blue-700">Employee directory</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Employees</h2><p className="mt-2 text-sm text-slate-500">Search, filter, sort and manage employee records.</p></div>
        {isAdmin && <button onClick={openCreate} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"><Plus size={17} /> Add employee</button>}
      </div>

      {error && <StatusMessage>{error}</StatusMessage>}
      {success && <StatusMessage type="success">{success}</StatusMessage>}

      <form onSubmit={applyFilters} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-800"><SlidersHorizontal size={17} /> Search and filters</div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <label className="text-xs font-semibold text-slate-500 xl:col-span-2">Search name or email
            <div className="relative mt-1.5"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input className="w-full rounded-xl border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} placeholder="Search employees..." /></div>
          </label>
          <label className="text-xs font-semibold text-slate-500">Department
            <input className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" value={filters.department} onChange={(e) => setFilters({ ...filters, department: e.target.value })} placeholder="Exact department" />
          </label>
          <label className="text-xs font-semibold text-slate-500">Sort by
            <select className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" value={filters.sort_by} onChange={(e) => setFilters({ ...filters, sort_by: e.target.value })}>
              <option value="id">ID</option><option value="name">Name</option><option value="email">Email</option><option value="department">Department</option><option value="salary">Salary</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-slate-500">Minimum salary
            <input type="number" min="0" step="0.01" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" value={filters.min_salary} onChange={(e) => setFilters({ ...filters, min_salary: e.target.value })} placeholder="0" />
          </label>
          <label className="text-xs font-semibold text-slate-500">Maximum salary
            <input type="number" min="0" step="0.01" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" value={filters.max_salary} onChange={(e) => setFilters({ ...filters, max_salary: e.target.value })} placeholder="No limit" />
          </label>
          <label className="text-xs font-semibold text-slate-500">Order
            <select className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" value={filters.order} onChange={(e) => setFilters({ ...filters, order: e.target.value })}><option value="asc">Ascending</option><option value="desc">Descending</option></select>
          </label>
          <div className="flex items-end gap-2">
            <button className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">Apply filters</button>
            <button type="button" onClick={resetFilters} title="Reset filters" className="rounded-xl border border-slate-300 p-2.5 text-slate-600 hover:bg-slate-50"><X size={17} /></button>
          </div>
        </div>
      </form>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div><h3 className="font-bold text-slate-900">Employee records</h3><p className="mt-1 text-xs text-slate-500">{data.total} total matching records</p></div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-500">Rows
              <select className="ml-2 rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-slate-700" value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}><option value={5}>5</option><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option><option value={100}>100</option></select>
            </label>
            <button onClick={loadEmployees} className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50" title="Refresh"><RefreshCw size={16} /></button>
          </div>
        </div>

        {loading ? <div className="p-12 text-center text-sm text-slate-500">Loading employees...</div> :
          <EmployeeTable employees={data.items || []} isAdmin={isAdmin} onView={viewEmployee} onEdit={openEdit} onDelete={deleteEmployee} busyId={busyId} />}

        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="text-xs text-slate-500">Page {data.total_pages ? data.page : 0} of {data.total_pages} · {data.total} records</p>
          <div className="flex items-center gap-2">
            <button disabled={page <= 1 || loading} onClick={() => setPage((current) => current - 1)} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"><ChevronLeft size={15} /> Previous</button>
            <button disabled={!data.total_pages || page >= data.total_pages || loading} onClick={() => setPage((current) => current + 1)} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </section>

      {formOpen && <EmployeeForm initialData={editing} onSubmit={saveEmployee} onClose={() => { setFormOpen(false); setEditing(null); }} saving={saving} />}
      {viewing && <EmployeeDetails employee={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}