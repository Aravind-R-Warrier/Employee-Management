import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../api/users";

const initial = {
  name: "",
  age: "",
  job: "",
  city: "",
  mailid: "",
  phone: "",
};

export default function CreateUser() {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setOk("");

    if (!form.name?.trim()) return setError("Name is required");
    if (!String(form.age).trim() || isNaN(Number(form.age)))
      return setError("Valid age is required");

    try {
      setLoading(true);
      await createUser({ ...form, age: Number(form.age) });
      setOk("User created successfully! ✨");
      setForm(initial);
      // setTimeout(() => navigate("/users"), 600); // optional redirect
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        err?.message ||
        "Failed to create user";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(40rem_40rem_at_120%_-10%,#c7d2fe33,transparent),radial-gradient(40rem_40rem_at_-10%_120%,#99f6e433,transparent)]">
      {/* Top App Bar */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="mx-auto max-w-7xl px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-md" />
            <div>
              <h1 className="text-xl font-semibold text-slate-900">Employee Manager</h1>
              <p className="text-xs text-slate-500">Create a new employee record</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/users")}
              className="rounded-xl border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              ← Back to Users
            </button>
          </div>
        </div>
      </div>

      {/* Centered Content */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="min-h-[80vh] grid place-items-center py-10">
          <div className="w-full max-w-5xl">
            {/* Pro Card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl">
              {/* soft glow */}
              <div className="pointer-events-none absolute -inset-1 rounded-[2.25rem] bg-[conic-gradient(from_180deg_at_50%_50%,#0000_0deg,#60a5fa22_140deg,#22d3ee22_200deg,#0000_360deg)] blur-xl" />
              <div className="relative p-10">
                {/* Header */}
                <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-center">
                  <div className="text-center">
                    <h2 className="text-4xl font-bold  tracking-tight text-slate-900">
                      Create New User
                    </h2>
                   
                  </div>
                  <div className="text-right text-sm text-slate-500">
                    <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1">
                      <span className="h-2 w-2 ml-4 rounded-full bg-emerald-500" /> Ready
                    </span>
                  </div>
                </div>

                {/* Alerts */}
                {error && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}
                {ok && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm text-emerald-700"
                  >
                    {ok}
                  </div>
                )}

                {/* Form */}
                <form onSubmit={onSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block text-[0.95rem] font-semibold text-slate-800">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3.5 text-lg outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[0.95rem] font-semibold text-slate-800">
                        Age <span className="text-rose-500">*</span>
                      </label>
                      <input
                        name="age"
                        type="number"
                        min="0"
                        value={form.age}
                        onChange={onChange}
                        className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3.5 text-lg outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        placeholder="28"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[0.95rem] font-semibold text-slate-800">
                        Job Title
                      </label>
                      <input
                        name="job"
                        value={form.job}
                        onChange={onChange}
                        className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3.5 text-lg outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        placeholder="Software Engineer"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[0.95rem] font-semibold text-slate-800">
                        City
                      </label>
                      <input
                        name="city"
                        value={form.city}
                        onChange={onChange}
                        className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3.5 text-lg outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        placeholder="Kochi"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[0.95rem] font-semibold text-slate-800">
                        Email Address
                      </label>
                      <input
                        name="mailid"
                        type="email"
                        value={form.mailid}
                        onChange={onChange}
                        className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3.5 text-lg outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        placeholder="john@company.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[0.95rem] font-semibold text-slate-800">
                        Phone Number
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={onChange}
                        className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3.5 text-lg outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <div className="flex flex-col-reverse items-center justify-end gap-4 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => {
                          setForm(initial);
                          setError("");
                          setOk("");
                        }}
                        className="w-full sm:w-auto rounded-2xl border-2 border-slate-200 px-7 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Clear
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 hover:from-indigo-700 hover:to-cyan-700 disabled:opacity-60"
                      >
                        {loading ? "Creating…" : "Create User"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Footer helpers */}
            <p className="mt-6 text-center text-xs text-slate-500">
              Press <kbd className="rounded bg-slate-200 px-1">Enter</kbd> to submit ·{" "}
              <button
                onClick={() => navigate("/users")}
                className="underline underline-offset-2 hover:text-slate-700"
              >
                View all users
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
