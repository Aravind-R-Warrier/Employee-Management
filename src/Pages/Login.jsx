import React, { useState } from "react";
import { loginApi } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    try {
      setLoading(true);
      const res = await loginApi({ username, password }); // res is a string
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      navigate("/users");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        err?.message ||
        "Login failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_20%_20%,#6366f122,transparent),radial-gradient(circle_at_80%_80%,#22d3ee22,transparent)] px-4">
      <div className="w-full max-w-md">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">
            Employee Manager
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Sign in to access your dashboard
          </p>
        </div>

        {/* Glass Card */}
        <div className="relative rounded-3xl backdrop-blur-lg bg-white/30 border border-white/40 shadow-2xl p-8 transition-all">
          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50/80 px-4 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="your-username"
                autoComplete="username"
                required
                className="w-full rounded-xl border border-slate-200/60 bg-white/60 px-4 py-3 backdrop-blur-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                className="w-full rounded-xl border border-slate-200/60 bg-white/60 px-4 py-3 backdrop-blur-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-700 hover:to-cyan-700 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            Don’t have an account?{" "}
            <a href="#" className="text-indigo-600 hover:underline font-medium">
              Contact admin
            </a>
          </p>
        </div>

        {/* Subtle footer */}
        <p className="mt-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Employee Manager
        </p>
      </div>
    </div>
  );
}
