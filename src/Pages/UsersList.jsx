import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUsers, updateUser, deleteUser } from "../api/users";
import {
  Search, RefreshCw, Edit2, Trash2, Plus, X,
  User, Mail, Phone, Briefcase, MapPin, Hash, Calendar
} from "lucide-react";

// Modal (styled)
function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-start md:items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl transform transition-all animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-blue-100 px-6 py-4 bg-gradient-to-r from-blue-50 to-cyan-50">
          <h3 className="font-bold text-lg text-slate-800">{title}</h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/80 transition-all">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default function UsersList() {
  const navigate = useNavigate();

  // --- state (logic from your working version) ---
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [error, setError] = useState("");

  // edit
  const [editOpen, setEditOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [editPassword, setEditPassword] = useState("");
  const [saving, setSaving] = useState(false);

  // delete
  const [delOpen, setDelOpen] = useState(false);
  const [delRow, setDelRow] = useState(null);
  const [delPassword, setDelPassword] = useState("");
  const [deleting, setDeleting] = useState(false);

  // --- data loader (uses real API) ---
  async function load() {
    try {
      setLoading(true);
      const data = await fetchUsers();
      // normalize (supports [{...}] or { users: [...] })
      const rows = Array.isArray(data) ? data : Array.isArray(data?.users) ? data.users : [];
      setItems(rows);
      setError("");
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  // --- search ---
  const filtered = useMemo(() => {
    if (!q) return items;
    const s = q.toLowerCase();
    return items.filter(u =>
      String(u?.name || "").toLowerCase().includes(s) ||
      String(u?.mailid || "").toLowerCase().includes(s) ||
      String(u?.city || "").toLowerCase().includes(s) ||
      String(u?.job || "").toLowerCase().includes(s) ||
      String(u?.id ?? u?.user_id ?? "").toLowerCase().includes(s)
    );
  }, [items, q]);

  // --- edit flow (password required) ---
  function openEdit(row) {
    setEditRow(row);
    setEditForm({
      name: row?.name ?? "",
      age: row?.age ?? "",
      job: row?.job ?? "",
      city: row?.city ?? "",
      mailid: row?.mailid ?? "",
      phone: row?.phone ?? "",
    });
    setEditPassword("");
    setEditOpen(true);
  }

  async function submitEdit(e) {
    e.preventDefault();
    if (!editForm.name || !editForm.age) return setError("Name and age are required");
    if (!editPassword) return setError("Please enter your password to confirm update");
    try {
      setSaving(true);
      await updateUser(editRow.id ?? editRow.user_id, {
        ...editForm,
        age: Number(editForm.age),
        password: editPassword, // server requires password
      });
      setEditOpen(false);
      await load();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        err?.message || "Update failed"
      );
    } finally {
      setSaving(false);
    }
  }

  // --- delete flow (password required) ---
  function openDelete(row) {
    setDelRow(row);
    setDelPassword("");
    setDelOpen(true);
  }

  async function submitDelete(e) {
    e.preventDefault();
    if (!delPassword) return setError("Please enter your password to delete");
    try {
      setDeleting(true);
      await deleteUser(delRow.id ?? delRow.user_id, delPassword);
      setDelOpen(false);
      await load();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        err?.message || "Delete failed"
      );
    } finally {
      setDeleting(false);
    }
  }

  // --- UI (design from your styled version) ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 shadow-lg sticky top-0 z-40 backdrop-blur-sm bg-white/95">
        <div className="container mx-auto flex justify-between items-center px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <User className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Employee Management
            </h1>
          </div>

          <button
            onClick={() => navigate("/create-user")}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg shadow-blue-500/30 flex items-center gap-2 font-semibold"
          >
            <Plus className="w-5 h-5" />
            Create User
          </button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Error Banner */}
        {error && (
          <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 px-5 py-3 text-sm flex items-center gap-3 animate-in slide-in-from-top duration-300">
            <span className="text-lg">⚠️</span>
            <span>{error}</span>
            <button onClick={() => setError("")} className="ml-auto p-1 hover:bg-red-100 rounded-lg">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Search & Refresh */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, email, city, or job..."
              className="w-full border-2 border-blue-100 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <button
            onClick={load}
            disabled={loading}
            className="rounded-xl border-2 border-blue-200 px-6 py-3 hover:bg-white transition-all flex items-center gap-2 font-semibold text-slate-700 disabled:opacity-60"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-blue-100">
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <Hash className="w-4 h-4 text-blue-500" />
                      ID
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-500" />
                      Name
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      Age
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-blue-500" />
                      Job
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      City
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-blue-500" />
                      Email
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-blue-500" />
                      Phone
                    </div>
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td className="px-6 py-12 text-center text-slate-500" colSpan={8}>
                      <div className="flex items-center justify-center gap-3">
                        <RefreshCw className="w-5 h-5 animate-spin text-blue-500" />
                        Loading employees...
                      </div>
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td className="px-6 py-12 text-center text-slate-500" colSpan={8}>
                      <div className="flex flex-col items-center gap-2">
                        <User className="w-12 h-12 text-slate-300" />
                        <p className="font-semibold">No employees found</p>
                        <p className="text-sm">Try adjusting your search</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((u, idx) => (
                    <tr
                      key={u.id ?? u.user_id}
                      className="border-t border-blue-50 hover:bg-blue-50/50 transition-colors"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-slate-600">{u.id ?? u.user_id}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-800">{u.name}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{u.age}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-medium">
                          {u.job}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{u.city}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{u.mailid}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{u.phone}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => openEdit(u)}
                            className="p-2 rounded-lg border-2 border-blue-200 hover:bg-blue-50 transition-all group"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4 text-slate-600 group-hover:text-blue-600" />
                          </button>
                          <button
                            onClick={() => openDelete(u)}
                            className="p-2 rounded-lg bg-red-500 hover:bg-red-600 transition-all group"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-white" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 text-center text-sm text-slate-600">
          Showing <span className="font-bold text-blue-600">{filtered.length}</span> of{" "}
          <span className="font-bold text-blue-600">{items.length}</span> employees
        </div>
      </main>

      {/* Edit Modal (password required) */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="✏️ Edit Employee">
        <form onSubmit={submitEdit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Name <span className="text-blue-500">*</span>
              </label>
              <input
                className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={editForm.name || ""}
                onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Age <span className="text-blue-500">*</span>
              </label>
              <input
                type="number"
                className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={editForm.age || ""}
                onChange={(e) => setEditForm((f) => ({ ...f, age: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Job Title</label>
              <input
                className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={editForm.job || ""}
                onChange={(e) => setEditForm((f) => ({ ...f, job: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
              <input
                className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={editForm.city || ""}
                onChange={(e) => setEditForm((f) => ({ ...f, city: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
              <input
                type="email"
                className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={editForm.mailid || ""}
                onChange={(e) => setEditForm((f) => ({ ...f, mailid: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
              <input
                className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={editForm.phone || ""}
                onChange={(e) => setEditForm((f) => ({ ...f, phone: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Confirm Password <span className="text-blue-500">*</span>
            </label>
            <input
              type="password"
              className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={editPassword}
              onChange={(e) => setEditPassword(e.target.value)}
              placeholder="Enter your password to confirm update"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="px-6 py-3 rounded-xl border-2 border-slate-200 hover:bg-slate-50 transition-all font-semibold"
            >
              Cancel
            </button>
            <button
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 disabled:opacity-60 transition-all font-semibold shadow-lg shadow-blue-500/30"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal (password required) */}
      <Modal open={delOpen} onClose={() => setDelOpen(false)} title="🗑️ Confirm Delete">
        <form onSubmit={submitDelete} className="space-y-5">
          <div className="rounded-2xl bg-red-50 border border-red-200 p-4">
            <p className="text-sm text-red-700">
              Are you sure you want to delete <span className="font-bold">{delRow?.name}</span>? This action cannot be undone.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              className="w-full border-2 border-red-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
              value={delPassword}
              onChange={(e) => setDelPassword(e.target.value)}
              placeholder="Enter your password to confirm delete"
              required
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDelOpen(false)}
              className="px-6 py-3 rounded-xl border-2 border-slate-200 hover:bg-slate-50 transition-all font-semibold"
            >
              Cancel
            </button>
            <button
              disabled={deleting}
              className="px-6 py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 disabled:opacity-60 transition-all font-semibold shadow-lg shadow-red-500/30"
            >
              {deleting ? "Deleting..." : "Delete Employee"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
