import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { LockKeyhole, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../services/api";
import StatusMessage from "../components/ui/StatusMessage";

export default function Login() {
  const { user, login, initializing } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!initializing && user) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.username.trim(), form.password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 via-slate-100 to-slate-200 px-4 py-10">
      <section className="w-full max-w-md rounded-3xl border border-white/70 bg-white p-8 shadow-xl shadow-slate-300/50 sm:p-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white">E</div>
          <div><p className="text-xl font-bold tracking-tight text-slate-900">EmployEase</p><p className="text-xs text-slate-500">Employee Management System</p></div>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500">Sign in using your assigned username and password.</p>

        {error && <div className="mt-6"><StatusMessage>{error}</StatusMessage></div>}

        <form onSubmit={submit} className="mt-7 space-y-5">
          <label className="block text-sm font-semibold text-slate-700">Username
            <div className="relative mt-2"><UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input className={inputClass} autoComplete="username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Enter your username" required /></div>
          </label>
          <label className="block text-sm font-semibold text-slate-700">Password
            <div className="relative mt-2"><LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input className={inputClass} type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" required /></div>
          </label>
          <button disabled={loading || initializing} className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="mt-7 text-center text-xs leading-5 text-slate-400">Access is provided by your system administrator. Public registration is not available in this interface.</p>
      </section>
    </main>
  );
}