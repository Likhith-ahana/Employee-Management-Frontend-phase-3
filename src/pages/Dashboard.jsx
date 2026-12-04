import { useEffect, useState } from "react";
import { ArrowRight, Users } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/dashboard/StatCard";
import EmployeeTable from "../components/employees/EmployeeTable";
import { employeeAPI, getApiErrorMessage } from "../services/api";
import StatusMessage from "../components/ui/StatusMessage";

export default function Dashboard() {
  const [pageData, setPageData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    employeeAPI.list({ page: 1, limit: 100, sort_by: "id", order: "desc" })
      .then((response) => { if (active) setPageData(response.data); })
      .catch((err) => { if (active) setError(getApiErrorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const employees = pageData?.items || [];
  const departments = new Set(employees.map((item) => item.department)).size;

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-sm font-medium text-blue-700">Workspace overview</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Dashboard</h2><p className="mt-2 text-sm text-slate-500">A live overview based on employee records from your API.</p></div>
        <Link to="/employees" className="inline-flex w-fit items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">Manage employees <ArrowRight size={16} /></Link>
      </div>

      {error && <StatusMessage>{error}</StatusMessage>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total employees" value={loading ? "—" : (pageData?.total ?? 0)} helper="Total matching records reported by the API" kind="employees" />
        <StatCard label="Departments represented" value={loading ? "—" : departments} helper="Distinct departments in the latest 100 loaded records" kind="departments" />
        <StatCard label="Records loaded" value={loading ? "—" : employees.length} helper="The dashboard requests up to 100 records" kind="loaded" />
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
          <div><h3 className="font-bold text-slate-900">Recently added employees</h3><p className="mt-1 text-xs text-slate-500">Latest employee records returned by the backend</p></div>
          <Link to="/employees" className="text-sm font-semibold text-blue-700 hover:text-blue-900">View all</Link>
        </div>
        {loading ? <div className="p-10 text-center text-sm text-slate-500">Loading employee records...</div> :
          <EmployeeTable employees={employees.slice(0, 5)} isAdmin={false} showActions={false} />}
      </section>
      <p className="text-xs text-slate-400"><Users className="mr-1 inline" size={13} />Dashboard metrics are derived from the employee-list endpoint; the backend does not expose a separate statistics endpoint.</p>
    </div>
  );
}